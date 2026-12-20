
import { useState } from 'react'
import './TaskDashboard.css'
import ApiState from './components/ApiState'

type TaskStatus =
  | 'Extracted'
  | 'Needs Clarification'
  | 'Confirmed'
  | 'Assigned'
  | 'Acknowledged'
  | 'In Progress'
  | 'Completed'
  | 'Rejected'
  | 'Cancelled'
  | 'Carried Forward'

type TaskPriority = 'High' | 'Medium' | 'Low'

type TaskHistoryEntry = {
  action: string
  timestamp: string
}

type Task = {
  id: number
  title: string
  patientId: string
  assignedTo: string
  priority: TaskPriority
  status: TaskStatus
  deadline: string
  carriedForward: boolean
  history: TaskHistoryEntry[]
}

const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Confirm patient transfer documentation',
    patientId: 'HG-1024',
    assignedTo: 'Staff Member 1',
    priority: 'High',
    status: 'Assigned',
    deadline: '2026-12-19',
    carriedForward: false,
    history: [
      { action: 'Task extracted from handover', timestamp: '2026-12-18 09:00' },
      { action: 'Task confirmed', timestamp: '2026-12-18 09:15' },
      { action: 'Assigned to Staff Member 1', timestamp: '2026-12-18 09:30' },
    ],
  },
  {
    id: 2,
    title: 'Verify handover checklist',
    patientId: 'HG-1025',
    assignedTo: 'Staff Member 2',
    priority: 'Medium',
    status: 'In Progress',
    deadline: '2026-12-20',
    carriedForward: false,
    history: [
      { action: 'Task extracted from handover', timestamp: '2026-12-18 08:00' },
      { action: 'Task confirmed', timestamp: '2026-12-18 08:20' },
      { action: 'Assigned to Staff Member 2', timestamp: '2026-12-18 08:30' },
      { action: 'Task acknowledged', timestamp: '2026-12-18 09:00' },
      { action: 'Work started', timestamp: '2026-12-18 09:30' },
    ],
  },
  {
    id: 3,
    title: 'Complete shift handover record',
    patientId: 'HG-1026',
    assignedTo: 'Staff Member 3',
    priority: 'Low',
    status: 'Completed',
    deadline: '2026-12-18',
    carriedForward: false,
    history: [
      { action: 'Task extracted from handover', timestamp: '2026-12-18 07:00' },
      { action: 'Task confirmed', timestamp: '2026-12-18 07:15' },
      { action: 'Assigned to Staff Member 3', timestamp: '2026-12-18 07:30' },
      { action: 'Task acknowledged', timestamp: '2026-12-18 07:45' },
      { action: 'Work started', timestamp: '2026-12-18 08:00' },
      { action: 'Task completed', timestamp: '2026-12-18 09:00' },
    ],
  },
  {
    id: 4,
    title: 'Clarify pending handover instruction',
    patientId: 'HG-1024',
    assignedTo: 'Unassigned',
    priority: 'High',
    status: 'Needs Clarification',
    deadline: '2026-12-19',
    carriedForward: false,
    history: [
      { action: 'Task extracted from handover', timestamp: '2026-12-18 10:00' },
      { action: 'Clarification requested', timestamp: '2026-12-18 10:15' },
    ],
  },
]

