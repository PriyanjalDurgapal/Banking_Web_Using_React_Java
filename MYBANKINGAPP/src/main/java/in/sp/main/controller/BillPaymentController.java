package in.sp.main.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import in.sp.main.dto.BillPaymentRequest;
import in.sp.main.entity.BillPayment;
import in.sp.main.service.BillPaymentService;
import java.util.List;

@RestController
@RequestMapping("/api/bills")
@CrossOrigin(origins = "http://localhost:5173")
public class BillPaymentController {

    private final BillPaymentService billPaymentService;

    public BillPaymentController(BillPaymentService billPaymentService) {
        this.billPaymentService = billPaymentService;
    }

    @PostMapping("/pay")
    public ResponseEntity<?> payBill(@RequestBody BillPaymentRequest request) {
        try {
            BillPayment payment = billPaymentService.processPayment(request, request.getCustomerId());
            return ResponseEntity.ok().body(
                "✅ " + request.getServiceType().toUpperCase() +
                " payment of ₹" + payment.getAmount() + " successful!"
            );
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/history/{customerId}")
    public ResponseEntity<List<BillPayment>> getHistory(@PathVariable String customerId) {
        return ResponseEntity.ok(billPaymentService.getPaymentsByCustomer(customerId));
    }
}
