
package com.handoverguard.admission.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.UUID;

public record CreateAdmissionRequest(

        @NotBlank
        String admissionReference,

        @NotNull
        UUID patientId,

        @NotBlank
        String ward,

        @NotBlank
        String bedNumber
) {}

