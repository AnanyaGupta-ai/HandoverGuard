
import { useState } from 'react'
import './AuditLogs.css'
import ApiState from './components/ApiState'

type AuditCategory =
  | 'Patient'
  | 'Handover'
  | 'Task'
  | 'Authentication'
  | 'Emergency Access'

type AuditEntry = {
  id: number
  action: string
  category: AuditCategory
  staff: string
  staffId: string
  patientId: string
  resource: string
  previousStatus: string
  newStatus: string
  date: string
  time: string
  metadata: string
}

const auditEntries: AuditEntry[] = [
  {
    id: 1,
    action: 'Staff login successful',
    category: 'Authentication',
    staff: 'Staff Member 1',
    staffId: 'ST-001',
    patientId: '—',
    resource: 'Authentication',
    previousStatus: 'Logged Out',
    newStatus: 'Logged In',
    date: '2026-12-18',
    time: '08:55 AM',
    metadata: 'Successful demo login',
  },
  {
    id: 2,
    action: 'Patient QR code scanned',
    category: 'Patient',
    staff: 'Staff Member 1',
    staffId: 'ST-001',
    patientId: 'HG-1024',
    resource: 'Patient QR Scanner',
    previousStatus: 'Not Accessed',
    newStatus: 'Scan Successful',
    date: '2026-12-18',
    time: '09:15 AM',
    metadata: 'Patient identification completed',
  },
  {
    id: 3,
    action: 'Patient record accessed',
    category: 'Patient',
    staff: 'Staff Member 1',
    staffId: 'ST-001',
    patientId: 'HG-1024',
    resource: 'Patient Profile',
    previousStatus: 'Not Viewed',
    newStatus: 'Viewed',
    date: '2026-12-18',
    time: '09:17 AM',
    metadata: 'Patient profile opened',
  },
  {
    id: 4,
    action: 'Handover recording started',
    category: 'Handover',
    staff: 'Staff Member 1',
    staffId: 'ST-001',
    patientId: 'HG-1024',
    resource: 'Handover Recording',
    previousStatus: 'Idle',
    newStatus: 'Recording',
    date: '2026-12-18',
    time: '09:20 AM',
    metadata: 'Demo recording session started',
  },
  {
    id: 5,
    action: 'Handover recording stopped',
    category: 'Handover',
    staff: 'Staff Member 1',
    staffId: 'ST-001',
    patientId: 'HG-1024',
    resource: 'Handover Recording',
    previousStatus: 'Recording',
    newStatus: 'Completed',
    date: '2026-12-18',
    time: '09:30 AM',
    metadata: 'Demo recording session stopped',
  },
  {
    id: 6,
    action: 'Transcript marked as reviewed',
    category: 'Handover',
    staff: 'Staff Member 2',
    staffId: 'ST-002',
    patientId: 'HG-1025',
    resource: 'Transcript Viewer',
    previousStatus: 'Pending Review',
    newStatus: 'Reviewed',
    date: '2026-12-18',
    time: '09:45 AM',
    metadata: 'Transcript review completed',
  },
  {
    id: 7,
    action: 'Instruction approved',
    category: 'Task',
    staff: 'Staff Member 2',
    staffId: 'ST-002',
    patientId: 'HG-1025',
    resource: 'Instruction Review',
    previousStatus: 'Pending',
    newStatus: 'Approved',
    date: '2026-12-18',
    time: '10:05 AM',
    metadata: 'Demo instruction approved',
  },
  {
    id: 8,
    action: 'Task status changed',
    category: 'Task',
    staff: 'Staff Member 3',
    staffId: 'ST-003',
    patientId: 'HG-1026',
    resource: 'Task Dashboard',
    previousStatus: 'Assigned',
    newStatus: 'In Progress',
    date: '2026-12-18',
    time: '10:20 AM',
    metadata: 'Task progress updated',
  },
  {
    id: 9,
    action: 'Incomplete task carried forward',
    category: 'Task',
    staff: 'Staff Member 3',
    staffId: 'ST-003',
    patientId: 'HG-1026',
    resource: 'Task Dashboard',
    previousStatus: 'In Progress',
    newStatus: 'Carried Forward',
    date: '2026-12-18',
    time: '10:35 AM',
    metadata: 'Task moved to next shift',
  },
  {
    id: 10,
    action: 'Emergency access granted',
    category: 'Emergency Access',
    staff: 'Staff Member 1',
    staffId: 'ST-001',
    patientId: 'HG-1024',
    resource: 'Patient Profile',
    previousStatus: 'Restricted',
    newStatus: 'Emergency Access',
    date: '2026-12-18',
    time: '10:40 AM',
    metadata: 'Synthetic emergency access demonstration',
  },
]

const categories: AuditCategory[] = [
  'Patient',
  'Handover',
  'Task',
  'Authentication',
  'Emergency Access',
]

