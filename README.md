# HandoverGuard

**AI-Powered Clinical Handover and Instruction Accountability Platform**

HandoverGuard aims to improve clinical handover workflows by organising patient-related information, shift updates and pending instructions into a structured and accountable system.

## Overview

HandoverGuard is designed to help healthcare staff manage shift-to-shift handovers more effectively. It focuses on structured information sharing, role-based access and tracking of pending instructions.

The project uses a Java Spring Boot backend, PostgreSQL database and a React-based frontend, with AWS services selected for future AI and cloud capabilities.

## Key Features

- Secure authentication using JWT.
- Role-based access control.
- Structured clinical handover management.
- Patient-related information organisation.
- Tracking of pending instructions and tasks.
- Backend REST APIs.
- Planned AI-assisted handover summarisation and information extraction.
- Planned voice-based handover support.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Java 21, Spring Boot |
| Database | PostgreSQL |
| Authentication | Spring Security, JWT |
| Build Tool | Maven |
| Version Control | Git, GitHub |
| Backend Hosting | Render |
| AI Integration (Planned) | Amazon Bedrock |
| Speech-to-Text (Planned) | Amazon Transcribe |
| Cloud Storage (Planned) | Amazon S3 |
| AWS Integration | AWS SDK for Java 2.x |

## AWS Architecture

AWS services have been selected to support the planned AI-powered capabilities.

### Amazon Bedrock
- Intended for processing unstructured handover notes.
- Helps extract relevant information from text.
- Planned to generate structured outputs and summaries.

### Amazon Transcribe
- Intended to convert staff voice recordings into text.
- Can support voice-based handover workflows.

### Amazon S3
- Intended for storing uploaded audio recordings and documents.
- Keeps file storage separate from relational application data.

### AWS SDK for Java 2.x
The backend Maven configuration includes the following AWS dependencies:

- `software.amazon.awssdk:bedrockruntime`
- `software.amazon.awssdk:transcribe`
- `software.amazon.awssdk:s3`

**Note:** AWS SDK dependencies are included in the project. Full service integration and end-to-end AWS workflows are still pending implementation and testing.

## System Architecture

```text
             React Frontend
                   |
                   v
          Spring Boot Backend
                   |
          +--------+--------+
          |                 |
          v                 v
      PostgreSQL       AWS Services
                       (Planned)
                          |
              +-----------+-----------+
              |           |           |
              v           v           v
           Bedrock    Transcribe      S3
```

## Project Structure

```text
HandoverGuard/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   ├── pom.xml
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

## Local Setup

### Prerequisites

- Java 21
- Maven
- Node.js
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/AnanyaGupta-ai/HandoverGuard.git
cd HandoverGuard
```

### 2. Backend Setup

```bash
cd backend
```

Configure the database and required environment variables in your local environment.

Example:

```properties
SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/handoverguard
SPRING_DATASOURCE_USERNAME=postgres
DB_PASSWORD=your_database_password
JWT_SECRET=your_base64_encoded_secret
```

Run the backend:

```bash
./mvnw spring-boot:run
```

On Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## Deployment

- Backend: Render
- Database: Render PostgreSQL
- Frontend: Deployment configuration to be completed.

## Security Considerations

- JWT-based authentication.
- Role-based access restrictions.
- Environment variables for sensitive configuration.
- No hardcoded database credentials or AWS secrets.
- AI-generated information should be reviewed by authorised healthcare staff.
- Patient information must be protected through appropriate access controls and encryption.

## Future Enhancements

- Complete Amazon Bedrock integration.
- Voice-based handover using Amazon Transcribe.
- Secure document and audio storage using Amazon S3.
- AI-assisted handover summaries.
- Automated pending-task identification.
- Improved audit trails and notification workflows.
- Comprehensive integration and security testing.

## Project Status

**Backend:** Deployed on Render.

**Database:** PostgreSQL configured.

**Frontend:** Development and deployment in progress.

**AWS:** SDK dependencies included; service integrations pending.

---

Developed as a project focused on improving the reliability, structure and accountability of clinical handovers.
