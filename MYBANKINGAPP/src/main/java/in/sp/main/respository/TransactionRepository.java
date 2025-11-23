package in.sp.main.respository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import in.sp.main.entity.Transaction;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findBySenderId(String senderId);
}
