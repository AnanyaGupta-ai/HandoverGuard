
package com.handoverguard.admission.controller;

import com.handoverguard.admission.dto.AdmissionResponse;
import com.handoverguard.admission.dto.CreateAdmissionRequest;
import com.handoverguard.admission.service.AdmissionService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admissions")
public class AdmissionController {

    private final AdmissionService admissionService;

    public AdmissionController(AdmissionService admissionService) {
        this.admissionService = admissionService;
    }

    // Create a new admission
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasRole('ADMIN')")
    public AdmissionResponse createAdmission(
            @Valid @RequestBody CreateAdmissionRequest request) {

        return admissionService.createAdmission(request);
    }

    // Get admission by ID
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public AdmissionResponse getAdmission(@PathVariable UUID id) {

        return admissionService.getAdmission(id);
    }

    // Get all admissions of a patient
    @GetMapping("/patient/{patientId}")
    @PreAuthorize("hasRole('ADMIN')")
    public List<AdmissionResponse> getAdmissionsByPatient(
            @PathVariable UUID patientId) {

        return admissionService.getAdmissionsByPatient(patientId);
    }
}
