
package com.handoverguard.instruction.controller;

import com.handoverguard.instruction.dto.CreateInstructionRequest;
import com.handoverguard.instruction.dto.InstructionResponse;
import com.handoverguard.instruction.service.InstructionService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/instructions")
public class InstructionController {

    private final InstructionService instructionService;

    public InstructionController(InstructionService instructionService) {
        this.instructionService = instructionService;
    }

    // CREATE INSTRUCTION
    @PostMapping
    public ResponseEntity<InstructionResponse> createInstruction(
            @Valid @RequestBody CreateInstructionRequest request,
            Authentication authentication
    ) {

        InstructionResponse response =
                instructionService.createInstruction(
                        request,
                        authentication.getName()
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // GET INSTRUCTIONS BY HANDOVER
    @GetMapping("/handover/{handoverId}")
    public ResponseEntity<List<InstructionResponse>> getInstructionsByHandover(
            @PathVariable UUID handoverId,
            Authentication authentication
    ) {

        return ResponseEntity.ok(
                instructionService.getInstructionsByHandover(
                        handoverId,
                        authentication.getName()
                )
        );
    }
}
