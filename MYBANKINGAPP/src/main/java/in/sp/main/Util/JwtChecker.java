package in.sp.main.Util;

import io.jsonwebtoken.*;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;

public class JwtChecker {

    public static void main(String[] args) {
        // Replace these with your token and secret
        String token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJwQGdtYWlsLmNvbSIsImlhdCI6MTc2MTQ4NDcwMSwiZXhwIjoxNzYxNDg4MzAxfQ.VbLMuHH0dogkWQ1QE7B9_FGeqSaXAhQGTb7EHIQSx4E";
        // Put exactly what you have in application.properties (secret string).
        // If your property is Base64 text like "YkGdpYDT..." paste that full Base64 string here.
        String secretFromProps = "MO0xTH9g3mBRR1Y12EBaYW5OuICLIWR7Y1veuid9IZo=";

        verifyToken(token, secretFromProps);
    }

    public static void verifyToken(String token, String secretFromProps) {
        try {
            Key signingKey = getSigningKey(secretFromProps);

            // Parse & validate (signature + expiration)
            Jws<Claims> jws = Jwts.parserBuilder()
                                  .setSigningKey(signingKey)
                                  .build()
                                  .parseClaimsJws(token);

            Claims claims = jws.getBody();
            System.out.println("✅ Token is valid (signature OK).");
            System.out.println("Subject: " + claims.getSubject());
            Date iat = claims.getIssuedAt();
            Date exp = claims.getExpiration();
            System.out.println("Issued at: " + (iat != null ? iat : "n/a"));
            System.out.println("Expiration: " + (exp != null ? exp : "n/a"));
            System.out.println("Full claims: " + claims);

        } catch (ExpiredJwtException e) {
            System.out.println("⛔ Token expired at: " + e.getClaims().getExpiration());
        } catch (UnsupportedJwtException e) {
            System.out.println("⛔ Unsupported JWT: " + e.getMessage());
        } catch (MalformedJwtException e) {
            System.out.println("⛔ Malformed JWT: " + e.getMessage());
        } catch (io.jsonwebtoken.security.SignatureException e) {
            System.out.println("⛔ Invalid signature — secret does not match the signing key.");
        } catch (IllegalArgumentException e) {
            System.out.println("⛔ Illegal argument: " + e.getMessage());
        } catch (Exception e) {
            System.out.println("⛔ Other error: " + e.getClass().getSimpleName() + " : " + e.getMessage());
        }
    }

    /**
     * Builds the Key used for HMAC verification.
     * If the configured secret is Base64-encoded (common pattern), decode it first.
     * Otherwise use UTF-8 bytes of the provided string.
     */
    private static Key getSigningKey(String secretFromProps) {
        // Try treating it as Base64 first (will throw IllegalArgumentException if not base64)
        try {
            byte[] keyBytes = Decoders.BASE64.decode(secretFromProps);
            // If decode succeeded, use those bytes
            return Keys.hmacShaKeyFor(keyBytes);
        } catch (IllegalArgumentException ignored) {
            // Not Base64 — use raw UTF-8 bytes (common simple case)
            byte[] keyBytes = secretFromProps.getBytes(StandardCharsets.UTF_8);
            // HMAC-SHA256 requires a 256-bit key (32 bytes) ideally — warn if shorter.
            if (keyBytes.length < 32) {
                System.out.println("⚠️  Warning: key < 32 bytes. For HS256 use at least a 256-bit key.");
            }
            return Keys.hmacShaKeyFor(keyBytes);
        }
    }
}
