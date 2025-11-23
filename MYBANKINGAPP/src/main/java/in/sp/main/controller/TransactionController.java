package in.sp.main.controller;

import in.sp.main.entity.Transaction;
import in.sp.main.dto.TransactionHistoryDTO;
import in.sp.main.service.TransactionService;
import in.sp.main.service.TransactionHistoryService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "http://localhost:3000") // allow React frontend
public class TransactionController {

    private final TransactionService transactionService;
    private final TransactionHistoryService historyService;

    public TransactionController(TransactionService transactionService,
                                 TransactionHistoryService historyService) {
        this.transactionService = transactionService;
        this.historyService = historyService;
    }

    /**
     * ✅ Record a transaction (manually or via API)
     */
    
    @PostMapping
    public String createTransaction(@RequestBody Transaction transaction) {
        transactionService.recordTransaction(
                transaction.getSenderId(),
                transaction.getReceiverCard(),
                transaction.getAmount(),
                transaction.getStatus()
        );
        return "Transaction recorded successfully.";
       
    }

    /**
     * ✅ Fetch all transactions (admin/debug)
     */
    @GetMapping
    public List<Transaction> getAllTransactions() {
        return transactionService.getAllTransactions();
    }

    /**
     * ✅ Fetch combined transaction + bill history for customer
     */
    @GetMapping("/history/{customerId}")
    public List<TransactionHistoryDTO> getHistory(@PathVariable String customerId) {
        return historyService.getHistoryForCustomer(customerId);
    }
}
