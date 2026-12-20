
package com.handoverguard.handover.entity;

import com.handoverguard.admission.entity.Admission;
import com.handoverguard.staff.entity.Staff;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "handovers")
@Getter
@Setter
public class Handover {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "admission_id", nullable = false)
    private Admission admission;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "outgoing_staff_id", nullable = false)
    private Staff outgoingStaff;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "incoming_staff_id")
    private Staff incomingStaff;

    @Column(nullable = false)
    private String shiftType;

    @Column(columnDefinition = "TEXT")
    private String transcript;

    @Column(nullable = false)
    private String status = "DRAFT";

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "audio_file_name")
    private String audioFileName;

    private LocalDateTime submittedAt;

    private LocalDateTime acknowledgedAt;
}