function AuditLogs() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const filteredEntries = auditEntries.filter((entry) => {
    const searchableText = [
      entry.action,
      entry.staff,
      entry.staffId,
      entry.patientId,
      entry.resource,
      entry.previousStatus,
      entry.newStatus,
      entry.metadata,
    ]
      .join(' ')
      .toLowerCase()

    const matchesSearch = searchableText.includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || entry.category === category

    return matchesSearch && matchesCategory
  })

  const countByCategory = (selectedCategory: AuditCategory) =>
    auditEntries.filter(
      (entry) => entry.category === selectedCategory
    ).length

  return (
    <div className="audit-page">
      <div className="audit-header">
        <div>
          <h2>Audit Logs</h2>
          <p>Monitor recorded activities across the application.</p>
        </div>

        <span className="audit-demo-badge">Demo Mode</span>
      </div>

      {/* Summary Cards */}
      <div className="audit-summary">
        <div className="audit-summary-card">
          <span>Total Activities</span>
          <h3>{auditEntries.length}</h3>
        </div>

        <div className="audit-summary-card">
          <span>Patient Activities</span>
          <h3>{countByCategory('Patient')}</h3>
        </div>

        <div className="audit-summary-card">
          <span>Handover Activities</span>
          <h3>{countByCategory('Handover')}</h3>
        </div>

        <div className="audit-summary-card">
          <span>Task Activities</span>
          <h3>{countByCategory('Task')}</h3>
        </div>
      </div>

      {/* Activity History */}
      <div className="audit-content">
        <div className="audit-toolbar">
          <div>
            <h3>Activity History</h3>
            <p>
              Review who performed each recorded action and what changed.
            </p>
          </div>

          <div className="audit-filters">
            <input
              type="text"
              placeholder="Search action, staff, patient..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="All">All Categories</option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="audit-result-count">
          Showing {filteredEntries.length} of {auditEntries.length} activities
        </div>

        <ApiState
          isEmpty={filteredEntries.length === 0}
          emptyMessage="No matching activities found. Try changing your search or category filter."
        >
          {/* Desktop Table */}
          <div className="audit-table-wrapper">
            <table className="audit-table">
              <thead>
                <tr>
                  <th>Activity</th>
                  <th>Category</th>
                  <th>Staff / ID</th>
                  <th>Patient ID</th>
                  <th>Resource</th>
                  <th>Status Change</th>
                  <th>Date & Time</th>
                </tr>
              </thead>

              <tbody>
                {filteredEntries.map((entry) => (
                  <tr key={entry.id}>
                    <td className="audit-action">
                      <strong>{entry.action}</strong>
                      <small>{entry.metadata}</small>
                    </td>

                    <td>
                      <span
                        className={`audit-category ${entry.category
                          .toLowerCase()
                          .replace(/ /g, '-')}`}
                      >
                        {entry.category}
                      </span>
                    </td>

                    <td>
                      <strong>{entry.staff}</strong>
                      <small>{entry.staffId}</small>
                    </td>

                    <td>{entry.patientId}</td>

                    <td>{entry.resource}</td>

                    <td>
                      <div className="audit-status-change">
                        <span>{entry.previousStatus}</span>
                        <span className="audit-status-arrow">→</span>
                        <strong>{entry.newStatus}</strong>
                      </div>
                    </td>

                    <td>
                      <span>{entry.date}</span>
                      <small>{entry.time}</small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="audit-mobile-list">
            {filteredEntries.map((entry) => (
              <div className="audit-mobile-card" key={entry.id}>
                <div className="audit-mobile-top">
                  <strong>{entry.action}</strong>

                  <span
                    className={`audit-category ${entry.category
                      .toLowerCase()
                      .replace(/ /g, '-')}`}
                  >
                    {entry.category}
                  </span>
                </div>

                <p><strong>Staff:</strong> {entry.staff}</p>
                <p><strong>Staff ID:</strong> {entry.staffId}</p>
                <p><strong>Patient ID:</strong> {entry.patientId}</p>
                <p><strong>Resource:</strong> {entry.resource}</p>

                <div className="audit-mobile-status">
                  <strong>Status Change</strong>
                  <span>
                    {entry.previousStatus} → {entry.newStatus}
                  </span>
                </div>

                <p><strong>Date:</strong> {entry.date}</p>
                <p><strong>Time:</strong> {entry.time}</p>
                <p><strong>Details:</strong> {entry.metadata}</p>
              </div>
            ))}
          </div>
        </ApiState>
      </div>

      {/* Additional Audit Information */}
      <div className="audit-notice">
        <strong>Demo Mode:</strong> These are synthetic audit entries
        created for frontend demonstration. They do not represent actual
        patient access, recording, or emergency events. Production audit
        records must be generated by the backend and protected against
        unauthorised modification.
      </div>
    </div>
  )
}

export default AuditLogs
