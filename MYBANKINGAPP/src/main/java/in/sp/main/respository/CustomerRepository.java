package in.sp.main.respository;
import in.sp.main.entity.Customer;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;


public interface CustomerRepository extends JpaRepository<Customer, Long> {
    Optional<Customer> findByEmail(String email);
    Optional<Customer> findByPhone(String phone);
    Optional<Customer> findByDebitCardNumber(String debitCardNumber);
    Optional<Customer> findById(Long id);

}