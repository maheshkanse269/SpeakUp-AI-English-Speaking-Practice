package com.speakup.transcript;
import org.springframework.data.jpa.repository.JpaRepository; import java.util.List;
public interface TranscriptRepository extends JpaRepository<Transcript,Long>{ List<Transcript> findTop50ByEmailOrderByCreatedAtDesc(String email); }
