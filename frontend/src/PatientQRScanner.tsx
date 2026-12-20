
import { useEffect, useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import PatientProfile, { type Patient } from './PatientProfile'
import ApiState from './components/ApiState'
import './PatientQRScanner.css'

const demoPatients: Record<string, Patient> = {
  'HG-1024': {
    id: 'HG-1024',
    name: 'Patient A',
    ward: 'Ward 02',
    bed: 'Bed 04',
    status: 'Active Admission',
  },
  'HG-1025': {
    id: 'HG-1025',
    name: 'Patient B',
    ward: 'Ward 04',
    bed: 'Bed 02',
    status: 'Active Admission',
  },
  'HG-1026': {
    id: 'HG-1026',
    name: 'Patient C',
    ward: 'Ward 01',
    bed: 'Bed 06',
    status: 'Active Admission',
  },
}

function PatientQRScanner() {
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const startingRef = useRef(false)

  const [scanning, setScanning] = useState(false)
  const [manualId, setManualId] = useState('')
  const [patient, setPatient] = useState<Patient | null>(null)
  const [showProfile, setShowProfile] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [searchPerformed, setSearchPerformed] = useState(false)

  const stopScanner = async () => {
    const scanner = scannerRef.current

    if (scanner) {
      try {
        if (scanner.isScanning) {
          await scanner.stop()
        }
        scanner.clear()
      } catch (err) {
        console.error('Scanner cleanup:', err)
      }

      scannerRef.current = null
    }

    setScanning(false)
    startingRef.current = false
  }

  const findPatient = (id: string) => {
    const cleanId = id.trim().toUpperCase()

    setShowProfile(false)
    setSearchPerformed(true)

    if (!cleanId) {
      setError('Please enter a Patient ID.')
      setPatient(null)
      setMessage('')
      return
    }

    const foundPatient = demoPatients[cleanId]

    if (foundPatient) {
      setPatient(foundPatient)
      setError('')
      setMessage('Patient found in demo records.')
      setManualId(cleanId)
    } else {
      setPatient(null)
      setMessage('')
      setError('No matching demo patient found. Please check the Patient ID.')
    }
  }

  const handleScanSuccess = (decodedText: string) => {
    const id = decodedText.trim()

    setManualId(id)
    void stopScanner()
    findPatient(id)
  }

  const startScanner = async () => {
    if (startingRef.current || scannerRef.current) return

    setError('')
    setPatient(null)
    setMessage('')
    setSearchPerformed(false)
    setShowProfile(false)
    startingRef.current = true

    try {
      const scanner = new Html5Qrcode('patient-qr-reader')
      scannerRef.current = scanner

      await scanner.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: { width: 220, height: 220 },
          aspectRatio: 1,
        },
        handleScanSuccess,
        () => {
          // No action needed while searching for a QR code.
        },
      )

      setScanning(true)
    } catch (err) {
      scannerRef.current = null
      startingRef.current = false
      setScanning(false)

      console.error('Camera error:', err)
      setError(
        'Unable to access the camera. Allow camera permission or use manual Patient ID entry.',
      )
    }
  }

  useEffect(() => {
    return () => {
      const scanner = scannerRef.current

      if (scanner) {
        if (scanner.isScanning) {
          void scanner.stop().then(() => scanner.clear()).catch(() => {})
        } else {
          scanner.clear()
        }

        scannerRef.current = null
      }
    }
  }, [])

  // Show the full profile after successful identification.
  if (showProfile && patient) {
    return (
      <PatientProfile
        patient={patient}
        onBack={() => setShowProfile(false)}
      />
    )
  }

  return (
    <div className="qr-page">
      <div className="qr-page-heading">
        <div>
          <span className="qr-eyebrow">PATIENT MANAGEMENT</span>
          <h2>Patient QR Scanner</h2>
          <p>Scan a patient QR code to identify their admission record.</p>
        </div>

        <span className="qr-secure-label">
          <span /> Secure identification
        </span>
      </div>

      <div className="qr-main-grid">
        <section className="qr-card scanner-card">
          <div className="qr-card-heading">
            <div>
              <h3>Scan Patient QR Code</h3>
              <p>Position the QR code inside the scanning area.</p>
            </div>
            <span className="qr-camera-icon">▣</span>
          </div>

          <div className="scanner-window">
            <div id="patient-qr-reader" />

            {!scanning && (
              <div className="scanner-placeholder">
                <div className="scanner-placeholder-icon">▦</div>
                <strong>Camera scanner is inactive</strong>
                <p>Start the camera to scan a patient QR code.</p>
              </div>
            )}
          </div>

          <div className="scanner-actions">
            {!scanning ? (
              <button className="qr-primary-button" onClick={startScanner}>
                <span>▣</span> Start Camera Scanner
              </button>
            ) : (
              <button
                className="qr-stop-button"
                onClick={() => void stopScanner()}
              >
                Stop Scanner
              </button>
            )}
          </div>

          <div className="camera-note">
            <span>ⓘ</span>
            Camera access requires permission and a secure connection
            (HTTPS or localhost).
          </div>
        </section>

        <section className="qr-card manual-card">
          <div className="qr-card-heading">
            <div>
              <h3>Manual Patient Search</h3>
              <p>Enter the Patient ID if scanning is unavailable.</p>
            </div>
            <span className="qr-manual-icon">⌕</span>
          </div>

          <form
            className="manual-form"
            onSubmit={(event) => {
              event.preventDefault()
              findPatient(manualId)
            }}
          >
            <label htmlFor="patient-id">Patient ID</label>
            <input
              id="patient-id"
              type="text"
              placeholder="e.g. HG-1024"
              value={manualId}
              onChange={(event) => setManualId(event.target.value)}
            />

            <button type="submit" className="qr-primary-button">
              Search Patient →
            </button>
          </form>

          <div className="demo-hint">
            <strong>Demo Patient IDs</strong>
            <div>
              {Object.keys(demoPatients).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setManualId(id)}
                >
                  {id}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      {error && (
        <div className="qr-message qr-error" role="alert">
          <span>!</span> {error}
        </div>
      )}

      {searchPerformed && !patient && (
        <section className="qr-card patient-result">
          <ApiState
            isEmpty={true}
            emptyMessage="No matching demo patient found. Please check the Patient ID and try again."
          />
        </section>
      )}

      {patient && (
        <section className="qr-card patient-result">
          <div className="result-heading">
            <div>
              <span className="qr-eyebrow">IDENTIFICATION RESULT</span>
              <h3>Patient Found</h3>
            </div>
            <span className="result-check">✓</span>
          </div>

          <div className="result-details">
            <div>
              <span>Patient Name</span>
              <strong>{patient.name}</strong>
            </div>
            <div>
              <span>Patient ID</span>
              <strong>{patient.id}</strong>
            </div>
            <div>
              <span>Ward</span>
              <strong>{patient.ward}</strong>
            </div>
            <div>
              <span>Bed</span>
              <strong>{patient.bed}</strong>
            </div>
            <div>
              <span>Admission Status</span>
              <strong className="active-admission">{patient.status}</strong>
            </div>
          </div>

          <p className="demo-disclaimer">
            {message} This is synthetic demo data, not a real patient record.
          </p>

          <button
            className="view-profile-button"
            onClick={() => setShowProfile(true)}
          >
            View Full Patient Profile →
          </button>
        </section>
      )}

      <div className="qr-bottom-note">
        <span>ⓘ</span>
        Patient details must be validated by the authorised backend before
        displaying real medical records.
      </div>
    </div>
  )
}

export default PatientQRScanner
