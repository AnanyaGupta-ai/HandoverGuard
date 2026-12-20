
package com.handoverguard.instruction.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record CreateInstructionRequest(

        @NotNull
        UUID handoverId,

        @NotBlank
        @Size(max = 5000)
        String description,

        @Size(max = 5000)
        String sourceText,

        String priority

) {
}
