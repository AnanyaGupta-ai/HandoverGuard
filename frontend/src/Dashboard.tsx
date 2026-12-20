
import { useState } from 'react'
import './Dashboard.css'
import PatientQRScanner from './PatientQRScanner'
import HandoverRecorder from './HandoverRecorder'
import TaskDashboard from './TaskDashboard'
import AuditLogs from './AuditLogs'
import ApiState from './components/ApiState'

type DashboardProps = {
  onLogout: () => void
}

const handovers = [
  {
    id: 'HG-1024',
    patient: 'Patient A',
    ward: 'Ward 02',
    time: '09:30 AM',
    staff: 'Nurse Emily',
    status: 'Pending',
  },
  {
    id: 'HG-1025',
    patient: 'Patient B',
    ward: 'Ward 04',
    time: '10:15 AM',
    staff: 'Dr. James',
    status: 'In Progress',
  },
  {
    id: 'HG-1026',
    patient: 'Patient C',
    ward: 'Ward 01',
    time: '11:00 AM',
    staff: 'Nurse Olivia',
    status: 'Completed',
  },
]

const tasks = [
  {
    title: 'Review pending patient instructions',
    patient: 'Patient A · HG-1024',
    priority: 'High',
    status: 'Awaiting acknowledgement',
  },
  {
    title: 'Confirm handover details',
    patient: 'Patient B · HG-1025',
    priority: 'Medium',
    status: 'In progress',
  },
  {
    title: 'Verify shift handover record',
    patient: 'Patient C · HG-1026',
    priority: 'Low',
    status: 'Pending review',
  },
]

