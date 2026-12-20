
package com.handoverguard.handover.service;

import com.handoverguard.admission.entity.Admission;
import com.handoverguard.admission.repository.AdmissionRepository;

import com.handoverguard.handover.dto.CreateHandoverRequest;
import com.handoverguard.handover.dto.HandoverResponse;
import com.handoverguard.handover.entity.Handover;
import com.handoverguard.handover.repository.HandoverRepository;

import com.handoverguard.staff.entity.Staff;
import com.handoverguard.staff.repository.StaffRepository;

import jakarta.persistence.EntityNotFoundException;

import org.springframework.http.HttpStatus;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class HandoverService {

    private final HandoverRepository handoverRepository;
    private final AdmissionRepository admissionRepository;
    private final StaffRepository staffRepository;

    public HandoverService(
            HandoverRepository handoverRepository,
            AdmissionRepository admissionRepository,
            StaffRepository staffRepository
    ) {
        this.handoverRepository = handoverRepository;
        this.admissionRepository = admissionRepository;
        this.staffRepository = staffRepository;
    }

    // CREATE HANDOVER
    @Transactional
    public HandoverResponse createHandover(
            CreateHandoverRequest request,
            String loggedInEmail
    ) {

        Staff outgoingStaff = getStaffByEmail(loggedInEmail);

        if (!outgoingStaff.isActive()) {
            throw new AccessDeniedException("Staff account is inactive");
        }

        Admission admission = admissionRepository
                .findById(request.admissionId())
                .orElseThrow(() ->
                        new EntityNotFoundException("Admission not found")
                );

        if (!"ACTIVE".equalsIgnoreCase(admission.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Cannot create handover for an inactive admission"
            );
        }

        Staff incomingStaff = null;

        if (request.incomingStaffId() != null) {

            incomingStaff = staffRepository
                    .findById(request.incomingStaffId())
                    .orElseThrow(() ->
                            new EntityNotFoundException("Incoming staff not found")
                    );

            if (!incomingStaff.isActive()) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Incoming staff account is inactive"
                );
            }

            if (incomingStaff.getId().equals(outgoingStaff.getId())) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Outgoing and incoming staff must be different"
                );
            }
        }

        String shiftType = request.shiftType()
                .trim()
                .toUpperCase();

        if (!List.of("DAY", "NIGHT", "EVENING").contains(shiftType)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Shift type must be DAY, EVENING or NIGHT"
            );
        }

        Handover handover = new Handover();

        handover.setAdmission(admission);
        handover.setOutgoingStaff(outgoingStaff);
        handover.setIncomingStaff(incomingStaff);
        handover.setShiftType(shiftType);
        handover.setTranscript(request.transcript().trim());
        handover.setStatus("DRAFT");

        Handover savedHandover = handoverRepository.save(handover);

        return toResponse(savedHandover);
    }

    // SUBMIT HANDOVER
    @Transactional
    public HandoverResponse submitHandover(
            UUID handoverId,
            String loggedInEmail
    ) {

        Handover handover = getHandover(handoverId);
        Staff currentStaff = getStaffByEmail(loggedInEmail);

        if (!currentStaff.isActive()) {
            throw new AccessDeniedException("Staff account is inactive");
        }

        if (!handover.getOutgoingStaff().getId()
                .equals(currentStaff.getId())) {

            throw new AccessDeniedException(
                    "Only outgoing staff can submit this handover"
            );
        }

        if (!"DRAFT".equals(handover.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Only draft handovers can be submitted"
            );
        }

        handover.setStatus("SUBMITTED");
        handover.setSubmittedAt(LocalDateTime.now());

        return toResponse(handoverRepository.save(handover));
    }

    // ACKNOWLEDGE HANDOVER
    @Transactional
    public HandoverResponse acknowledgeHandover(
            UUID handoverId,
            String loggedInEmail
    ) {

        Handover handover = getHandover(handoverId);
        Staff currentStaff = getStaffByEmail(loggedInEmail);

        if (!currentStaff.isActive()) {
            throw new AccessDeniedException("Staff account is inactive");
        }

        if (handover.getIncomingStaff() == null ||
                !handover.getIncomingStaff().getId()
                        .equals(currentStaff.getId())) {

            throw new AccessDeniedException(
                    "Only assigned incoming staff can acknowledge this handover"
            );
        }

        if (!"SUBMITTED".equals(handover.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Only submitted handovers can be acknowledged"
            );
        }

        handover.setStatus("ACKNOWLEDGED");
        handover.setAcknowledgedAt(LocalDateTime.now());

        return toResponse(handoverRepository.save(handover));
    }

    // GET HANDOVER BY ID
    @Transactional(readOnly = true)
    public HandoverResponse getHandoverById(
            UUID handoverId,
            String loggedInEmail
    ) {

        Handover handover = getHandover(handoverId);
        Staff currentStaff = getStaffByEmail(loggedInEmail);

        checkAccess(handover, currentStaff);

        return toResponse(handover);
    }

    // GET HANDOVERS BY ADMISSION
    @Transactional(readOnly = true)
    public List<HandoverResponse> getHandoversByAdmission(
            UUID admissionId,
            String loggedInEmail
    ) {

        Staff currentStaff = getStaffByEmail(loggedInEmail);

        if (!currentStaff.isActive()) {
            throw new AccessDeniedException("Staff account is inactive");
        }

        if (!admissionRepository.existsById(admissionId)) {
            throw new EntityNotFoundException("Admission not found");
        }

        return handoverRepository.findByAdmission_Id(admissionId)
                .stream()
                .filter(handover -> hasAccess(handover, currentStaff))
                .map(this::toResponse)
                .toList();
    }

    // FIND HANDOVER
    private Handover getHandover(UUID handoverId) {

        return handoverRepository.findById(handoverId)
                .orElseThrow(() ->
                        new EntityNotFoundException("Handover not found")
                );
    }

    // FIND STAFF
    private Staff getStaffByEmail(String email) {

        return staffRepository.findByEmail(email)
                .orElseThrow(() ->
                        new EntityNotFoundException("Staff account not found")
                );
    }

    // CHECK ADMIN ROLE
    private boolean isAdmin(Staff staff) {

        return "ADMIN".equalsIgnoreCase(staff.getRole());
    }

    // CHECK ACCESS
    private boolean hasAccess(Handover handover, Staff staff) {

        if (isAdmin(staff)) {
            return true;
        }

        Long staffId = staff.getId();

        boolean isOutgoing = handover.getOutgoingStaff()
                .getId()
                .equals(staffId);

        boolean isIncoming = handover.getIncomingStaff() != null
                && handover.getIncomingStaff()
                .getId()
                .equals(staffId);

        return isOutgoing || isIncoming;
    }

    private void checkAccess(Handover handover, Staff staff) {

        if (!staff.isActive() || !hasAccess(handover, staff)) {
            throw new AccessDeniedException(
                    "You are not authorized to access this handover"
            );
        }
    }

    // ENTITY TO RESPONSE DTO
    private HandoverResponse toResponse(Handover handover) {

        Admission admission = handover.getAdmission();

        Staff outgoing = handover.getOutgoingStaff();
        Staff incoming = handover.getIncomingStaff();

        return new HandoverResponse(
                handover.getId(),

                admission.getId(),
                admission.getAdmissionReference(),

                outgoing.getId(),
                outgoing.getFullName(),

                incoming != null ? incoming.getId() : null,
                incoming != null ? incoming.getFullName() : null,

                handover.getShiftType(),
                handover.getTranscript(),
                handover.getStatus(),

                handover.getCreatedAt(),
                handover.getSubmittedAt(),
                handover.getAcknowledgedAt()
        );
    }
}
