package com.speakup.transcript;
import jakarta.validation.Valid; import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*; import java.security.Principal; import java.util.List;
@RestController @RequestMapping("/api/transcripts")
public class TranscriptController {
 private final TranscriptRepository repo; public TranscriptController(TranscriptRepository r){repo=r;}
 public record CreateTranscript(@NotBlank @Size(max=5000) String content,@Size(max=120) String topic){}
 @PostMapping public Transcript create(@Valid @RequestBody CreateTranscript r,Principal p){Transcript t=new Transcript();t.setEmail(p.getName());t.setContent(r.content());t.setTopic(r.topic());return repo.save(t);}
 @GetMapping public List<Transcript> list(Principal p){return repo.findTop50ByEmailOrderByCreatedAtDesc(p.getName());}
}
