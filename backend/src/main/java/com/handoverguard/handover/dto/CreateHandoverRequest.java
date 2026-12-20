
package com.handoverguard.handover.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record CreateHandoverRequest(

        @NotNull
        UUID admissionId,

        Long incomingStaffId,

        @NotBlank
        @Size(max = 20)
        String shiftType,

        @NotBlank
        String transcript

) {
}
