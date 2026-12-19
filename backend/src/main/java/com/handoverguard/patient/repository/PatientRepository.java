package com.handoverguard.patient.repository;

import com.handoverguard.patient.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface PatientRepository
        extends JpaRepository<Patient, UUID> {

    Optional<Patient> findByPatientReference(String patientReference);

    boolean existsByPatientReference(String patientReference);
}