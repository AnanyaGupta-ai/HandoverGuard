
import { useState } from 'react'
import ApiState from './components/ApiState'
import './TranscriptViewer.css'

type TranscriptLine = {
  id: number
  speaker: string
  time: string
  text: string
}

type TranscriptViewerProps = {
  onReviewed: () => void
}

function TranscriptViewer({ onReviewed }: TranscriptViewerProps) {
  const [transcript, setTranscript] = useState<TranscriptLine[]>([
    {
      id: 1,
      speaker: 'Speaker 1',
      time: '00:00',
      text: 'The patient is currently stable. Please continue routine monitoring during the next shift.',
    },
    {
      id: 2,
      speaker: 'Speaker 2',
      time: '00:18',
      text: 'Understood. Are there any pending instructions that need follow-up?',
    },
    {
      id: 3,
      speaker: 'Speaker 1',
      time: '00:25',
      text: 'Please review the latest observations and document any changes according to the care plan.',
    },
    {
      id: 4,
      speaker: 'Speaker 2',
      time: '00:42',
      text: 'I will review the observations and update the handover record.',
    },
  ])

  const [reviewStatus, setReviewStatus] = useState('Pending Review')
  const [saved, setSaved] = useState(false)

  const updateLine = (id: number, value: string) => {
    setTranscript((previous) =>
      previous.map((line) =>
        line.id === id ? { ...line, text: value } : line
      )
    )

    setSaved(false)
    setReviewStatus('Pending Review')
  }

  const handleSave = () => {
    setSaved(true)
  }

  const handleApprove = () => {
    setReviewStatus('Reviewed')
    setSaved(true)
  }

  return (
    <div className="transcript-page">

      <div className="transcript-header">
        <div>
          <span className="transcript-eyebrow">HANDOVER WORKSPACE</span>
          <h1>Transcript Review</h1>
          <p>Review and edit the conversation transcript before proceeding.</p>
        </div>

        <span className={`review-badge ${reviewStatus === 'Reviewed' ? 'approved' : ''}`}>
          {reviewStatus}
        </span>
      </div>

      <div className="transcript-info-grid">

        <div className="transcript-info-card">
          <span>Patient ID</span>
          <strong>HG-1024</strong>
        </div>

        <div className="transcript-info-card">
          <span>Recording Type</span>
          <strong>Shift Handover</strong>
        </div>

        <div className="transcript-info-card">
          <span>Transcript Lines</span>
          <strong>{transcript.length}</strong>
        </div>

      </div>

      <div className="transcript-notice">
        <span>ⓘ</span>
        <p>
          Demo transcript: This is synthetic sample text, not an actual patient
          conversation. In the real system, transcript content will come from
          the authorised transcription workflow.
        </p>
      </div>

      <section className="transcript-panel">

        <div className="transcript-panel-header">
          <div>
            <h2>Conversation Transcript</h2>
            <p>Edit the text below to correct transcription errors.</p>
          </div>

          <span className="editable-label">✎ Editable</span>
        </div>

        <ApiState
          isEmpty={transcript.length === 0}
          emptyMessage="No transcript available. Please complete the transcription workflow first."
        >
          <div className="transcript-lines">

            {transcript.map((line) => (
              <div className="transcript-line" key={line.id}>

                <div className="speaker-details">

                  <div className={`speaker-avatar ${line.speaker === 'Speaker 2' ? 'second' : ''}`}>
                    {line.speaker === 'Speaker 1' ? 'S1' : 'S2'}
                  </div>

                  <div>
                    <strong>{line.speaker}</strong>
                    <span>{line.time}</span>
                  </div>

                </div>

                <textarea
                  value={line.text}
                  onChange={(event) => updateLine(line.id, event.target.value)}
                  rows={3}
                  aria-label={`Edit transcript for ${line.speaker} at ${line.time}`}
                />

              </div>
            ))}

          </div>

          <div className="transcript-actions">

            <button
              className="save-transcript-btn"
              onClick={handleSave}
            >
              Save Changes
            </button>

            <button
              className="approve-transcript-btn"
              onClick={() => {
                handleApprove()
                onReviewed()
              }}
            >
              Mark as Reviewed
            </button>

          </div>

        </ApiState>

        {saved && (
          <p className="transcript-success">
            ✓ Changes saved in this demo.
          </p>
        )}

      </section>

    </div>
  )
}

export default TranscriptViewer
