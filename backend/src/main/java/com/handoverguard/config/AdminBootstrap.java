
package com.handoverguard.config;

import com.handoverguard.staff.entity.Staff;
import com.handoverguard.staff.repository.StaffRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Component
public class AdminBootstrap implements ApplicationRunner {

    private final StaffRepository staffRepository;
    private final PasswordEncoder passwordEncoder;

    private final String employeeId;
    private final String fullName;
    private final String email;
    private final String password;

    public AdminBootstrap(
            StaffRepository staffRepository,
            PasswordEncoder passwordEncoder,
            @Value("${app.bootstrap.admin.employee-id:}") String employeeId,
            @Value("${app.bootstrap.admin.full-name:}") String fullName,
            @Value("${app.bootstrap.admin.email:}") String email,
            @Value("${app.bootstrap.admin.password:}") String password
    ) {
        this.staffRepository = staffRepository;
        this.passwordEncoder = passwordEncoder;
        this.employeeId = employeeId;
        this.fullName = fullName;
        this.email = email;
        this.password = password;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {

        if (employeeId.isBlank()
                || fullName.isBlank()
                || email.isBlank()
                || password.isBlank()) {
            return;
        }

        String normalizedEmail = email.trim().toLowerCase(Locale.ROOT);
        String normalizedEmployeeId = employeeId.trim();

        if (staffRepository.existsByEmail(normalizedEmail)) {
            return;
        }

        if (staffRepository.existsByEmployeeId(normalizedEmployeeId)) {
            throw new IllegalStateException(
                    "Bootstrap employee ID already belongs to another account"
            );
        }

        if (password.length() < 12 || password.length() > 72) {
            throw new IllegalStateException(
                    "Bootstrap admin password must be between 12 and 72 characters"
            );
        }

        Staff admin = new Staff();

        admin.setEmployeeId(normalizedEmployeeId);
        admin.setFullName(fullName.trim());
        admin.setEmail(normalizedEmail);
        admin.setPassword(passwordEncoder.encode(password));
        admin.setRole("ADMIN");
        admin.setActive(true);

        staffRepository.save(admin);

        System.out.println("Initial ADMIN account created successfully.");
    }
}
