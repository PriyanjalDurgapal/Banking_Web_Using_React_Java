package in.sp.main.controller;

import in.sp.main.dto.CustomerDTO;
import in.sp.main.entity.Customer;
import in.sp.main.service.CustomerService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "http://localhost:5173/") // allow React frontend
public class AdminCustomerController {

    private final CustomerService customerService;

    public AdminCustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    // Create new customer
    @PostMapping
    public Customer createCustomer(@RequestBody Customer customer) {
        Customer savedCustomer = customerService.saveCustomer(customer);
        System.out.println("Generated Password for " + savedCustomer.getFullName() + ": " + savedCustomer.getPassword());
        return savedCustomer; // ✅ just return the same saved object
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?> handleValidationErrors(MethodArgumentNotValidException ex) {
        String errorMessage = ex.getBindingResult()
                .getAllErrors()
                .get(0)
                .getDefaultMessage(); // get first error message
        return ResponseEntity.badRequest().body(errorMessage);
    }

    // 📜 Get all customers
    @GetMapping
    public List<Customer> getAllCustomers() {
        return customerService.getAllCustomers();
    }
    
    @DeleteMapping("/{id}")
    	public ResponseEntity<String> deleteCustomer(@PathVariable Long id){
    	
    	Boolean deleted=customerService.deleteCustomerById(id);
    	
    	 if (deleted) {
             return ResponseEntity.ok("Customer deleted successfully!");
         } else {
             return ResponseEntity.status(404).body("Customer not found!");
         }
     }
    
    @PostMapping("/{id}/add-balance")
    public ResponseEntity<CustomerDTO> addBalance(
            @PathVariable Long id,
            @RequestBody Map<String, Double> body) {

        double amount = body.get("amount");
        Customer updatedCustomer = customerService.addBalance(id, amount);

        // Convert to DTO before sending back
        CustomerDTO dto = customerService.convertToDTO(updatedCustomer);
        return ResponseEntity.ok(dto);
    }


    
}
