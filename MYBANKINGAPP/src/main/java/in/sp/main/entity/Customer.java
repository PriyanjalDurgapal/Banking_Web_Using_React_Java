package in.sp.main.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "customers")
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Required fields
    @NotBlank(message = "Full name is required")
    private String fullName;

    @NotNull(message = "Date of Birth required")
    private String dob;

    @NotBlank(message = "Gender required")
    private String gender;

    @NotNull(message = "Phone number required")
    private String phone;

    @NotBlank(message = "Email required")
    private String email;

    @NotBlank(message = "Street required")
    private String street;

    @NotBlank(message = "City required")
    private String city;

    @NotBlank(message = "State required")
    private String state;

    @NotBlank(message = "Zip code required")
    private String zip;

    @NotBlank(message = "Country required")
    private String country;

    // Optional fields
    private String companyName;
    private String position;
    private String businessPhone;
    private String businessEmail;
    private String preferredContact;
    private String notes;
    private String customerId;
    private String dateRegistered;
    private String salesRep;
    private String contactSource;

    // Account details
    private double balance;
    private int activeLoans;
    private int linkedCards;
    private String accountType;

    // Debit card info
    private String debitCardNumber;
    private LocalDate debitCardExpiryDate;
    private String cardHolderName;
    private String cardCVV;
    private String cardTier = "Silver";
    private boolean cardBlocked = false;
    
    
    private String otp;
    private LocalDateTime otpGeneratedTime;

    public String getOtp() { return otp; }
    public void setOtp(String otp) { this.otp = otp; }

    public LocalDateTime getOtpGeneratedTime() { return otpGeneratedTime; }
    public void setOtpGeneratedTime(LocalDateTime otpGeneratedTime) { this.otpGeneratedTime = otpGeneratedTime; }

    

    @JsonIgnore
    private String password;

    // Default constructor required by JPA
    public Customer() {
    }

    // Constructor with main fields
    public Customer(String fullName, double balance, int activeLoans, int linkedCards, String accountType) {
        this.fullName = fullName;
        this.balance = balance;
        this.activeLoans = activeLoans;
        this.linkedCards = linkedCards;
        this.accountType = accountType;
    }

    // ---------------- Getters & Setters ----------------
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getDob() { return dob; }
    public void setDob(String dob) { this.dob = dob; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getStreet() { return street; }
    public void setStreet(String street) { this.street = street; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getZip() { return zip; }
    public void setZip(String zip) { this.zip = zip; }

    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getPosition() { return position; }
    public void setPosition(String position) { this.position = position; }

    public String getBusinessPhone() { return businessPhone; }
    public void setBusinessPhone(String businessPhone) { this.businessPhone = businessPhone; }

    public String getBusinessEmail() { return businessEmail; }
    public void setBusinessEmail(String businessEmail) { this.businessEmail = businessEmail; }

    public String getPreferredContact() { return preferredContact; }
    public void setPreferredContact(String preferredContact) { this.preferredContact = preferredContact; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public String getCustomerId() { return customerId; }
    public void setCustomerId(String customerId) { this.customerId = customerId; }

    public String getDateRegistered() { return dateRegistered; }
    public void setDateRegistered(String dateRegistered) { this.dateRegistered = dateRegistered; }

    public String getSalesRep() { return salesRep; }
    public void setSalesRep(String salesRep) { this.salesRep = salesRep; }

    public String getContactSource() { return contactSource; }
    public void setContactSource(String contactSource) { this.contactSource = contactSource; }

    public double getBalance() { return balance; }
    public void setBalance(double balance) { this.balance = balance; }

    public int getActiveLoans() { return activeLoans; }
    public void setActiveLoans(int activeLoans) { this.activeLoans = activeLoans; }

    public int getLinkedCards() { return linkedCards; }
    public void setLinkedCards(int linkedCards) { this.linkedCards = linkedCards; }

    public String getAccountType() { return accountType; }
    public void setAccountType(String accountType) { this.accountType = accountType; }

    public String getDebitCardNumber() { return debitCardNumber; }
    public void setDebitCardNumber(String debitCardNumber) { this.debitCardNumber = debitCardNumber; }

    public LocalDate getDebitCardExpiryDate() { return debitCardExpiryDate; }
    public void setDebitCardExpiryDate(LocalDate debitCardExpiryDate) { this.debitCardExpiryDate = debitCardExpiryDate; }

    public String getCardHolderName() { return cardHolderName; }
    public void setCardHolderName(String cardHolderName) { this.cardHolderName = cardHolderName; }

    public String getCardCVV() { return cardCVV; }
    public void setCardCVV(String cardCVV) { this.cardCVV = cardCVV; }

    public String getCardTier() { return cardTier; }
    public void setCardTier(String cardTier) { this.cardTier = cardTier; }

    public boolean isCardBlocked() { return cardBlocked; }
    public void setCardBlocked(boolean cardBlocked) { this.cardBlocked = cardBlocked; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}
