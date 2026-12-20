
package com.handoverguard.staff.dto;

import java.time.LocalDateTime;

public record StaffResponse(
        Long id,
        String employeeId,
        String fullName,
        String email,
        String role,
        boolean active,
        LocalDateTime createdAt
) {}
