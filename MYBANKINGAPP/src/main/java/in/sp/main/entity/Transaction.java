package in.sp.main.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "transactions")
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String senderId;        // Customer ID of sender
    private String receiverCard;    // Receiver's debit card number
    private double amount;
    private String status;          // SUCCESS / FAILED
    private LocalDateTime date;     // Transaction timestamp

    public Transaction() {}

    public Transaction(String senderId, String receiverCard, double amount, String status, LocalDateTime date) {
        this.senderId = senderId;
        this.receiverCard = receiverCard;
        this.amount = amount;
        this.status = status;
        this.date = date;
    }

    // ✅ Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSenderId() { return senderId; }
    public void setSenderId(String senderId) { this.senderId = senderId; }

    public String getReceiverCard() { return receiverCard; }
    public void setReceiverCard(String receiverCard) { this.receiverCard = receiverCard; }

    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getDate() { return date; }
    public void setDate(LocalDateTime date) { this.date = date; }
}
