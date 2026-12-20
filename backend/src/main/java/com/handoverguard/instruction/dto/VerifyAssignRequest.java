package com.handoverguard.instruction.dto;

import jakarta.validation.constraints.NotNull;

public record VerifyAssignRequest(
        @NotNull Long assignedToStaffId
) {
}