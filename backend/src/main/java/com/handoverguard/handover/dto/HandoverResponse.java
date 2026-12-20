
package com.handoverguard.handover.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public record HandoverResponse(

        UUID id,

        UUID admissionId,
        String admissionReference,

        Long outgoingStaffId,
        String outgoingStaffName,

        Long incomingStaffId,
        String incomingStaffName,

        String shiftType,
        String transcript,
        String status,

        LocalDateTime createdAt,
        LocalDateTime submittedAt,
        LocalDateTime acknowledgedAt

) {
}
