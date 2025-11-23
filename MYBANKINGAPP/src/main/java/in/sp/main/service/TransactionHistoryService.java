package in.sp.main.service;

import in.sp.main.dto.TransactionHistoryDTO;
import in.sp.main.entity.BillPayment;
import in.sp.main.entity.Transaction;
import in.sp.main.respository.BillPaymentRepository;
import in.sp.main.respository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
public class TransactionHistoryService {

    private final BillPaymentRepository billRepo;
    private final TransactionRepository transRepo;

    public TransactionHistoryService(BillPaymentRepository billRepo, TransactionRepository transRepo) {
        this.billRepo = billRepo;
        this.transRepo = transRepo;
    }

    public List<TransactionHistoryDTO> getHistoryForCustomer(String customerId) {
        List<TransactionHistoryDTO> list = new ArrayList<>();

        // ✅ Bill payments
        List<BillPayment> bills = billRepo.findByCustomerId(customerId);
        for (BillPayment b : bills) {
            list.add(new TransactionHistoryDTO(
                    "BILL",
                    b.getServiceType().toUpperCase() + " - " + b.getProvider(),
                    b.getAmount(),
                    b.getStatus(),
                    b.getPaymentDate()
            ));
        }

        // ✅ Money transfers
        List<Transaction> transfers = transRepo.findBySenderId(customerId);
        for (Transaction t : transfers) {
            list.add(new TransactionHistoryDTO(
                    "TRANSFER",
                    "To Card: " + t.getReceiverCard(),
                    t.getAmount(),
                    t.getStatus(),
                    t.getDate()
            ));
        }

        // ✅ Sort by date (newest first)
        list.sort(Comparator.comparing(TransactionHistoryDTO::getDate).reversed());
        return list;
    }
}
