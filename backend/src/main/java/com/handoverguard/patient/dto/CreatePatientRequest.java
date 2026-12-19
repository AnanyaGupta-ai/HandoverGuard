package com.handoverguard.patient.dto;

import jakarta.validation.constraints.*;

public record CreatePatientRequest(

        @NotBlank
        String patientReference,

        @NotBlank
        String fullName,

        @NotNull
        @Min(0)
        @Max(120)
        Integer age,

        @NotBlank
        String gender,

        String bloodGroup,

        String allergies,

        String medicalConditions

) {}
