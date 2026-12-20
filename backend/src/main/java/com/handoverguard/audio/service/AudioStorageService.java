
package com.handoverguard.audio.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

@Service
public class AudioStorageService {

    @Value("${app.audio.upload-dir:uploads/audio}")
    private String uploadDir;

    private static final long MAX_FILE_SIZE = 25L * 1024 * 1024;

    private static final Set<String> ALLOWED_EXTENSIONS = Set.of(
            ".mp3",
            ".wav",
            ".m4a",
            ".ogg",
            ".webm"
    );

    public String storeAudio(MultipartFile file) {

        // Check whether file exists
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Audio file is empty");
        }

        // Check file size
        if (file.getSize() > MAX_FILE_SIZE) {
            throw new IllegalArgumentException(
                    "Maximum audio size is 25 MB"
            );
        }

        // Validate file extension
        String originalName = file.getOriginalFilename();

        if (originalName == null || originalName.isBlank()) {
            throw new IllegalArgumentException("Invalid file name");
        }

        String safeOriginalName = Paths.get(originalName)
                .getFileName()
                .toString()
                .toLowerCase(Locale.ROOT);

        int dotIndex = safeOriginalName.lastIndexOf(".");

        if (dotIndex < 0) {
            throw new IllegalArgumentException(
                    "Audio file must have a valid extension"
            );
        }

        String extension = safeOriginalName.substring(dotIndex);

        if (!ALLOWED_EXTENSIONS.contains(extension)) {
            throw new IllegalArgumentException(
                    "Unsupported audio format. Allowed: MP3, WAV, M4A, OGG, WEBM"
            );
        }

        try {
            // Create upload directory
            Path directory = Paths.get(uploadDir)
                    .toAbsolutePath()
                    .normalize();

            Files.createDirectories(directory);

            // Generate unique filename
            String fileName = UUID.randomUUID() + extension;

            Path destination = directory.resolve(fileName)
                    .normalize();

            // Prevent path traversal
            if (!destination.startsWith(directory)) {
                throw new IllegalArgumentException("Invalid file path");
            }

            // Store audio file
            Files.copy(file.getInputStream(), destination);

            return fileName;

        } catch (IOException e) {
            throw new RuntimeException("Audio upload failed", e);
        }
    }
}