function Dashboard({ onLogout }: DashboardProps) {
  const [activePage, setActivePage] = useState('Dashboard')
  const [menuOpen, setMenuOpen] = useState(false)

  const navigation = [
    { name: 'Dashboard', icon: '▦' },
    { name: 'Patients', icon: '♙' },
    { name: 'Handovers', icon: '⇄' },
    { name: 'Tasks', icon: '☷' },
    { name: 'Audit Logs', icon: '◷' },
  ]

  const handleNavigation = (page: string) => {
    setActivePage(page)
    setMenuOpen(false)
  }

  return (
    <div className="dashboard-layout">

      {menuOpen && (
        <button
          className="sidebar-overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="dashboard-brand">
          <div className="brand-icon">H</div>
          <span>HandoverGuard</span>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          {navigation.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? 'nav-active' : ''
              }`}
              onClick={() => handleNavigation(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <span className="help-icon">?</span>
            <div>
              <strong>Need help?</strong>
              <p>Contact your administrator</p>
            </div>
          </div>

          <div className="profile">
            <div className="profile-avatar">NS</div>

            <div className="profile-details">
              <strong>Nurse Staff</strong>
              <span>Healthcare Staff</span>
            </div>

            <button
              className="logout-button"
              onClick={onLogout}
              title="Sign out"
              aria-label="Sign out"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-left">
            <button
              className="menu-toggle"
              aria-label="Open navigation"
              onClick={() => setMenuOpen(true)}
            >
              ☰
            </button>

            <div>
              <span className="header-date">HEALTHCARE WORKSPACE</span>
              <h1>{activePage}</h1>
            </div>
          </div>

          <div className="header-right">
            <div className="shift-indicator">
              <span className="online-dot" />
              Day Shift
            </div>

            <button
              className="notification-button"
              aria-label="Notifications"
            >
              ♧
              <span className="notification-dot" />
            </button>

            <div className="header-avatar">NS</div>
          </div>
        </header>

        <div className="dashboard-content">

          {activePage === 'Patients' ? (
            <PatientQRScanner />
          ) : activePage === 'Handovers' ? (
            <HandoverRecorder />
          ) : activePage === 'Tasks' ? (
            <TaskDashboard />
          ) : activePage === 'Audit Logs' ? (
            <AuditLogs />
          ) : (
            <>
              <section className="welcome-banner">
                <div>
                  <span className="welcome-small">
                    THURSDAY · STAFF WORKSPACE
                  </span>

                  <h2>Good morning, Nurse Staff! 👋</h2>

                  <p>
                    Here's an overview of your handovers and tasks for this shift.
                  </p>
                </div>

                <div className="banner-decoration">✚</div>
              </section>

              <section className="overview-section">
                <div className="section-heading">
                  <div>
                    <h2>Overview</h2>
                    <p>Your shift activity at a glance</p>
                  </div>

                  <span className="demo-label">DEMO DATA</span>
                </div>

                <div className="stats-grid">
                  <article className="stat-card">
                    <div className="stat-top">
                      <span>Active Handovers</span>
                      <span className="stat-icon teal">⇄</span>
                    </div>
                    <strong>12</strong>
                    <p>Across all assigned wards</p>
                  </article>

                  <article className="stat-card">
                    <div className="stat-top">
                      <span>Pending Tasks</span>
                      <span className="stat-icon orange">☷</span>
                    </div>
                    <strong>08</strong>
                    <p>Tasks requiring attention</p>
                  </article>

                  <article className="stat-card">
                    <div className="stat-top">
                      <span>Awaiting Acknowledgement</span>
                      <span className="stat-icon purple">◷</span>
                    </div>
                    <strong>05</strong>
                    <p>Handover confirmations</p>
                  </article>

                  <article className="stat-card">
                    <div className="stat-top">
                      <span>Completed Today</span>
                      <span className="stat-icon green">✓</span>
                    </div>
                    <strong>24</strong>
                    <p>Successfully completed tasks</p>
                  </article>
                </div>
              </section>

              <section className="dashboard-grid">
                <article className="content-card handover-card">
                  <div className="card-heading">
                    <div>
                      <h2>Recent Handovers</h2>
                      <p>Latest patient handover activity</p>
                    </div>

                    <button
                      className="text-action"
                      onClick={() => handleNavigation('Handovers')}
                    >
                      View all →
                    </button>
                  </div>

                  <ApiState
                    isEmpty={handovers.length === 0}
                    emptyMessage="No recent handovers available."
                  >
                    <div className="table-wrapper">
                      <table className="handover-table">
                        <thead>
                          <tr>
                            <th>Patient ID</th>
                            <th>Patient</th>
                            <th>Assigned Staff</th>
                            <th>Status</th>
                          </tr>
                        </thead>

                        <tbody>
                          {handovers.map((item) => (
                            <tr key={item.id}>
                              <td>
                                <strong>{item.id}</strong>
                                <span className="table-subtext">
                                  {item.ward}
                                </span>
                              </td>

                              <td>{item.patient}</td>

                              <td>
                                {item.staff}
                                <span className="table-subtext">
                                  {item.time}
                                </span>
                              </td>

                              <td>
                                <span
                                  className={`status-badge ${item.status
                                    .toLowerCase()
                                    .replace(' ', '-')}`}
                                >
                                  {item.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </ApiState>
                </article>

                <article className="content-card task-card">
                  <div className="card-heading">
                    <div>
                      <h2>Pending Tasks</h2>
                      <p>Instructions needing attention</p>
                    </div>

                    <button
                      className="text-action"
                      onClick={() => handleNavigation('Tasks')}
                    >
                      View all →
                    </button>
                  </div>

                  <ApiState
                    isEmpty={tasks.length === 0}
                    emptyMessage="No pending tasks available."
                  >
                    <div className="task-list">
                      {tasks.map((task, index) => (
                        <div className="task-item" key={index}>
                          <div className="task-indicator" />

                          <div className="task-info">
                            <h3>{task.title}</h3>
                            <p>{task.patient}</p>
                            <span className="task-status">
                              {task.status}
                            </span>
                          </div>

                          <span
                            className={`priority ${task.priority.toLowerCase()}`}
                          >
                            {task.priority}
                          </span>
                        </div>
                      ))}
                    </div>
                  </ApiState>
                </article>
              </section>

              <section className="quick-actions">
                <div className="section-heading">
                  <div>
                    <h2>Quick Actions</h2>
                    <p>Frequently used workspace actions</p>
                  </div>
                </div>

                <div className="action-grid">
                  <button
                    className="action-card"
                    onClick={() => handleNavigation('Patients')}
                  >
                    <span className="action-icon">▣</span>

                    <span>
                      <strong>Scan Patient QR</strong>
                      <small>Identify a patient securely</small>
                    </span>

                    <span className="action-arrow">→</span>
                  </button>

                  <button
                    className="action-card"
                    onClick={() => handleNavigation('Handovers')}
                  >
                    <span className="action-icon">🎙</span>

                    <span>
                      <strong>Start Handover</strong>
                      <small>Record a new shift handover</small>
                    </span>

                    <span className="action-arrow">→</span>
                  </button>
                </div>
              </section>

              <footer className="dashboard-footer">
                HandoverGuard · Secure healthcare communication
                <span>Demo environment · Synthetic data only</span>
              </footer>
            </>
          )}

        </div>
      </main>
    </div>
  )
}

export default Dashboard
