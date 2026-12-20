
import { useEffect, useState } from 'react'
import './HandoverRecorder.css'
import TranscriptViewer from './TranscriptViewer'
import InstructionReview from './InstructionReview'

type RecordingStatus = 'idle' | 'recording' | 'paused' | 'completed'

function HandoverRecorder() {
  const [status, setStatus] = useState<RecordingStatus>('idle')
  const [seconds, setSeconds] = useState(0)
  const [patientId, setPatientId] = useState('HG-1024')
  const [showTranscript, setShowTranscript] = useState(false)
  const [showInstructions, setShowInstructions] = useState(false)

  useEffect(() => {
    if (status !== 'recording') return

    const interval = window.setInterval(() => {
      setSeconds((previous) => previous + 1)
    }, 1000)

    return () => window.clearInterval(interval)
  }, [status])

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60)
    const remainingSeconds = totalSeconds % 60

    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds,
    ).padStart(2, '0')}`
  }

  const startRecording = () => {
    setSeconds(0)
    setShowTranscript(false)
    setShowInstructions(false)
    setStatus('recording')
  }

  const stopRecording = () => {
    setStatus('completed')
    setShowTranscript(true)
  }

  const resetRecording = () => {
    setStatus('idle')
    setSeconds(0)
    setShowTranscript(false)
    setShowInstructions(false)
  }

  // Step 3: Instruction Review
  if (showInstructions) {
    return (
      <div className="recorder-page">

        <div className="recorder-heading transcript-flow-heading">
          <div>
            <span className="recorder-eyebrow">HANDOVER MANAGEMENT</span>
            <h2>Instruction Verification</h2>
            <p>Review the suggestions before proceeding.</p>
          </div>

          <button
            className="record-button"
            onClick={resetRecording}
          >
            ↻ New Handover
          </button>
        </div>

        <InstructionReview />

      </div>
    )
  }

  // Step 2: Transcript Review
  if (showTranscript) {
    return (
      <div className="recorder-page">

        <div className="recorder-heading transcript-flow-heading">
          <div>
            <span className="recorder-eyebrow">HANDOVER MANAGEMENT</span>
            <h2>Transcript Review</h2>
            <p>Review the demo transcript after completing the handover.</p>
          </div>

          <button
            className="record-button"
            onClick={resetRecording}
          >
            ↻ New Handover
          </button>
        </div>

        <TranscriptViewer
          onReviewed={() => setShowInstructions(true)}
        />

      </div>
    )
  }

  // Step 1: Recording Screen
  return (
    <div className="recorder-page">

      <div className="recorder-heading">
        <div>
          <span className="recorder-eyebrow">HANDOVER MANAGEMENT</span>
          <h2>Start Handover</h2>
          <p>Record and document a patient shift handover.</p>
        </div>

        <span className="recorder-secure-label">
          <span />
          Demo Environment
        </span>
      </div>

      <div className="recorder-notice">
        <span>ⓘ</span>
        Demo mode: No microphone is accessed and no audio is captured or saved.
        Use synthetic information only.
      </div>

      <div className="recorder-grid">

        <section className="recorder-card">

          <div className="recorder-card-heading">
            <div>
              <h3>Handover Recording</h3>
              <p>Simulated recording controls</p>
            </div>

            <div className="recorder-mic-icon">🎙</div>
          </div>

          <div className="recording-visual">

            <div className={`recording-circle ${status === 'recording' ? 'active' : ''}`}>
              <span>🎙</span>
            </div>

            <h3>
              {status === 'recording'
                ? 'Recording in progress'
                : status === 'paused'
                  ? 'Recording paused'
                  : 'Ready to start'}
            </h3>

            <p>
              {status === 'recording'
                ? 'Demo recording simulation is running.'
                : status === 'paused'
                  ? 'Your demo recording is paused.'
                  : 'Start a simulated handover session.'}
            </p>

            <div className="recording-timer">
              {formatTime(seconds)}
            </div>

            <div className={`recording-status ${status}`}>
              <span />
              {status.toUpperCase()}
            </div>

          </div>

          <div className="recording-controls">

            {status === 'idle' && (
              <button
                className="record-button"
                onClick={startRecording}
              >
                <span>●</span> Start Recording
              </button>
            )}

            {status === 'recording' && (
              <>
                <button
                  className="pause-button"
                  onClick={() => setStatus('paused')}
                >
                  Ⅱ Pause
                </button>

                <button
                  className="stop-button"
                  onClick={stopRecording}
                >
                  ■ Stop Recording
                </button>
              </>
            )}

            {status === 'paused' && (
              <>
                <button
                  className="record-button"
                  onClick={() => setStatus('recording')}
                >
                  ▶ Resume Recording
                </button>

                <button
                  className="stop-button"
                  onClick={stopRecording}
                >
                  ■ Stop Recording
                </button>
              </>
            )}

          </div>

          <div className="recorder-bottom-note">
            <span>ⓘ</span>
            Actual audio recording and transcription will be connected
            through the authorised backend workflow.
          </div>

        </section>

        <section className="recorder-card patient-info-card">

          <div className="recorder-card-heading">
            <div>
              <h3>Patient Information</h3>
              <p>Demo patient details</p>
            </div>

            <span className="patient-info-icon">♙</span>
          </div>

          <label htmlFor="handover-patient-id">
            Patient ID
          </label>

          <select
            id="handover-patient-id"
            value={patientId}
            onChange={(event) => setPatientId(event.target.value)}
            disabled={status === 'recording' || status === 'paused'}
          >
            <option value="HG-1024">HG-1024</option>
            <option value="HG-1025">HG-1025</option>
            <option value="HG-1026">HG-1026</option>
          </select>

          <div className="patient-info-details">

            <div>
              <span>Patient Name</span>
              <strong>
                {patientId === 'HG-1024'
                  ? 'Patient A'
                  : patientId === 'HG-1025'
                    ? 'Patient B'
                    : 'Patient C'}
              </strong>
            </div>

            <div>
              <span>Ward</span>
              <strong>
                {patientId === 'HG-1024'
                  ? 'Ward 02'
                  : patientId === 'HG-1025'
                    ? 'Ward 04'
                    : 'Ward 01'}
              </strong>
            </div>

            <div>
              <span>Session Type</span>
              <strong>Shift Handover</strong>
            </div>

            <div>
              <span>Session Status</span>
              <strong className="patient-session-status">
                {status === 'recording'
                  ? 'In Progress'
                  : status === 'paused'
                    ? 'Paused'
                    : 'Not Started'}
              </strong>
            </div>

          </div>

          <div className="patient-demo-note">
            Synthetic demo patient information only.
          </div>

        </section>

      </div>

      <section className="recorder-card transcript-preview">

        <div className="recorder-card-heading">
          <div>
            <h3>Transcript Preview</h3>
            <p>Conversation transcription status</p>
          </div>

          <span className="transcript-icon">▤</span>
        </div>

        <div className="transcript-empty">
          <div>▤</div>
          <strong>No transcript available</strong>
          <p>
            The transcript will appear here after backend transcription is integrated.
          </p>
        </div>

      </section>

    </div>
  )
}

export default HandoverRecorder
