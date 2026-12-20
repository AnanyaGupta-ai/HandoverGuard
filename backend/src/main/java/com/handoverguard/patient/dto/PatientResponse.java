package com.handoverguard.patient.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public record PatientResponse(

        UUID id,
        String patientReference,
        String fullName,
        Integer age,
        String gender,
        String bloodGroup,
        String allergies,
        String medicalConditions,
        LocalDateTime createdAt

) {}