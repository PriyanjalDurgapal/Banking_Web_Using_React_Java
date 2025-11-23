package in.sp.main.dto;

import java.time.LocalDate;

public class CustomerDTO {
    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private double balance;
    private int activeLoans;
    private String debitCardNumber;
    private LocalDate debitCardExpiryDate;
    private String city;
    private String state;
    private String country;
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public String getFullName() {
		return fullName;
	}
	public void setFullName(String fullName) {
		this.fullName = fullName;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getPhone() {
		return phone;
	}
	public void setPhone(String phone) {
		this.phone = phone;
	}
	public double getBalance() {
		return balance;
	}
	public void setBalance(double balance) {
		this.balance = balance;
	}
	public int getActiveLoans() {
		return activeLoans;
	}
	public void setActiveLoans(int activeLoans) {
		this.activeLoans = activeLoans;
	}
	public String getDebitCardNumber() {
		return debitCardNumber;
	}
	public void setDebitCardNumber(String debitCardNumber) {
		this.debitCardNumber = debitCardNumber;
	}
	public LocalDate getDebitCardExpiryDate() {
		return debitCardExpiryDate;
	}
	public void setDebitCardExpiryDate(LocalDate debitCardExpiryDate) {
		this.debitCardExpiryDate = debitCardExpiryDate;
	}
	public String getCity() {
		return city;
	}
	public void setCity(String city) {
		this.city = city;
	}
	public String getState() {
		return state;
	}
	public void setState(String state) {
		this.state = state;
	}
	public String getCountry() {
		return country;
	}
	public void setCountry(String country) {
		this.country = country;
	}
	public String getCardHolderName() {
		return cardHolderName;
	}
	public void setCardHolderName(String cardHolderName) {
		this.cardHolderName = cardHolderName;
	}
	public String getCardCVV() {
		return cardCVV;
	}
	public void setCardCVV(String cardCVV) {
		this.cardCVV = cardCVV;
	}
	public String getCardTier() {
		return cardTier;
	}
	public void setCardTier(String cardTier) {
		this.cardTier = cardTier;
	}
	public boolean isCardBlocked() {
		return cardBlocked;
	}
	public void setCardBlocked(boolean cardBlocked) {
		this.cardBlocked = cardBlocked;
	}
	private String cardHolderName;
	private String cardCVV;
	private String cardTier;
	private boolean cardBlocked;

    
}
