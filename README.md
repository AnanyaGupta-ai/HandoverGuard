# HandoverGuard

### AI-Assisted Clinical Handover and Instruction Accountability Platform

HandoverGuard is designed to make shift-to-shift clinical handovers more structured, traceable, and accountable. It combines a React frontend, a Java 21 / Spring Boot backend, and PostgreSQL. AWS services have been selected for planned AI, speech-to-text, and object-storage capabilities.

> **Implementation transparency:** The backend is deployed on Render and PostgreSQL is configured there. The Maven configuration includes AWS SDK for Java 2.x dependencies for Amazon Bedrock Runtime, Amazon Transcribe, and Amazon S3. Complete AWS integrations and end-to-end workflows are not yet verified as operational. Sections marked as proposed describe the target architecture, not necessarily deployed functionality.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Project Goals](#2-project-goals)
3. [Technology Stack](#3-technology-stack)
4. [System Architecture](#4-system-architecture)
5. [Frontend Architecture](#5-frontend-architecture)
6. [Backend Architecture](#6-backend-architecture)
7. [AWS Cloud Architecture](#7-aws-cloud-architecture)
8. [Database Design](#8-database-design)
9. [Authentication and Security](#9-authentication-and-security)
10. [Application Workflows](#10-application-workflows)
11. [Deployment Architecture](#11-deployment-architecture)
12. [Repository Structure](#12-repository-structure)
13. [Local Development Setup](#13-local-development-setup)
14. [Environment Configuration](#14-environment-configuration)
15. [Implementation Status](#15-implementation-status)
16. [Future Roadmap](#16-future-roadmap)

---

## 1. Project Overview

Clinical handover is the process of transferring relevant patient information, current status, and pending instructions between healthcare professionals or shifts.

Poorly structured handovers can result in missing information, unclear responsibilities, and delays in completing important instructions.

HandoverGuard aims to provide a centralised platform where authorised staff can manage handover information, track instructions, and maintain accountability.

The platform focuses on three major areas:

- **Structured Information Management:** Organising handover records and associated information.
- **Access Control and Accountability:** Restricting access according to staff roles and maintaining traceability.
- **AI-Assisted Processing:** Introducing AI capabilities to organise unstructured notes and support future voice-based handovers.

HandoverGuard is an information-management tool, not a replacement for clinical judgement or authorised clinical decision-making.

## 2. Project Goals

- Provide a structured system for creating and reviewing handover records.
- Associate handovers with patients and responsible staff.
- Track pending instructions and their completion status.
- Implement authentication and role-based access restrictions.
- Maintain a traceable record of important actions.
- Introduce AI assistance for organising unstructured handover notes, subject to human review.
- Support a future voice-based handover workflow.
- Build a maintainable backend architecture using Java and Spring Boot.

---

## 3. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React | User interface |
| Frontend Language | TypeScript | Type-safe frontend development |
| Frontend Tooling | Vite | Development server and build tooling |
| Backend | Java 21 | Application development |
| Backend Framework | Spring Boot | REST APIs and business logic |
| Security | Spring Security | Authentication and authorisation |
| Authentication | JWT | Stateless token-based authentication |
| Persistence | Spring Data JPA | Database interaction |
| ORM | Hibernate | Object-relational mapping |
| Database | PostgreSQL | Persistent relational storage |
| Build Tool | Maven | Dependency and build management |
| Containerisation | Docker | Backend packaging |
| Backend Hosting | Render | Application deployment |
| Database Hosting | Render PostgreSQL | Managed database |
| AI Integration (Planned) | Amazon Bedrock Runtime | Foundation-model invocation |
| Speech Processing (Planned) | Amazon Transcribe | Speech-to-text |
| Object Storage (Planned) | Amazon S3 | Audio and document storage |
| Cloud SDK | AWS SDK for Java 2.x | Java-to-AWS communication |

---

## 4. System Architecture

HandoverGuard follows a three-tier application architecture with a modular-monolith backend.

### Architecture Layers

1. **Presentation Layer:** React frontend responsible for user interaction.
2. **Application Layer:** Spring Boot backend responsible for APIs, authentication, business logic, and integrations.
3. **Data Layer:** PostgreSQL responsible for persistent application data.
4. **External Cloud Services:** AWS services accessed by the backend for planned AI, speech, and storage capabilities.

### System Architecture Diagram

![HandoverGuard System Architecture](docs/architecture/system-architecture.png)

### Architectural Approach

The backend is organised as a modular monolith with layered separation.

This approach keeps related business capabilities within a single deployable application while maintaining clear boundaries between authentication, staff, patient, handover, instruction, AI, and infrastructure modules.

A microservices architecture is not required at the current project stage. Introducing microservices prematurely would add deployment, networking, monitoring, and distributed-data complexity.

---

## 5. Frontend Architecture

**Technologies:** React, TypeScript, Vite.

The frontend acts as the presentation layer of HandoverGuard. It collects user input, displays application data, and communicates with backend APIs over HTTPS.

### Responsibilities

- User login and authenticated sessions.
- Role-aware navigation and dashboards.
- Patient and handover screens.
- Instruction and task-status display.
- Form handling and client-side validation.
- Displaying AI-generated suggestions for staff review when integrated.

### Frontend Design Principles

- Centralise API calls in a dedicated service/client layer.
- Use shared TypeScript interfaces for API request and response structures.
- Use route guards to improve user experience.
- Never treat frontend route guards as a replacement for backend security.
- Keep database credentials, JWT signing secrets, and AWS credentials out of frontend code.

The backend remains responsible for validating permissions for every protected operation.

---

## 6. Backend Architecture

**Technologies:** Java 21, Spring Boot, Spring Security, Spring Data JPA, Hibernate.

The backend follows a layered architecture inside a modular monolith.

### Backend Architecture Diagram

![HandoverGuard Backend Architecture](docs/architecture/backend-architecture.png)

### Layer Responsibilities

| Layer | Component | Responsibility |
|---|---|---|
| Controller | `@RestController` | HTTP request and response handling |
| DTO | Request/Response classes | API data transfer |
| Validation | Bean Validation | Input validation |
| Service | `@Service` | Business logic and workflow orchestration |
| Repository | `JpaRepository` | Database operations |
| Entity | `@Entity` | Relational table mapping |
| Configuration | `@Configuration` | Application configuration |
| Security | Security Filter Chain | JWT validation and authorisation |
| Exception Handling | `@RestControllerAdvice` | Centralised error handling |
| Integration Adapter | Dedicated service/client classes | External AWS communication |

### Request Lifecycle

1. The client sends an HTTPS request to a REST endpoint.
2. Spring Security processes the request and validates authentication.
3. The controller receives the request and validates its DTO.
4. The service layer executes business rules.
5. The service calls repositories for database operations and integration adapters for external services.
6. The result is mapped to a response DTO.
7. The API returns an appropriate HTTP status and JSON response.

Controllers should not contain database queries, AWS SDK calls, or complex business rules.

### Suggested Domain Modules

| Module | Responsibility |
|---|---|
| `auth` | Login, token handling, and authentication |
| `staff` | Staff profiles and role-related operations |
| `patient` | Patient record operations |
| `handover` | Handover creation, retrieval, and lifecycle |
| `instruction` | Pending instructions and status tracking |
| `ai` | AI orchestration, prompt construction, and output validation |
| `aws` | Bedrock, Transcribe, and S3 integrations |
| `audit` | Important activity records |
| `common` | Shared response and exception classes |
| `config` | Application and security configuration |

### Engineering Concepts

The architecture uses or is intended to use the following engineering concepts:

- Object-Oriented Programming and SOLID principles.
- Dependency Injection and Inversion of Control.
- Constructor-based dependency injection.
- Data Transfer Object (DTO) pattern.
- Repository pattern.
- Transaction management using `@Transactional`.
- Bean Validation.
- Centralised exception handling.
- Adapter pattern for external service integrations.
- Unit and integration testing using JUnit and Mockito.

These are design practices; individual patterns should only be described as implemented once their corresponding code exists.

---

## 7. AWS Cloud Architecture

AWS is intended to provide external cloud capabilities while Spring Boot remains the application orchestrator.

The frontend should never directly call AWS services using privileged credentials.

### AWS Architecture Diagram

![HandoverGuard AWS Architecture](docs/architecture/aws-architecture.png)

### 7.1 Amazon Bedrock Runtime — AI Processing

**Purpose:** Invoke a selected foundation model to assist with organising unstructured handover notes.

#### Proposed Workflow

1. The backend receives handover text.
2. The AI service prepares a constrained prompt.
3. The Bedrock Runtime client invokes the selected model.
4. The backend parses the model response.
5. The backend validates the output against an expected schema.
6. The result is presented as a suggestion for authorised staff review.
7. Only an explicitly approved result is persisted as an approved update.

AI-generated information may be incomplete or incorrect. It must not be treated as clinical truth.

### 7.2 Amazon Transcribe — Speech-to-Text

**Purpose:** Convert staff audio into text for a future voice-based handover workflow.

#### Proposed Workflow

1. An authorised user records or uploads audio.
2. The backend validates the upload and creates a storage reference.
3. The audio object is made available in Amazon S3.
4. The backend submits a transcription job to Amazon Transcribe.
5. The application tracks job status and retrieves the transcription result.
6. The resulting text can enter the AI processing workflow after validation.

### 7.3 Amazon S3 — Object Storage

**Purpose:** Store audio recordings and supporting documents as objects.

Storage design principles:

- Store object keys and metadata in PostgreSQL rather than binary file contents.
- Restrict access using IAM permissions and short-lived pre-signed URLs where appropriate.
- Validate file size, file type, and access permissions.
- Define retention and deletion policies.
- Avoid putting patient-identifying information in object keys.

### 7.4 AWS SDK for Java 2.x

The backend Maven configuration includes dependencies for:

- `software.amazon.awssdk:bedrockruntime`
- `software.amazon.awssdk:transcribe`
- `software.amazon.awssdk:s3`

The AWS SDK provides Java clients for AWS APIs.

However, adding an SDK dependency does not establish that the corresponding service integration is functional. A complete integration also requires client configuration, credentials, IAM permissions, request/response handling, error handling, and tests.

### AWS Security Principles

- Use IAM roles or an appropriate secure credential provider.
- Follow the principle of least privilege.
- Never hardcode AWS access keys.
- Keep secrets out of Git and frontend bundles.
- Encrypt sensitive objects and network connections.
- Restrict access to patient-related content.
- Avoid logging sensitive patient information.

---

## 8. Database Design

**Technologies:** PostgreSQL, Spring Data JPA, Hibernate.

PostgreSQL is used as the relational data store. Spring Data JPA and Hibernate provide persistence mapping.

### Database Architecture Diagram

![HandoverGuard Database Architecture](docs/architecture/database-architecture.png)

The following is a proposed logical data model. The final database schema must match the actual entity classes, foreign keys, constraints, and business rules implemented in the codebase.

### Proposed Domain Entities

| Entity | Responsibility |
|---|---|
| `Staff` | Staff identity, account reference, and role |
| `Patient` | Patient reference and permitted patient details |
| `Handover` | Handover note, creator, patient, and lifecycle status |
| `Instruction` | Action or instruction associated with a handover |
| `Attachment` | File metadata and S3 object key |
| `AuditLog` | Actor, action, target, and timestamp |

### Persistence Principles

- Use foreign keys to enforce relational integrity.
- Add indexes for frequently queried identifiers and status fields.
- Use transactions for multi-entity updates.
- Avoid returning JPA entities directly from API endpoints.
- Store file metadata in PostgreSQL and file binaries in object storage.
- Define data retention and deletion rules appropriate to the sensitivity of records.

---

## 9. Authentication and Security

The backend uses Spring Security and JWT-related dependencies.

### Authentication Architecture Diagram

![HandoverGuard Authentication Flow](docs/architecture/authentication-flow.png)

### Authentication Workflow

1. The user submits credentials to the authentication endpoint.
2. The backend retrieves the account record.
3. A password encoder verifies the submitted password against the stored password hash.
4. On successful verification, the backend issues a signed JWT with appropriate identity and expiry claims.
5. The client sends the token with subsequent protected requests.
6. The Spring Security filter chain validates the token before allowing access.

### Role-Based Access Control

The system is intended to support role-based access restrictions.

Example roles may include:

- Administrator
- Doctor
- Nurse

Permissions should be scoped to the responsibilities and assigned records of each role.

The backend must enforce authorisation. Hiding frontend controls is not sufficient security.

### Security Controls

- Password hashing using a suitable password encoder.
- JWT signature and expiry validation.
- Server-side authorisation checks.
- Least-privilege access to patient information.
- HTTPS for network communication.
- Request validation and safe error responses.
- Audit records for sensitive actions.
- Secure handling of uploads and object access.
- No secrets or sensitive patient data in source control or logs.

This architecture does not by itself establish regulatory or clinical compliance. Such claims require a separate assessment.

---

## 10. Application Workflows

### 10.1 Staff Login

`React Login → Auth REST API → Auth Service → Staff Repository → PostgreSQL → JWT Response`

### 10.2 Handover Creation

`React Handover Form → JWT Validation → Handover Controller → Handover Service → Handover Repository → PostgreSQL`

### 10.3 Proposed AI-Assisted Handover

`Handover Text → AI Service → Bedrock Runtime → Response Parsing → Schema Validation → Staff Review → Approved Persistence`

### 10.4 Proposed Voice Handover

`Audio Upload → Backend → S3 → Transcribe Job → Transcribed Text → AI Service → Staff Review`

---

## 11. Deployment Architecture

The currently known deployment uses Render for the Spring Boot backend and PostgreSQL.

The backend is packaged using Docker.

### Deployment Overview

```text
                 User Browser
                      |
                      | HTTPS
                      v
                React Frontend
                      |
                      | HTTPS / REST / JSON
                      v
               Render Web Service
              (Spring Boot in Docker)
                      |
           +----------+-----------+
           |                      |
           v                      v
     Render PostgreSQL       AWS Services
                             (Planned)
```

### Deployment Components

| Component | Platform | Purpose |
|---|---|---|
| Backend | Render | Spring Boot application hosting |
| Database | Render PostgreSQL | Managed relational database |
| Container | Docker | Backend packaging |
| Frontend | Production hosting to be confirmed | React application |
| Cloud integrations | AWS (planned) | AI, transcription, and storage |

### Environment Configuration

The backend uses environment-based configuration for deployment-specific values such as:

- `SPRING_DATASOURCE_URL`
- `SPRING_DATASOURCE_USERNAME`
- `DB_PASSWORD`
- `JWT_SECRET`

Production secrets must be configured through the hosting provider's environment-variable or secret-management interface.

Never commit production credentials to the repository.

---

## 12. Repository Structure

The repository separates frontend and backend projects.

```text
HandoverGuard/
│
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── docs/
│   └── architecture/
│       ├── system-architecture.png
│       ├── backend-architecture.png
│       ├── aws-architecture.png
│       ├── database-architecture.png
│       └── authentication-flow.png
│
└── README.md
```

The documentation and diagram files should be merged into the existing repository structure without replacing existing source folders.

---

## 13. Local Development Setup

### Prerequisites

Install the following tools:

- Java 21
- Maven or the included Maven Wrapper
- Node.js and npm
- PostgreSQL
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/AnanyaGupta-ai/HandoverGuard.git

cd HandoverGuard
```

### Step 2: Run the Backend

```powershell
cd backend

.\mvnw.cmd clean verify

.\mvnw.cmd spring-boot:run
```

Configure a local PostgreSQL database and the required environment variables before starting the backend.

### Step 3: Run the Frontend

Open a separate terminal:

```bash
cd frontend

npm install

npm run dev
```

Configure the frontend API base URL according to the existing API client and environment-variable convention.

---

## 14. Environment Configuration

Example local environment configuration:

```properties
SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/handoverguard

SPRING_DATASOURCE_USERNAME=postgres

DB_PASSWORD=replace_with_local_password

JWT_SECRET=replace_with_secure_base64_secret
```

Use your own local credentials.

**Security warning:**

- Never commit real database passwords.
- Never commit JWT signing secrets.
- Never hardcode AWS access keys.
- Never expose production secrets in frontend code.
- Rotate any credentials that have been exposed.

---

## 15. Implementation Status

| Component | Current Status |
|---|---|
| Spring Boot Backend | Deployed on Render |
| PostgreSQL | Configured on Render |
| Docker Backend Packaging | Added to repository |
| React Frontend | Present in repository; production deployment to be confirmed |
| JWT / Security | Authentication and security work exists; production end-to-end verification required |
| AWS SDK Dependencies | Present in Maven configuration |
| Amazon Bedrock Workflow | Not verified end-to-end |
| Amazon Transcribe Workflow | Not verified end-to-end |
| Amazon S3 Workflow | Not verified end-to-end |
| Complete AI / Voice Workflow | Pending integration and testing |

---

## 16. Future Roadmap

### Backend and Security

- Complete and test authentication.
- Finalise role-based access control.
- Finalise patient, handover, and instruction domain models.
- Add integration and security tests.
- Improve audit logging and error handling.

### Cloud Integration

- Implement S3 upload and restricted object access.
- Implement Transcribe job submission and result handling.
- Implement Bedrock model invocation.
- Add structured AI output validation.
- Introduce a human approval workflow.

### Reliability and Deployment

- Deploy and verify the frontend.
- Add end-to-end testing across frontend, backend, database, and AWS.
- Define data retention and deletion controls.
- Improve monitoring and operational error handling.

---

## Project Repository

**GitHub:** https://github.com/AnanyaGupta-ai/HandoverGuard

---

*HandoverGuard — Building a more structured, traceable, and accountable handover workflow.*
