
package com.handoverguard.auth.service;

import com.handoverguard.auth.dto.LoginRequest;
import com.handoverguard.auth.dto.LoginResponse;
import com.handoverguard.security.JwtService;
import com.handoverguard.staff.entity.Staff;
import com.handoverguard.staff.repository.StaffRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final StaffRepository staffRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            StaffRepository staffRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService
    ) {
        this.staffRepository = staffRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public LoginResponse login(LoginRequest request) {

        Staff staff = staffRepository
                .findByEmail(request.email().trim().toLowerCase())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Invalid email or password"
                ));

        if (!staff.isActive()) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password"
            );
        }

        if (!passwordEncoder.matches(
                request.password(),
                staff.getPassword()
        )) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password"
            );
        }

        String token = jwtService.generateToken(staff);

        return new LoginResponse(
                token,
                "Bearer",
                staff.getId(),
                staff.getEmployeeId(),
                staff.getFullName(),
                staff.getEmail(),
                staff.getRole()
        );
    }
}
