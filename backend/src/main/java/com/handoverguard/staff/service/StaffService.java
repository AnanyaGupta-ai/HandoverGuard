
package com.handoverguard.staff.service;

import com.handoverguard.staff.dto.CreateStaffRequest;
import com.handoverguard.staff.dto.StaffResponse;
import com.handoverguard.staff.entity.Staff;
import com.handoverguard.staff.repository.StaffRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.Locale;

@Service
public class StaffService {

    private final StaffRepository staffRepository;
    private final PasswordEncoder passwordEncoder;

    public StaffService(
            StaffRepository staffRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.staffRepository = staffRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public StaffResponse createStaff(CreateStaffRequest request) {

        String email = request.email().trim().toLowerCase(Locale.ROOT);
        String employeeId = request.employeeId().trim();

        if (staffRepository.existsByEmail(email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already exists"
            );
        }

        if (staffRepository.existsByEmployeeId(employeeId)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Employee ID already exists"
            );
        }

        Staff staff = new Staff();

        staff.setEmployeeId(employeeId);
        staff.setFullName(request.fullName().trim());
        staff.setEmail(email);
        staff.setPassword(passwordEncoder.encode(request.password()));
        staff.setRole(request.role());
        staff.setActive(true);

        Staff savedStaff = staffRepository.save(staff);

        return new StaffResponse(
                savedStaff.getId(),
                savedStaff.getEmployeeId(),
                savedStaff.getFullName(),
                savedStaff.getEmail(),
                savedStaff.getRole(),
                savedStaff.isActive(),
                savedStaff.getCreatedAt()
        );
    }
}
