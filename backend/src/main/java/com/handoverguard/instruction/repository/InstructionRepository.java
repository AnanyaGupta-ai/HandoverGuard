
package com.handoverguard.instruction.repository;

import com.handoverguard.instruction.entity.Instruction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface InstructionRepository
        extends JpaRepository<Instruction, UUID> {

    List<Instruction> findByHandover_Id(UUID handoverId);

    List<Instruction> findByAssignedTo_Id(Long staffId);

    List<Instruction> findByHandover_IdAndStatus(
            UUID handoverId,
            String status
    );
}
