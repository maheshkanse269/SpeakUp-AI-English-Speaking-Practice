package com.speakup.challenge;
import org.springframework.web.bind.annotation.*; import java.time.LocalDate; import java.util.Map;
@RestController @RequestMapping("/api/challenges")
public class ChallengeController {
 @GetMapping("/daily") public Map<String,String> daily(){
  String[] prompts={"Introduce yourself and describe your goals.","Talk about your favourite book or movie.","Describe a challenge you overcame.","Explain your daily routine in English.","Talk about a place you want to visit."};
  int index=Math.floorMod(LocalDate.now().getDayOfYear(),prompts.length);
  return Map.of("date",LocalDate.now().toString(),"title","Daily Speaking Challenge","prompt",prompts[index],"durationMinutes","2");
 }
}
