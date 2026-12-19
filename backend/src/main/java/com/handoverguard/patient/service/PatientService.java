
package com.handoverguard.patient.service;

import com.handoverguard.patient.dto.CreatePatientRequest;
import com.handoverguard.patient.dto.PatientResponse;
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
public class PatientService {

    private final PatientRepository patientRepository;

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    public PatientResponse createPatient(CreatePatientRequest request) {

        String reference = request.patientReference().trim();

        if (patientRepository.existsByPatientReference(reference)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Patient reference already exists"
            );
        }

        Patient patient = new Patient();
        patient.setPatientReference(reference);
        patient.setFullName(request.fullName().trim());
        patient.setAge(request.age());
        patient.setGender(request.gender().trim());
        patient.setBloodGroup(request.bloodGroup());
        patient.setAllergies(request.allergies());
        patient.setMedicalConditions(request.medicalConditions());

        return mapToResponse(patientRepository.save(patient));
    }

    @Transactional(readOnly = true)
    public PatientResponse getPatient(UUID id) {

        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Patient not found"
                ));

        return mapToResponse(patient);
    }

    @Transactional(readOnly = true)
    public List<PatientResponse> getAllPatients() {

        return patientRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private PatientResponse mapToResponse(Patient patient) {

        return new PatientResponse(
                patient.getId(),
                patient.getPatientReference(),
                patient.getFullName(),
                patient.getAge(),
                patient.getGender(),
                patient.getBloodGroup(),
                patient.getAllergies(),
                patient.getMedicalConditions(),
                patient.getCreatedAt()
        );
    }
}
