
package com.handoverguard.admission.service;

import com.handoverguard.admission.dto.AdmissionResponse;
import com.handoverguard.admission.dto.CreateAdmissionRequest;
import com.handoverguard.admission.entity.Admission;
import com.handoverguard.admission.repository.AdmissionRepository;
import com.handoverguard.patient.entity.Patient;
import com.handoverguard.patient.repository.PatientRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class AdmissionService {

    private final AdmissionRepository admissionRepository;
    private final PatientRepository patientRepository;

    public AdmissionService(
            AdmissionRepository admissionRepository,
            PatientRepository patientRepository) {
        this.admissionRepository = admissionRepository;
        this.patientRepository = patientRepository;
    }

    public AdmissionResponse createAdmission(CreateAdmissionRequest request) {

        if (admissionRepository.existsByAdmissionReference(
                request.admissionReference())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Admission reference already exists"
            );
        }

        Patient patient = patientRepository.findById(request.patientId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Patient not found"
                ));

        Admission admission = new Admission();
        admission.setAdmissionReference(request.admissionReference().trim());
        admission.setPatient(patient);
        admission.setWard(request.ward().trim());
        admission.setBedNumber(request.bedNumber().trim());

        return mapToResponse(admissionRepository.save(admission));
    }

    @Transactional(readOnly = true)
    public AdmissionResponse getAdmission(UUID id) {

        Admission admission = admissionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Admission not found"
                ));

        return mapToResponse(admission);
    }

    @Transactional(readOnly = true)
    public List<AdmissionResponse> getAdmissionsByPatient(UUID patientId) {

        if (!patientRepository.existsById(patientId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Patient not found"
            );
        }

        return admissionRepository.findByPatient_Id(patientId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private AdmissionResponse mapToResponse(Admission admission) {

        Patient patient = admission.getPatient();

        return new AdmissionResponse(
                admission.getId(),
                admission.getAdmissionReference(),
                patient.getId(),
                patient.getPatientReference(),
                patient.getFullName(),
                admission.getWard(),
                admission.getBedNumber(),
                admission.getStatus(),
                admission.getAdmittedAt(),
                admission.getDischargedAt()
        );
    }
}
