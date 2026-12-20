
package com.handoverguard.auth.dto;

public record LoginResponse(
        String accessToken,
        String tokenType,
        Long staffId,
        String employeeId,
        String fullName,
        String email,
        String role
) {
}
