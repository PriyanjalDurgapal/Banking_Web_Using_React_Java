package in.sp.main.service;

import in.sp.main.Util.JwtUtil;
import in.sp.main.dto.LoginResponse;
import in.sp.main.entity.Customer;
import in.sp.main.respository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.util.Base64;

@Service
public class AuthService {

    private final CustomerRepository customerRepository;

    @Autowired
    private JwtUtil jwtUtil;

    public AuthService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    public LoginResponse loginWithEmail(String email, String password) {
        try {
        	System.out.println(email);
            Customer customer = customerRepository.findByEmail(email)
                    .orElseThrow(() -> new RuntimeException("Customer not found"));

            if (!customer.getPassword().equals(password)) {
                throw new RuntimeException("Invalid password");
            }

            String token = jwtUtil.generateToken(email);
            return new LoginResponse(customer.getId(), customer.getEmail(), token);

        } catch (Exception e) {
        	 return new LoginResponse(0L, email, null);
        }
    }

//    public LoginResponse loginWithPhone(String phone) {
//        Customer customer = customerRepository.findByPhone(phone)
//                .orElseThrow(() -> new RuntimeException("Customer not found"));
//
//        String token = generateTempToken();
//        return new LoginResponse(customer.getId(), customer.getEmail(), token);
//    }


}
