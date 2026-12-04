package com.speakup.auth;
import com.speakup.user.*; import com.speakup.security.JwtService;
import jakarta.validation.Valid; import jakarta.validation.constraints.*;
import org.springframework.http.*; import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*; import java.util.Map;
@RestController @RequestMapping("/api/auth")
public class AuthController {
 private final UserRepository users; private final PasswordEncoder encoder; private final JwtService jwt;
 public AuthController(UserRepository u,PasswordEncoder e,JwtService j){users=u;encoder=e;jwt=j;}
 public record RegisterRequest(@NotBlank String fullName,@Email @NotBlank String email,@Size(min=8) String password){}
 public record LoginRequest(@Email @NotBlank String email,@NotBlank String password){}
 @PostMapping("/register") public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest r){
  if(users.existsByEmail(r.email().toLowerCase())) return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message","Email is already registered."));
  User u=new User();u.setFullName(r.fullName().trim());u.setEmail(r.email().toLowerCase().trim());u.setPassword(encoder.encode(r.password()));users.save(u);
  return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("token",jwt.generate(u.getEmail()),"fullName",u.getFullName(),"email",u.getEmail()));
 }
 @PostMapping("/login") public ResponseEntity<?> login(@Valid @RequestBody LoginRequest r){
  User u=users.findByEmail(r.email().toLowerCase().trim()).orElse(null);
  if(u==null||!encoder.matches(r.password(),u.getPassword())) return ResponseEntity.status(401).body(Map.of("message","Invalid email or password."));
  return ResponseEntity.ok(Map.of("token",jwt.generate(u.getEmail()),"fullName",u.getFullName(),"email",u.getEmail()));
 }
}
