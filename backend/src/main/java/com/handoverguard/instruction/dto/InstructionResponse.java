
package com.handoverguard.instruction.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public record InstructionResponse(

        UUID id,

        UUID handoverId,

        String description,

        String sourceText,

        String priority,

        String status,

        Long assignedToStaffId,

        String assignedToStaffName,

        Long verifiedByStaffId,

        String verifiedByStaffName,

        LocalDateTime verifiedAt,

        LocalDateTime acknowledgedAt,

        LocalDateTime completedAt,

        LocalDateTime createdAt

) {
}
