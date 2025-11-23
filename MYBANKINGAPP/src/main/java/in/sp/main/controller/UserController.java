package in.sp.main.controller;

import in.sp.main.Util.JwtUtil;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import in.sp.main.dto.LoginRequest;
import in.sp.main.entity.Admin;
import in.sp.main.respository.AdminRepository;
import in.sp.main.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/admin")
public class UserController {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private AdminService otpService;

    @Autowired
    private JwtUtil jwtService;
//
//    // ✅ Email login
    @PostMapping("/login/email")
    public ResponseEntity<Map<String, String>> loginWithEmail(@RequestBody LoginRequest request) {
        Optional<Admin> adminOpt = adminRepository.findByEmail(request.getEmail());

        if (adminOpt.isEmpty()) {
            return ResponseEntity
                    .status(404)
                    .body(Map.of("message", "Admin not found"));
        }

        Admin admin = adminOpt.get();
        if (!request.getPassword().equals(admin.getPassword())) {
            return ResponseEntity
                    .status(401)
                    .body(Map.of("message", "Invalid password"));
        }

        // ✅ Generate JWT token
        String token = jwtService.generateToken(admin.getEmail());
        return ResponseEntity.ok(Map.of(
                "message", "Login successful",
                "token", token
        ));
    }

    // ✅ OTP send
    @PostMapping("/login/send-otp")
    public ResponseEntity<Map<String, String>> sendOtp(@RequestBody Map<String, String> payload) {
        String phone = payload.get("phone");
        Optional<Admin> adminOpt = adminRepository.findByPhone(phone);

        if (adminOpt.isEmpty()) {
            return ResponseEntity
                    .status(404)
                    .body(Map.of("message", "Admin not found"));
        }

        boolean sent = otpService.sendOtp(phone);
        return ResponseEntity.ok(Map.of("message", sent ? "OTP sent" : "Failed to send OTP"));
    }

    // ✅ OTP verify
    @PostMapping("/login/verify-otp")
    public ResponseEntity<Map<String, String>> verifyOtp(@RequestParam String phone, @RequestParam String otp) {
        boolean verified = otpService.verifyOtp(phone, otp);
        return ResponseEntity.ok(Map.of("message", verified ? "Phone login success" : "Invalid OTP"));
    }

    // ✅ Dashboard - protected route
    @GetMapping("/dashboard")
    public ResponseEntity<String> accessDashboard() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = (String) authentication.getPrincipal();

        return ResponseEntity.ok("Welcome to Dashboard, " + username);
    }
}
