
import './PatientProfile.css'

export type Patient = {
  id: string
  name: string
  ward: string
  bed: string
  status: string
}

type PatientProfileProps = {
  patient: Patient
  onBack: () => void
}

function PatientProfile({ patient, onBack }: PatientProfileProps) {
  return (
    <div className="patient-profile-page">
      <div className="profile-page-heading">
        <div>
          <span className="profile-eyebrow">PATIENT MANAGEMENT</span>
          <h2>Patient Profile</h2>
          <p>Patient admission information and care overview.</p>
        </div>

        <button className="profile-back-button" onClick={onBack}>
          ← Back to Scanner
        </button>
      </div>

      <div className="profile-demo-notice">
        <span>ⓘ</span>
        Demo patient information only. Not a real medical record.
      </div>

      {/* PATIENT OVERVIEW */}
      <section className="patient-overview-card">
        <div className="patient-avatar">
          {patient.name.charAt(0).toUpperCase()}
        </div>

        <div className="patient-overview-details">
          <span className="profile-eyebrow">PATIENT OVERVIEW</span>
          <h2>{patient.name}</h2>
          <p>Patient ID: {patient.id}</p>
        </div>

        <span className="patient-status">
          <span /> {patient.status}
        </span>
      </section>

      {/* ADMISSION INFORMATION */}
      <section className="profile-section">
        <div className="profile-section-heading">
          <h3>Current Admission</h3>
          <span>Admission details</span>
        </div>

        <div className="profile-info-grid">
          <div className="profile-info-card">
            <span>Patient ID</span>
            <strong>{patient.id}</strong>
          </div>

          <div className="profile-info-card">
            <span>Ward</span>
            <strong>{patient.ward}</strong>
          </div>

          <div className="profile-info-card">
            <span>Bed</span>
            <strong>{patient.bed}</strong>
          </div>

          <div className="profile-info-card">
            <span>Admission Status</span>
            <strong className="profile-active-text">{patient.status}</strong>
          </div>
        </div>
      </section>

      {/* MEDICAL HISTORY */}
      <section className="profile-section">
        <div className="profile-section-heading">
          <h3>Medical History</h3>
          <span>Demo information</span>
        </div>

        <div className="profile-content-card">
          <div className="profile-record-row">
            <div className="profile-record-icon">✚</div>
            <div>
              <strong>Previous Medical History</strong>
              <p>No verified medical history available in this demo.</p>
            </div>
          </div>

          <div className="profile-record-row">
            <div className="profile-record-icon">⚕</div>
            <div>
              <strong>Allergies</strong>
              <p>Not available in synthetic demo records.</p>
            </div>
          </div>
        </div>
      </section>

      {/* REPORTS */}
      <section className="profile-section">
        <div className="profile-section-heading">
          <h3>Relevant Reports</h3>
          <span>Reports overview</span>
        </div>

        <div className="profile-content-card">
          <div className="profile-empty-state">
            <span>▤</span>
            <strong>No reports available</strong>
            <p>Reports will appear here when connected to the authorised backend.</p>
          </div>
        </div>
      </section>

      {/* HANDOVER HISTORY */}
      <section className="profile-section">
        <div className="profile-section-heading">
          <h3>Handover History</h3>
          <span>Recent activity</span>
        </div>

        <div className="profile-content-card">
          <div className="profile-empty-state">
            <span>↔</span>
            <strong>No handover records available</strong>
            <p>Patient handover history will be displayed here after backend integration.</p>
          </div>
        </div>
      </section>

      {/* TASKS */}
      <section className="profile-section">
        <div className="profile-section-heading">
          <h3>Patient Tasks</h3>
          <span>Task overview</span>
        </div>

        <div className="profile-task-grid">
          <div className="profile-task-card">
            <div className="profile-task-number">0</div>
            <strong>Pending Tasks</strong>
            <p>No pending demo tasks.</p>
          </div>

          <div className="profile-task-card">
            <div className="profile-task-number completed-number">0</div>
            <strong>Completed Tasks</strong>
            <p>No completed demo tasks.</p>
          </div>
        </div>
      </section>

      <div className="profile-footer-note">
        Real medical records, reports, tasks and handover history must be
        retrieved through authorised backend access controls.
      </div>
    </div>
  )
}

export default PatientProfile
