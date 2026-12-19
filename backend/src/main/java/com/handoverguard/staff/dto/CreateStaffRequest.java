
package com.handoverguard.staff.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CreateStaffRequest(

        @NotBlank
        @Size(max = 50)
        String employeeId,

        @NotBlank
        @Size(max = 100)
        String fullName,

        @NotBlank
        @Email
        String email,

        @NotBlank
        @Size(min = 8, max = 72)
        String password,

        @NotBlank
        @Pattern(
                regexp = "DOCTOR|NURSE|HEAD_NURSE|PHARMACIST|LAB_TECHNICIAN|ADMIN",
                message = "Invalid staff role"
        )
        String role

) {}