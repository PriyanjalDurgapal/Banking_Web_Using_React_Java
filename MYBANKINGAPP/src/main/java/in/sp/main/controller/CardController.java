package in.sp.main.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import in.sp.main.service.CustomerService;

@RestController
@RequestMapping("/api/card")
@CrossOrigin(origins = "http://localhost:5713")
public class CardController {

    private final CustomerService service;

    public CardController(CustomerService service) {
        this.service = service;
    }

    @PostMapping("/block/send-otp")
    public ResponseEntity<?> sendBlockOtp(@RequestBody Map<String, String> body) {
        Long customerId = Long.parseLong(body.get("customerId"));
        String res = service.sendBlockCardOTP(customerId);
        return ResponseEntity.ok(Map.of("message", res));
    }
    @PostMapping("/block/verify-otp")
    public ResponseEntity<?> verifyOtpAndBlock(@RequestBody Map<String, String> body) {
        Long customerId = Long.parseLong(body.get("customerId"));
        String otp = body.get("otp");

        String result = service.verifyOTPAndBlockCard(customerId, otp);
        return ResponseEntity.ok(Map.of("message", result));
    }


    @PostMapping("/unblock")
    public ResponseEntity<?> unblockCard(@RequestBody Map<String, String> body) {
        Long customerId = Long.parseLong(body.get("customerId"));
        service.unblockCard(customerId);
        return ResponseEntity.ok(Map.of("message", "Card unblocked successfully"));
    }

    @PostMapping("/upgrade")
    public ResponseEntity<?> upgradeTier(@RequestBody Map<String, String> body) {
        Long id = Long.parseLong(body.get("customerId"));
        String tier = body.get("tier");
        service.upgradeCardTier(id, tier);
        return ResponseEntity.ok(Map.of("message", tier + " card activated!"));
    }
}
