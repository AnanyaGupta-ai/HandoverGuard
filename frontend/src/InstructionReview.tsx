
import { useState } from 'react'
import ApiState from './components/ApiState'
import './InstructionReview.css'

type Instruction = {
  id: number
  text: string
  category: string
  assignedTo: string
  priority: 'High' | 'Medium' | 'Low'
  status: 'Pending' | 'Approved' | 'Rejected'
}

const initialInstructions: Instruction[] = [
  {
    id: 1,
    text: 'Continue routine patient monitoring during the next shift.',
    category: 'Monitoring',
    assignedTo: 'Nurse A',
    priority: 'High',
    status: 'Pending',
  },
  {
    id: 2,
    text: 'Review the latest observations and document any changes.',
    category: 'Documentation',
    assignedTo: 'Nurse B',
    priority: 'Medium',
    status: 'Pending',
  },
  {
    id: 3,
    text: 'Ensure the handover record is updated before shift completion.',
    category: 'Documentation',
    assignedTo: 'Nurse A',
    priority: 'Low',
    status: 'Pending',
  },
]

function InstructionReview() {
  const [instructions, setInstructions] = useState(initialInstructions)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editText, setEditText] = useState('')

  const updateStatus = (
    id: number,
    status: 'Approved' | 'Rejected',
  ) => {
    setInstructions((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item,
      ),
    )
    setEditingId(null)
  }

  const startEditing = (item: Instruction) => {
    setEditingId(item.id)
    setEditText(item.text)
  }

  const saveEdit = (id: number) => {
    setInstructions((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, text: editText.trim() } : item,
      ),
    )
    setEditingId(null)
  }

  const pendingCount = instructions.filter(
    (item) => item.status === 'Pending',
  ).length

  const approvedCount = instructions.filter(
    (item) => item.status === 'Approved',
  ).length

  const rejectedCount = instructions.filter(
    (item) => item.status === 'Rejected',
  ).length

  return (
    <div className="instruction-page">

      <div className="instruction-header">
        <div>
          <span className="instruction-eyebrow">AI ASSISTED WORKFLOW</span>
          <h1>Instruction Review</h1>
          <p>Review and verify instructions extracted from the handover transcript.</p>
        </div>

        <span className="instruction-demo-badge">
          Demo Environment
        </span>
      </div>

      <div className="instruction-notice">
        <span>ⓘ</span>
        <p>
          These are synthetic demo suggestions, not actual clinical instructions.
          AI-generated suggestions must be checked by authorised staff before
          they can become tasks. This demo does not make clinical decisions.
        </p>
      </div>

      <div className="instruction-stats">

        <div className="instruction-stat-card">
          <span>Total Instructions</span>
          <strong>{instructions.length}</strong>
        </div>

        <div className="instruction-stat-card pending-stat">
          <span>Pending Review</span>
          <strong>{pendingCount}</strong>
        </div>

        <div className="instruction-stat-card approved-stat">
          <span>Approved</span>
          <strong>{approvedCount}</strong>
        </div>

        <div className="instruction-stat-card rejected-stat">
          <span>Rejected</span>
          <strong>{rejectedCount}</strong>
        </div>

      </div>

      <section className="instruction-panel">

        <div className="instruction-panel-heading">
          <div>
            <h2>Extracted Instructions</h2>
            <p>Review each suggestion individually.</p>
          </div>

          <span className="instruction-count">
            {instructions.length} Items
          </span>
        </div>

        <div className="instruction-list">

          <ApiState
            isEmpty={instructions.length === 0}
            emptyMessage="No instructions available for review."
          >
            {instructions.map((item) => (
              <article className="instruction-card" key={item.id}>

                <div className="instruction-card-top">

                  <div className="instruction-number">
                    #{String(item.id).padStart(2, '0')}
                  </div>

                  <span className={`instruction-status ${item.status.toLowerCase()}`}>
                    {item.status}
                  </span>

                </div>

                <div className="instruction-card-content">

                  <div className="instruction-category">
                    {item.category}
                  </div>

                  {editingId === item.id ? (
                    <div className="instruction-edit-area">
                      <textarea
                        value={editText}
                        onChange={(event) => setEditText(event.target.value)}
                        rows={3}
                      />

                      <div className="instruction-edit-actions">
                        <button
                          className="instruction-save-btn"
                          onClick={() => saveEdit(item.id)}
                          disabled={!editText.trim()}
                        >
                          Save Edit
                        </button>

                        <button
                          className="instruction-cancel-btn"
                          onClick={() => setEditingId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="instruction-text">{item.text}</p>
                  )}

                  <div className="instruction-meta">

                    <div>
                      <span>Assigned Staff</span>
                      <strong>{item.assignedTo}</strong>
                    </div>

                    <div>
                      <span>Priority</span>
                      <strong className={`priority-${item.priority.toLowerCase()}`}>
                        {item.priority}
                      </strong>
                    </div>

                  </div>

                </div>

                {item.status === 'Pending' && editingId !== item.id && (
                  <div className="instruction-actions">

                    <button
                      className="instruction-edit-btn"
                      onClick={() => startEditing(item)}
                    >
                      ✎ Edit
                    </button>

                    <button
                      className="instruction-reject-btn"
                      onClick={() => updateStatus(item.id, 'Rejected')}
                    >
                      ✕ Reject
                    </button>

                    <button
                      className="instruction-approve-btn"
                      onClick={() => updateStatus(item.id, 'Approved')}
                    >
                      ✓ Approve
                    </button>

                  </div>
                )}

                {item.status !== 'Pending' && (
                  <div className="instruction-completed-note">
                    {item.status === 'Approved'
                      ? '✓ Verified by staff in this demo.'
                      : '✕ Rejected by staff in this demo.'}
                  </div>
                )}

              </article>
            ))}
          </ApiState>

        </div>

        {pendingCount === 0 && instructions.length > 0 && (
          <div className="instruction-all-reviewed">
            ✓ All suggestions have been reviewed.
          </div>
        )}

      </section>

      <div className="instruction-footer-note">
        <span>ⓘ</span>
        Approval and rejection actions are currently simulated locally.
        Backend verification and audit logging will be integrated later.
      </div>

    </div>
  )
}

export default InstructionReview
