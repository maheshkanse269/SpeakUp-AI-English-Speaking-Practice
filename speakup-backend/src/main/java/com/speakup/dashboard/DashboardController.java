package com.speakup.dashboard;
import com.speakup.user.UserRepository; import org.springframework.web.bind.annotation.*; import java.security.Principal; import java.util.Map;
@RestController @RequestMapping("/api/dashboard")
public class DashboardController {
 private final UserRepository users; public DashboardController(UserRepository u){users=u;}
 @GetMapping public Map<String,Object> dashboard(Principal p){
  var u=users.findByEmail(p.getName()).orElseThrow();
  return Map.of("message","Welcome to SpeakUp!","fullName",u.getFullName(),"email",u.getEmail(),"dailyGoalMinutes",20,"completedChallenges",0);
 }
}
