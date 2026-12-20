
package com.handoverguard.audio.controller;

import com.handoverguard.audio.service.AudioStorageService;
import com.handoverguard.handover.entity.Handover;
import com.handoverguard.handover.repository.HandoverRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/audio")
public class AudioController {

    private final AudioStorageService audioStorageService;
    private final HandoverRepository handoverRepository;

    public AudioController(
            AudioStorageService audioStorageService,
            HandoverRepository handoverRepository
    ) {
        this.audioStorageService = audioStorageService;
        this.handoverRepository = handoverRepository;
    }

    @PostMapping("/upload/{handoverId}")
    public ResponseEntity<Map<String, String>> uploadAudio(
            @PathVariable UUID handoverId,
            @RequestParam("file") MultipartFile file
    ) {
        Handover handover = handoverRepository.findById(handoverId)
                .orElseThrow(() ->
                        new RuntimeException("Handover not found"));

        if (!"DRAFT".equals(handover.getStatus())) {
            throw new IllegalStateException(
                    "Audio can only be uploaded to draft handovers"
            );
        }

        String fileName = audioStorageService.storeAudio(file);

        handover.setAudioFileName(fileName);
        handoverRepository.save(handover);

        return ResponseEntity.ok(
                Map.of(
                        "message", "Audio uploaded successfully",
                        "fileName", fileName,
                        "handoverId", handoverId.toString(),
                        "status", "UPLOADED"
                )
        );
    }
}
