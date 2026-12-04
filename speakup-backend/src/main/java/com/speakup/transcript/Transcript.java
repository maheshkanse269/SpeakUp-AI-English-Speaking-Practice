package com.speakup.transcript;
import jakarta.persistence.*; import java.time.LocalDateTime;
@Entity @Table(name="transcripts")
public class Transcript {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private String email;
 @Column(nullable=false,length=5000) private String content;
 private String topic; private LocalDateTime createdAt=LocalDateTime.now();
 public Long getId(){return id;} public String getEmail(){return email;} public void setEmail(String v){email=v;}
 public String getContent(){return content;} public void setContent(String v){content=v;}
 public String getTopic(){return topic;} public void setTopic(String v){topic=v;}
 public LocalDateTime getCreatedAt(){return createdAt;}
}
