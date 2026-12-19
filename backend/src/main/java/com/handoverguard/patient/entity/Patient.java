package com.handoverguard.patient.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "patients")
@Getter
@Setter
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true)
    private String patientReference;

    @Column(nullable = false)
    private String fullName;

    private Integer age;

    private String gender;

    private String bloodGroup;

    private String allergies;

    private String medicalConditions;

    private LocalDateTime createdAt = LocalDateTime.now();
}