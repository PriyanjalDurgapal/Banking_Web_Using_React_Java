package in.sp.main.service;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.Optional;
import java.util.Random;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import in.sp.main.entity.Admin;
import in.sp.main.respository.AdminRepository;

@Service
public class AdminService {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Autowired
    private SmsService smsService;

    // OTP cache (phone -> OTP + expiry)
    private final Map<String, OtpEntry> otpCache = new ConcurrentHashMap<>();

    // ✅ Login using Email and Password
    public boolean validateEmailLogin(String email, String password) {
        Optional<Admin> optionalAdmin = adminRepository.findByEmail(email);
        if (optionalAdmin.isEmpty()) return false;

        Admin admin = optionalAdmin.get();
        return passwordEncoder.matches(password, admin.getPassword());
    }

    // ✅ Send OTP to phone number
    public boolean sendOtp(String phone){
        String otp = String.format("%06d", new Random().nextInt(999999));
        LocalDateTime expiryTime = LocalDateTime.now().plusMinutes(5);

        otpCache.put(phone, new OtpEntry(otp, expiryTime));
        smsService.sendMessage(phone, "Your OTP is: " + otp);

        System.out.println("OTP sent to " + phone + ": " + otp);
        return true;
    }

    // ✅ Verify entered OTP
    public boolean verifyOtp(String phone, String userOtp) {
        OtpEntry entry = otpCache.get(phone);

        if (entry == null || LocalDateTime.now().isAfter(entry.expiry)) {
            return false; // OTP expired or not found
        }

        boolean matched = entry.otp.equals(userOtp);
        if (matched) otpCache.remove(phone); // Clean up on success
        return matched;
    }

    // ✅ OTP Entry Holder Class
    private static class OtpEntry {
        String otp;
        LocalDateTime expiry;

        OtpEntry(String otp, LocalDateTime expiry) {
            this.otp = otp;
            this.expiry = expiry;
        }
    }
}
