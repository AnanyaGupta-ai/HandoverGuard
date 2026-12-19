
package com.handoverguard.admission.repository;

import com.handoverguard.admission.entity.Admission;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AdmissionRepository
        extends JpaRepository<Admission, UUID> {

    Optional<Admission> findByAdmissionReference(String admissionReference);

    boolean existsByAdmissionReference(String admissionReference);

    List<Admission> findByPatient_Id(UUID patientId);
}
