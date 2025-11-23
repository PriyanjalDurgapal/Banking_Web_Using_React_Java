package in.sp.main.service;

import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

import in.sp.main.entity.Transaction;
import in.sp.main.respository.TransactionRepository;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;

    public TransactionService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    // ✅ Record a new transaction
    public void recordTransaction(String senderId, String receiverCard, double amount, String status) {
        Transaction transaction = new Transaction();
        transaction.setSenderId(senderId);
        transaction.setReceiverCard(receiverCard);
        transaction.setAmount(amount);
        transaction.setStatus(status);
        transaction.setDate(LocalDateTime.now());

        transactionRepository.save(transaction);
    }

    // ✅ Get all transactions (admin/debug)
    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }

    // ✅ Get transactions for a specific customer
    public List<Transaction> getTransactionsBySender(String senderId) {
        return transactionRepository.findBySenderId(senderId);
    }
}
