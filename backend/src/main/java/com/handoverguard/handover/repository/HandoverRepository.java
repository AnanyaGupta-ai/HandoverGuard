
package com.handoverguard.handover.repository;

import com.handoverguard.handover.entity.Handover;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface HandoverRepository extends JpaRepository<Handover, UUID> {

    List<Handover> findByAdmission_Id(UUID admissionId);

    List<Handover> findByOutgoingStaff_Id(UUID staffId);

    List<Handover> findByIncomingStaff_Id(UUID staffId);

    List<Handover> findByAdmission_IdAndStatus(
            UUID admissionId,
            String status
    );
}
