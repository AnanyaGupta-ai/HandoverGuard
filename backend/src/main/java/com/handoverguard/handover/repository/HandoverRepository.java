
package com.handoverguard.handover.repository;

import com.handoverguard.handover.entity.Handover;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface HandoverRepository extends JpaRepository<Handover, UUID> {

    // Find all handovers associated with an admission
    List<Handover> findByAdmission_Id(UUID admissionId);

    // Find handovers created by outgoing staff
    List<Handover> findByOutgoingStaff_Id(Long staffId);

    // Find handovers assigned to incoming staff
    List<Handover> findByIncomingStaff_Id(Long staffId);

    // Find handovers by admission and status
    List<Handover> findByAdmission_IdAndStatus(
            UUID admissionId,
            String status
    );
}
