package in.sp.main.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "bill_payments")
public class BillPayment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 🔹 mobile, electricity, water, dth, wifi, etc.
    @Column(nullable = false)
    private String serviceType;

    // 🔹 e.g., Jio, Airtel, Tata Power, etc.
    @Column(nullable = false)
    private String provider;

    // 🔹 Customer full name for easy tracking
    @Column(nullable = false)
    private String customerName;

    // 🔹 Account number / mobile / consumer ID / connection ID
    @Column(nullable = false)
    private String accountNumber;

    // 🔹 Recharge or bill payment amount
    @Column(nullable = false)
    private Double amount;

    // 🔹 Links to the logged-in customer (from JWT / session)
    @Column(nullable = false)
    private String customerId;

    // 🔹 SUCCESS or FAILED
    @Column(nullable = false)
    private String status;

    // 🔹 Date & time of the payment
    @Column(nullable = false)
    private LocalDateTime paymentDate;

    public BillPayment() {
        this.paymentDate = LocalDateTime.now();
    }

    public BillPayment(String serviceType, String provider, String customerName,
                       String accountNumber, Double amount, String customerId, String status) {
        this.serviceType = serviceType;
        this.provider = provider;
        this.customerName = customerName;
        this.accountNumber = accountNumber;
        this.amount = amount;
        this.customerId = customerId;
        this.status = status;
        this.paymentDate = LocalDateTime.now();
    }

    // 🔸 Getters & Setters
    public Long getId() {
        return id;
    }

    public String getServiceType() {
        return serviceType;
    }

    public void setServiceType(String serviceType) {
        this.serviceType = serviceType;
    }

    public String getProvider() {
        return provider;
    }

    public void setProvider(String provider) {
        this.provider = provider;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getAccountNumber() {
        return accountNumber;
    }

    public void setAccountNumber(String accountNumber) {
        this.accountNumber = accountNumber;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public String getCustomerId() {
        return customerId;
    }

    public void setCustomerId(String customerId) {
        this.customerId = customerId;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getPaymentDate() {
        return paymentDate;
    }

    public void setPaymentDate(LocalDateTime paymentDate) {
        this.paymentDate = paymentDate;
    }

    @Override
    public String toString() {
        return "BillPayment{" +
                "id=" + id +
                ", serviceType='" + serviceType + '\'' +
                ", provider='" + provider + '\'' +
                ", customerName='" + customerName + '\'' +
                ", accountNumber='" + accountNumber + '\'' +
                ", amount=" + amount +
                ", customerId='" + customerId + '\'' +
                ", status='" + status + '\'' +
                ", paymentDate=" + paymentDate +
                '}';
    }
}
