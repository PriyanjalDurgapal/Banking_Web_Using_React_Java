package in.sp.main.controller;

import in.sp.main.dto.CustomerDTO;
import in.sp.main.entity.Customer;
import in.sp.main.service.CustomerService;

import java.security.Principal;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/customer")
@CrossOrigin(origins = "http://localhost:5713")
public class CustomerController {

    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<CustomerDTO> getCustomerDashboard(@PathVariable Long id) {
        CustomerDTO customer = customerService.getCustomerDTOById(id);
        return ResponseEntity.ok(customer);
    }
    @PostMapping("/transfer")
    public ResponseEntity<?> transferMoney(@RequestBody Map<String, Object> body, Principal principal) {
        try {
            double amount = Double.parseDouble(body.get("amount").toString());
            String receiverCard = body.get("receiverCard").toString();

            customerService.transferMoneyFromLoggedInUser(principal.getName(), receiverCard, amount);
            return ResponseEntity.ok(Map.of("message", "Transfer successful ✅"));
        } 
        catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
        catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
        catch (Exception e) {
            
            return ResponseEntity.internalServerError().body(Map.of("message", "Something went wrong: " + e.getMessage()));
        }
    }

    @GetMapping("/me")
    public ResponseEntity<CustomerDTO> getLoggedInCustomer(Principal principal) {
        CustomerDTO customer = customerService.getCustomerDTOByEmail(principal.getName());
        return ResponseEntity.ok(customer);
    }



}
