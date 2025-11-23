package in.sp.main.controller;

import in.sp.main.dto.LoginRequest;
import in.sp.main.dto.LoginResponse;
import in.sp.main.entity.Customer;
import in.sp.main.service.AuthService;
import in.sp.main.service.CustomerService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/auth/login")
@CrossOrigin(origins = "http://localhost:5713/") // for customer login
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/email")
    public ResponseEntity<?> loginWithEmail(@RequestBody LoginRequest request) {
    	
        try {
            LoginResponse response = authService.loginWithEmail(request.getEmail(), request.getPassword());
            
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    
    

//    @PostMapping("/phone")
//    public ResponseEntity<?> loginWithPhone(@RequestBody LoginRequest request) {
//        try {
//            LoginResponse response = authService.loginWithPhone(request.getPhone());
//            return ResponseEntity.ok(response);
//        } catch (RuntimeException e) {
//            return ResponseEntity.badRequest().body(e.getMessage());
//        }
//    }
}
