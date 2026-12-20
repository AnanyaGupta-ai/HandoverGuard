
package com.handoverguard.admission.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public record AdmissionResponse(
        UUID id,
        String admissionReference,
        UUID patientId,
        String patientReference,
        String patientName,
        String ward,
        String bedNumber,
        String status,
        LocalDateTime admittedAt,
        LocalDateTime dischargedAt
) {}