function getCurrentTimestamp() {
  return new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function formatDeadline(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function getDeadlineLabel(date: string, status: TaskStatus) {
  if (
    status === 'Completed' ||
    status === 'Rejected' ||
    status === 'Cancelled'
  ) {
    return 'Closed'
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const deadline = new Date(`${date}T00:00:00`)

  if (deadline < today) return 'Overdue'
  if (deadline.getTime() === today.getTime()) return 'Due Today'

  return 'Upcoming'
}

function TaskDashboard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [filter, setFilter] = useState('All')
  const [expandedHistory, setExpandedHistory] = useState<number | null>(null)

  const updateStatus = (id: number, status: TaskStatus) => {
    setTasks((previous) =>
      previous.map((task) => {
        if (task.id !== id || task.status === status) return task

        const historyEntry: TaskHistoryEntry = {
          action: `Status changed to ${status}`,
          timestamp: getCurrentTimestamp(),
        }

        return {
          ...task,
          status,
          carriedForward: status === 'Carried Forward',
          history: [...task.history, historyEntry],
        }
      }),
    )
  }

  const acknowledgeTask = (id: number) => {
    updateStatus(id, 'Acknowledged')
  }

  const startTask = (id: number) => {
    updateStatus(id, 'In Progress')
  }

  const completeTask = (id: number) => {
    updateStatus(id, 'Completed')
  }

  const carryForward = (id: number) => {
    updateStatus(id, 'Carried Forward')
  }

  const filteredTasks =
    filter === 'All'
      ? tasks
      : filter === 'Active'
        ? tasks.filter(
            (task) =>
              !['Completed', 'Rejected', 'Cancelled'].includes(task.status),
          )
        : tasks.filter((task) => task.status === filter)

  const pendingCount = tasks.filter(
    (task) =>
      task.status === 'Extracted' ||
      task.status === 'Needs Clarification' ||
      task.status === 'Confirmed' ||
      task.status === 'Assigned' ||
      task.status === 'Carried Forward',
  ).length

  const progressCount = tasks.filter(
    (task) =>
      task.status === 'Acknowledged' ||
      task.status === 'In Progress',
  ).length

  const completedCount = tasks.filter(
    (task) => task.status === 'Completed',
  ).length

  const activeCount = tasks.filter(
    (task) =>
      !['Completed', 'Rejected', 'Cancelled'].includes(task.status),
  ).length

  const renderTaskActions = (task: Task) => {
    switch (task.status) {
      case 'Extracted':
        return (
          <>
            <button
              className="task-action-button clarification-action"
              onClick={() => updateStatus(task.id, 'Needs Clarification')}
            >
              Request Clarification
            </button>
            <button
              className="task-action-button confirm-action"
              onClick={() => updateStatus(task.id, 'Confirmed')}
            >
              Confirm Task
            </button>
          </>
        )

      case 'Needs Clarification':
        return (
          <>
            <button
              className="task-action-button confirm-action"
              onClick={() => updateStatus(task.id, 'Confirmed')}
            >
              Confirm Task
            </button>
            <button
              className="task-action-button reject-action"
              onClick={() => updateStatus(task.id, 'Rejected')}
            >
              Reject
            </button>
          </>
        )

      case 'Confirmed':
        return (
          <button
            className="task-action-button confirm-action"
            onClick={() => updateStatus(task.id, 'Assigned')}
          >
            Assign Task
          </button>
        )

      case 'Assigned':
        return (
          <>
            <button
              className="task-action-button acknowledge-action"
              onClick={() => acknowledgeTask(task.id)}
            >
              Acknowledge
            </button>
            <button
              className="task-action-button carry-forward-btn"
              onClick={() => carryForward(task.id)}
            >
              Carry Forward
            </button>
          </>
        )

      case 'Acknowledged':
        return (
          <>
            <button
              className="task-action-button confirm-action"
              onClick={() => startTask(task.id)}
            >
              Start Task
            </button>
            <button
              className="task-action-button carry-forward-btn"
              onClick={() => carryForward(task.id)}
            >
              Carry Forward
            </button>
          </>
        )

      case 'In Progress':
        return (
          <>
            <button
              className="task-action-button complete-action"
              onClick={() => completeTask(task.id)}
            >
              Mark Completed
            </button>
            <button
              className="task-action-button carry-forward-btn"
              onClick={() => carryForward(task.id)}
            >
              Carry Forward
            </button>
          </>
        )

      case 'Carried Forward':
        return (
          <button
            className="task-action-button acknowledge-action"
            onClick={() => acknowledgeTask(task.id)}
          >
            Acknowledge
          </button>
        )

      case 'Completed':
      case 'Rejected':
      case 'Cancelled':
        return <span className="completed-label">{task.status}</span>

      default:
        return null
    }
  }

  return (
    <div className="task-dashboard">
      <div className="task-header">
        <div>
          <h2>Task Management</h2>
          <p>Track, acknowledge and manage handover-related tasks.</p>
        </div>

        <span className="task-demo-badge">Demo Mode</span>
      </div>

      <div className="task-stats">
        <div className="task-stat-card">
          <span>Total Tasks</span>
          <h3>{tasks.length}</h3>
        </div>

        <div className="task-stat-card pending-stat">
          <span>Pending</span>
          <h3>{pendingCount}</h3>
        </div>

        <div className="task-stat-card progress-stat">
          <span>Acknowledged / In Progress</span>
          <h3>{progressCount}</h3>
        </div>

        <div className="task-stat-card completed-stat">
          <span>Completed</span>
          <h3>{completedCount}</h3>
        </div>
      </div>

      <div className="task-list-section">
        <div className="task-list-header">
          <div>
            <h3>All Tasks</h3>
            <p>{activeCount} active tasks require attention.</p>
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            aria-label="Filter tasks"
          >
            <option value="All">All Tasks</option>
            <option value="Active">Active Tasks</option>
            <option value="Extracted">Extracted</option>
            <option value="Needs Clarification">Needs Clarification</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Assigned">Assigned</option>
            <option value="Acknowledged">Acknowledged</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Carried Forward">Carried Forward</option>
            <option value="Rejected">Rejected</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        <div className="task-cards">
          <ApiState
            isEmpty={filteredTasks.length === 0}
            emptyMessage="No tasks found for this status."
          >
            {filteredTasks.map((task) => {
              const deadlineLabel = getDeadlineLabel(
                task.deadline,
                task.status,
              )

              return (
                <div className="task-card" key={task.id}>
                  <div className="task-card-top">
                    <div>
                      <span className="task-id">TASK #{task.id}</span>
                      <h4>{task.title}</h4>
                    </div>

                    <span
                      className={`task-priority ${task.priority.toLowerCase()}`}
                    >
                      {task.priority} Priority
                    </span>
                  </div>

                  <div className="task-details">
                    <span>
                      Patient ID: <strong>{task.patientId}</strong>
                    </span>
                    <span>
                      Assigned to: <strong>{task.assignedTo}</strong>
                    </span>
                  </div>

                  <div className="task-deadline-row">
                    <span>
                      Deadline: <strong>{formatDeadline(task.deadline)}</strong>
                    </span>

                    <span
                      className={`task-deadline-badge ${deadlineLabel.toLowerCase().replace(' ', '-')}`}
                    >
                      {deadlineLabel}
                    </span>
                  </div>

                  <div className="task-status-display">
                    <span>Current Status</span>
                    <strong
                      className={`task-lifecycle-status ${task.status.toLowerCase().replaceAll(' ', '-')}`}
                    >
                      {task.status}
                    </strong>
                  </div>

                  <div className="task-card-actions">
                    {renderTaskActions(task)}
                  </div>

                  <div className="task-history-section">
                    <button
                      className="task-history-toggle"
                      onClick={() =>
                        setExpandedHistory(
                          expandedHistory === task.id ? null : task.id,
                        )
                      }
                      aria-expanded={expandedHistory === task.id}
                    >
                      <span>▤</span>
                      Task History ({task.history.length})
                      <span className="history-arrow">
                        {expandedHistory === task.id ? '−' : '+'}
                      </span>
                    </button>

                    {expandedHistory === task.id && (
                      <div className="task-history-list">
                        {task.history.map((entry, index) => (
                          <div
                            className="task-history-entry"
                            key={`${task.id}-${index}`}
                          >
                            <span className="history-dot" />
                            <div>
                              <strong>{entry.action}</strong>
                              <p>{entry.timestamp}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </ApiState>
        </div>
      </div>

      <div className="task-demo-notice">
        <strong>Demo Mode:</strong> Task updates and history are stored in
        frontend component state only. They will reset on page refresh.
        Production task assignments, acknowledgements, deadlines and
        immutable audit history must be managed by authorised backend APIs.
      </div>
    </div>
  )
}

export default TaskDashboard
