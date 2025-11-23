package in.sp.main.service;


import java.security.SecureRandom;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;

import org.springframework.stereotype.Service;

import in.sp.main.dto.CustomerDTO;
import in.sp.main.entity.Customer;
import in.sp.main.respository.CustomerRepository;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final TransactionService transactionService;
    private final SmsService smsService;

    public CustomerService(CustomerRepository customerRepository,
            TransactionService transactionService,
            SmsService smsService) {
this.customerRepository = customerRepository;
this.transactionService = transactionService;
this.smsService = smsService;
}


    // -------------------- GET CUSTOMER DTO BY ID --------------------
    public CustomerDTO getCustomerDTOById(Long id) {
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found with ID: " + id));

        return convertToDTO(customer);
    }

    // -------------------- CONVERT ENTITY TO DTO --------------------
    public CustomerDTO convertToDTO(Customer customer) {
        CustomerDTO dto = new CustomerDTO();
        dto.setId(customer.getId());
        dto.setFullName(customer.getFullName());
        dto.setEmail(customer.getEmail());
        dto.setPhone(customer.getPhone());
        dto.setBalance(customer.getBalance());
        dto.setActiveLoans(customer.getActiveLoans());
        dto.setDebitCardNumber(customer.getDebitCardNumber());
        dto.setDebitCardExpiryDate(customer.getDebitCardExpiryDate());
        dto.setCity(customer.getCity());
        dto.setState(customer.getState());
        dto.setCountry(customer.getCountry());

        // Card details
        dto.setCardHolderName(customer.getFullName());
        dto.setDebitCardNumber(customer.getDebitCardNumber());
        dto.setDebitCardExpiryDate(customer.getDebitCardExpiryDate());
        dto.setCardCVV(customer.getCardCVV());
        dto.setCardTier(customer.getCardTier());
        dto.setCardBlocked(customer.isCardBlocked());

        return dto;
    }

    // -------------------- SAVE CUSTOMER WITH GENERATED CARD DETAILS --------------------
    public Customer saveCustomer(Customer customer) {

        String cardNumber = generateUniqueCardNumber();
        String password = PasswordGenerator.generatePassword();
        String cvv = generateCVV();

        customer.setPassword(password);
        customer.setDebitCardNumber(cardNumber);
        customer.setDebitCardExpiryDate(LocalDate.now().plusYears(3));
        customer.setCardCVV(cvv);
        customer.setCardTier("Silver");
        customer.setCardBlocked(false);

        return customerRepository.save(customer);
    }

    // -------------------- GET ALL CUSTOMERS --------------------
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    // -------------------- DELETE CUSTOMER --------------------
    public boolean deleteCustomerById(Long id) {
        if (customerRepository.existsById(id)) {
            customerRepository.deleteById(id);
            return true;
        }
        return false;
    }

    // -------------------- BLOCK CARD --------------------
    public void blockCard(Long id) {
        Customer c = customerRepository.findById(id).orElseThrow();
        c.setCardBlocked(true);
        customerRepository.save(c);
    }
 // Generate 6-digit OTP
    private String generateOTP() {
        Random random = new Random();
        int otp = 100000 + random.nextInt(900000);
        return String.valueOf(otp);
    }

    // Send OTP for card blocking
    public String sendBlockCardOTP(Long customerId) {
        Customer c = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        String otp = generateOTP();
        c.setOtp(otp);
        c.setOtpGeneratedTime(LocalDateTime.now());  // Now with time!
        customerRepository.save(c);

        try {
            smsService.sendMessage(c.getPhone(), "Your card block OTP is: " + otp + 
                " (Valid for 5 minutes)");
            return "OTP sent successfully";
        } catch (Exception e) {
            // Log the error properly in production
            System.err.println("Twilio SMS failed: " + e.getMessage());
            throw new RuntimeException("Failed to send OTP via SMS. Please try again.");
        }
    }

    // Verify OTP and block card
    public String verifyOTPAndBlockCard(Long id, String otp) {
        Customer c = customerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        if (c.getOtp() == null || c.getOtpGeneratedTime() == null) {
            throw new RuntimeException("No OTP requested or OTP expired");
        }

        // Check if OTP is older than 5 minutes
        if (c.getOtpGeneratedTime().isBefore(LocalDateTime.now().minusMinutes(5))) {
            c.setOtp(null);
            c.setOtpGeneratedTime(null);
            customerRepository.save(c);
            throw new RuntimeException("OTP has expired");
        }

        if (!c.getOtp().equals(otp)) {
            throw new RuntimeException("Incorrect OTP");
        }

        // Success - clear OTP and block card
        c.setOtp(null);
        c.setOtpGeneratedTime(null);
        c.setCardBlocked(true);
        customerRepository.save(c);

        return "Card blocked successfully";
    }

    // -------------------- UNBLOCK CARD --------------------
    public void unblockCard(Long id) {
        Customer c = customerRepository.findById(id).orElseThrow();
        c.setCardBlocked(false);
        customerRepository.save(c);
    }

    // -------------------- UPGRADE CARD TIER --------------------
    public void upgradeCardTier(Long id, String tier) {

        Customer c = customerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        if (c.isCardBlocked()) {
            throw new RuntimeException("Card is blocked. Cannot upgrade.");
        }

        c.setCardTier(tier);
        customerRepository.save(c);
    }

    // -------------------- ADD BALANCE --------------------
    public Customer addBalance(Long id, double amount) {

        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive.");
        }

        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found with ID: " + id));

        if (customer.isCardBlocked()) {
            throw new RuntimeException("Card is blocked. Cannot add balance.");
        }

        customer.setBalance(customer.getBalance() + amount);
        return customerRepository.save(customer);
    }

    // -------------------- GENERATE RANDOM PASSWORD --------------------
    public static class PasswordGenerator {
        private static final String CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%!&*";
        private static final int PASSWORD_LENGTH = 10;

        public static String generatePassword() {
            SecureRandom random = new SecureRandom();
            StringBuilder sb = new StringBuilder(PASSWORD_LENGTH);
            for (int i = 0; i < PASSWORD_LENGTH; i++) {
                sb.append(CHARACTERS.charAt(random.nextInt(CHARACTERS.length())));
            }
            return sb.toString();
        }
    }

    // -------------------- GENERATE UNIQUE CARD NUMBER --------------------
    private String generateUniqueCardNumber() {
        Random random = new Random();
        StringBuilder sb = new StringBuilder("6000");
        for (int i = 0; i < 12; i++) {
            sb.append(random.nextInt(10));
        }
        return sb.toString();
    }

    // -------------------- GENERATE RANDOM 3-DIGIT CVV --------------------
    private String generateCVV() {
        Random random = new Random();
        int cvv = 100 + random.nextInt(900);
        return String.valueOf(cvv);
    }

    // -------------------- MONEY TRANSFER --------------------
    public void transferMoney(String senderCard, String receiverCard, double amount) {

        Customer sender = customerRepository.findByDebitCardNumber(senderCard)
                .orElseThrow(() -> new RuntimeException("Sender card not found."));

        Customer receiver = customerRepository.findByDebitCardNumber(receiverCard)
                .orElseThrow(() -> new RuntimeException("Receiver card not found."));

        // BLOCKED CARD CHECK
        if (sender.isCardBlocked()) {
            transactionService.recordTransaction(sender.getId().toString(), receiverCard, amount, "FAILED");
            throw new RuntimeException("Card is blocked. Transaction denied.");
        }

        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive.");
        }

        if (sender.getBalance() < amount) {
            transactionService.recordTransaction(sender.getId().toString(), receiverCard, amount, "FAILED");
            throw new RuntimeException("Insufficient balance.");
        }

        sender.setBalance(sender.getBalance() - amount);
        receiver.setBalance(receiver.getBalance() + amount);

        customerRepository.save(sender);
        customerRepository.save(receiver);

        transactionService.recordTransaction(sender.getId().toString(), receiverCard, amount, "SUCCESS");
    }

    public void transferMoneyFromLoggedInUser(String email, String receiverCard, double amount) {
        Customer sender = customerRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Sender not found"));
        transferMoney(sender.getDebitCardNumber(), receiverCard, amount);
    }

    // -------------------- GET CUSTOMER BY EMAIL --------------------
    public CustomerDTO getCustomerDTOByEmail(String email) {
        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return convertToDTO(customer);
    }
}
