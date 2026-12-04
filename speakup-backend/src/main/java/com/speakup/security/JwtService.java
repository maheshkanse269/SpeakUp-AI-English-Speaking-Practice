package com.speakup.security;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import jakarta.annotation.PostConstruct;
import java.util.Base64;
@Service
public class JwtService {
    @Value("${app.jwt.secret:}") private String configuredSecret;
    @Value("${app.jwt.expiration-ms:3600000}") private long expirationMs;
    private SecretKey key;
    @PostConstruct void init() {
        if (configuredSecret == null || configuredSecret.isBlank())
            throw new IllegalStateException("Set JWT_SECRET to a Base64-encoded secret of at least 32 bytes.");
        try {
            byte[] bytes = Base64.getDecoder().decode(configuredSecret);
            if (bytes.length < 32) throw new IllegalStateException("JWT_SECRET must decode to at least 32 bytes.");
            key = Keys.hmacShaKeyFor(bytes);
        } catch (IllegalArgumentException ex) {
            throw new IllegalStateException("JWT_SECRET must be valid Base64.", ex);
        }
    }
    public String generate(String email) {
        Date now = new Date();
        return Jwts.builder().subject(email).issuedAt(now).expiration(new Date(now.getTime()+expirationMs)).signWith(key).compact();
    }
    public String extractEmail(String token) { return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload().getSubject(); }
}
