package in.sp.main.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import in.sp.main.dto.BillPaymentRequest;
import in.sp.main.entity.BillPayment;
import in.sp.main.entity.Customer;
import in.sp.main.respository.BillPaymentRepository;
import in.sp.main.respository.CustomerRepository;

import java.util.List;

@Service
public class BillPaymentService {

    private final BillPaymentRepository billPaymentRepository;
    private final CustomerRepository customerRepository;

    public BillPaymentService(BillPaymentRepository billPaymentRepository, CustomerRepository customerRepository) {
        this.billPaymentRepository = billPaymentRepository;
        this.customerRepository = customerRepository;
    }

    @Transactional
    public BillPayment processPayment(BillPaymentRequest request, String customerId) {
        // ✅ Fetch customer by customerId
    	Customer customer = customerRepository.findById(Long.valueOf(customerId))
    	        .orElseThrow(() -> new RuntimeException("Customer not found for ID: " + customerId));


        // ✅ Create a new BillPayment record
        BillPayment payment = new BillPayment();
        payment.setServiceType(request.getServiceType());
        payment.setProvider(request.getProvider());
        payment.setCustomerName(customer.getFullName());
        payment.setCustomerId(customerId);
        payment.setAmount(request.getAmount());

        // ✅ Determine account field dynamically
        String account = switch (request.getServiceType().toLowerCase()) {
            case "mobile" -> request.getMobileNumber();
            case "electricity", "water" -> request.getConsumerNumber();
            case "dth" -> request.getAccountNumber();
            case "wifi" -> request.getConnectionId();
            default -> "N/A";
        };
        payment.setAccountNumber(account);

        // ✅ Check if the customer has enough balance
        if (customer.getBalance() < request.getAmount()) {
            payment.setStatus("FAILED");
            billPaymentRepository.save(payment);
            throw new RuntimeException("❌ Payment failed! Insufficient balance.");
        }

        // ✅ Deduct the balance and mark success
        customer.setBalance(customer.getBalance() - request.getAmount());
        customerRepository.save(customer);

        payment.setStatus("SUCCESS");
        return billPaymentRepository.save(payment);
    }

    // ✅ Fetch all payments made by a particular customer
    public List<BillPayment> getPaymentsByCustomer(String customerId) {
        return billPaymentRepository.findByCustomerId(customerId);
    }
}
