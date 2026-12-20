
package com.handoverguard.handover.controller;

import com.handoverguard.handover.dto.CreateHandoverRequest;
import com.handoverguard.handover.dto.HandoverResponse;
import com.handoverguard.handover.service.HandoverService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/handovers")
public class HandoverController {

    private final HandoverService handoverService;

    public HandoverController(HandoverService handoverService) {
        this.handoverService = handoverService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public HandoverResponse createHandover(
            @Valid @RequestBody CreateHandoverRequest request,
            Authentication authentication
    ) {
        return handoverService.createHandover(
                request,
                authentication.getName()
        );
    }

    @GetMapping("/{id}")
    public HandoverResponse getHandover(
            @PathVariable UUID id,
            Authentication authentication
    ) {
        return handoverService.getHandoverById(
                id,
                authentication.getName()
        );
    }

    @GetMapping("/admission/{admissionId}")
    public List<HandoverResponse> getHandoversByAdmission(
            @PathVariable UUID admissionId,
            Authentication authentication
    ) {
        return handoverService.getHandoversByAdmission(
                admissionId,
                authentication.getName()
        );
    }

    @PatchMapping("/{id}/submit")
    public HandoverResponse submitHandover(
            @PathVariable UUID id,
            Authentication authentication
    ) {
        return handoverService.submitHandover(
                id,
                authentication.getName()
        );
    }

    @PatchMapping("/{id}/acknowledge")
    public HandoverResponse acknowledgeHandover(
            @PathVariable UUID id,
            Authentication authentication
    ) {
        return handoverService.acknowledgeHandover(
                id,
                authentication.getName()
        );
    }
}
