package in.sp.main.dto;

import java.time.LocalDateTime;

public class TransactionHistoryDTO {
    private String type;        // BILL or TRANSFER
    private String description; // e.g. "To Card: 6000..." or "ELECTRICITY - Tata Power"
    private double amount;
    private String status;
    private LocalDateTime date;

    public TransactionHistoryDTO() {}

    public TransactionHistoryDTO(String type, String description, double amount, String status, LocalDateTime date) {
        this.type = type;
        this.description = description;
        this.amount = amount;
        this.status = status;
        this.date = date;
    }

    // ✅ Getters & Setters
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getDate() { return date; }
    public void setDate(LocalDateTime date) { this.date = date; }
}
