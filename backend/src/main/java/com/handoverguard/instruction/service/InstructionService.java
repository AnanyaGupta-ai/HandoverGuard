
package com.handoverguard.instruction.service;

import com.handoverguard.handover.entity.Handover;
import com.handoverguard.handover.repository.HandoverRepository;
import com.handoverguard.instruction.dto.CreateInstructionRequest;
import com.handoverguard.instruction.dto.InstructionResponse;
import com.handoverguard.instruction.entity.Instruction;
import com.handoverguard.instruction.repository.InstructionRepository;
import com.handoverguard.staff.entity.Staff;
import com.handoverguard.staff.repository.StaffRepository;

import jakarta.persistence.EntityNotFoundException;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@Service
public class InstructionService {

    private final InstructionRepository instructionRepository;
    private final HandoverRepository handoverRepository;
    private final StaffRepository staffRepository;

    public InstructionService(
            InstructionRepository instructionRepository,
            HandoverRepository handoverRepository,
            StaffRepository staffRepository
    ) {
        this.instructionRepository = instructionRepository;
        this.handoverRepository = handoverRepository;
        this.staffRepository = staffRepository;
    }

    // CREATE INSTRUCTION
    @Transactional
    public InstructionResponse createInstruction(
            CreateInstructionRequest request,
            String loggedInEmail
    ) {

        Staff currentStaff = getStaffByEmail(loggedInEmail);

        if (!currentStaff.isActive()) {
            throw new AccessDeniedException("Staff account is inactive");
        }

        Handover handover = handoverRepository
                .findById(request.handoverId())
                .orElseThrow(() ->
                        new EntityNotFoundException("Handover not found")
                );

        checkHandoverAccess(handover, currentStaff);

        if (!List.of("SUBMITTED", "ACKNOWLEDGED")
                .contains(handover.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Instructions can only be added to submitted handovers"
            );
        }

        String priority = request.priority() == null
                || request.priority().isBlank()
                ? "MEDIUM"
                : request.priority().trim().toUpperCase();

        if (!List.of("LOW", "MEDIUM", "HIGH").contains(priority)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Priority must be LOW, MEDIUM or HIGH"
            );
        }

        Instruction instruction = new Instruction();

        instruction.setHandover(handover);
        instruction.setDescription(request.description().trim());
        instruction.setSourceText(request.sourceText());
        instruction.setPriority(priority);
        instruction.setStatus("PENDING_VERIFICATION");

        return toResponse(instructionRepository.save(instruction));
    }

    // GET INSTRUCTIONS BY HANDOVER
    @Transactional(readOnly = true)
    public List<InstructionResponse> getInstructionsByHandover(
            UUID handoverId,
            String loggedInEmail
    ) {

        Staff currentStaff = getStaffByEmail(loggedInEmail);

        if (!currentStaff.isActive()) {
            throw new AccessDeniedException("Staff account is inactive");
        }

        Handover handover = handoverRepository
                .findById(handoverId)
                .orElseThrow(() ->
                        new EntityNotFoundException("Handover not found")
                );

        checkHandoverAccess(handover, currentStaff);

        return instructionRepository.findByHandover_Id(handoverId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // FIND STAFF
    private Staff getStaffByEmail(String email) {

        return staffRepository.findByEmail(email)
                .orElseThrow(() ->
                        new EntityNotFoundException("Staff account not found")
                );
    }

    // CHECK HANDOVER ACCESS
    private void checkHandoverAccess(
            Handover handover,
            Staff staff
    ) {

        if ("ADMIN".equalsIgnoreCase(staff.getRole())) {
            return;
        }

        Long staffId = staff.getId();

        boolean isOutgoing = handover.getOutgoingStaff()
                .getId()
                .equals(staffId);

        boolean isIncoming = handover.getIncomingStaff() != null
                && handover.getIncomingStaff()
                .getId()
                .equals(staffId);

        if (!isOutgoing && !isIncoming) {
            throw new AccessDeniedException(
                    "You are not authorized to access this handover"
            );
        }
    }

    // ENTITY TO RESPONSE DTO
    private InstructionResponse toResponse(Instruction instruction) {

        Staff assignedTo = instruction.getAssignedTo();
        Staff verifiedBy = instruction.getVerifiedBy();

        return new InstructionResponse(
                instruction.getId(),
                instruction.getHandover().getId(),
                instruction.getDescription(),
                instruction.getSourceText(),
                instruction.getPriority(),
                instruction.getStatus(),
                assignedTo != null ? assignedTo.getId() : null,
                assignedTo != null ? assignedTo.getFullName() : null,
                verifiedBy != null ? verifiedBy.getId() : null,
                verifiedBy != null ? verifiedBy.getFullName() : null,
                instruction.getVerifiedAt(),
                instruction.getAcknowledgedAt(),
                instruction.getCompletedAt(),
                instruction.getCreatedAt()
        );
    }
}
