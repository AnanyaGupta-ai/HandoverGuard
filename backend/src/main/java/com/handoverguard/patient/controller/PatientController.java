
package com.handoverguard.patient.controller;

import com.handoverguard.patient.dto.CreatePatientRequest;
import com.handoverguard.patient.dto.PatientResponse;
import com.handoverguard.patient.service.PatientService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/patients")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasRole('ADMIN')")
    public PatientResponse createPatient(
            @Valid @RequestBody CreatePatientRequest request) {

        return patientService.createPatient(request);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public PatientResponse getPatient(@PathVariable UUID id) {
        return patientService.getPatient(id);
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<PatientResponse> getAllPatients() {
        return patientService.getAllPatients();
    }
}
