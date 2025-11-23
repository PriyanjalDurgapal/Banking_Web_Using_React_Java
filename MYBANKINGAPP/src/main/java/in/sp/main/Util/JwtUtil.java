package in.sp.main.Util;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Base64;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Component
public class JwtUtil {

    // ✅ Keep one fixed Base64 key (don’t change it after creating tokens)
    private static final String SECRET_KEY = "MO0xTH9g3mBRR1Y12EBaYW5OuICLIWR7Y1veuid9IZo=";

    // ✅ Decode the Base64 key properly
    private SecretKey getSigningKey() {
        byte[] decodedKey = Base64.getDecoder().decode(SECRET_KEY);
        return Keys.hmacShaKeyFor(decodedKey);
    }

    // ✅ Generate token
    public String generateToken(String username) {
        Map<String, Object> claims = new HashMap<>();
        long expirationTimeMillis = 1000 * 60 * 60; // 1 hour
        return Jwts.builder()
                .setClaims(claims)
                .setSubject(username)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + expirationTimeMillis))
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    // ✅ Extract username
    public String extractUsername(String token) {
        return extractAllClaims(token).getSubject();
    }

    // ✅ Extract expiration date
    public Date extractExpiration(String token) {
        return extractAllClaims(token).getExpiration();
    }

    // ✅ Extract all claims (checks signature)
    private Claims extractAllClaims(String token) {
        try {
            return Jwts.parserBuilder()
                    .setSigningKey(getSigningKey())
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
        } catch (ExpiredJwtException e) {
            throw new RuntimeException("Token has expired", e);
        } catch (JwtException e) {
            throw new RuntimeException("Invalid JWT token", e);
        }
    }

    // ✅ Check if token is expired
    private Boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    // ✅ Validate token
    public Boolean validateToken(String token, String username) {
        final String extractedUsername = extractUsername(token);
        return (extractedUsername.equals(username) && !isTokenExpired(token));
    }

    // ✅ Quick test method
    public static void main(String[] args) {
        JwtUtil jwt = new JwtUtil();
        String token = jwt.generateToken("p@gmail.com");
        System.out.println("Generated Token:\n" + token);
        System.out.println("\nExtracted Username: " + jwt.extractUsername(token));
        System.out.println("\nIs Valid: " + jwt.validateToken(token, "p@gmail.com"));
    }
}
