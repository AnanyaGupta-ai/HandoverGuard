
import { useState, type FormEvent } from 'react'
import './App.css'
import Dashboard from './Dashboard'
import {
  clearAuthSession,
  isAuthenticated,
} from './services/authService'

const SESSION_KEY = 'handoverguard_demo_session'
const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000

function hasValidSession() {
  // A real backend-authenticated session takes priority.
  if (isAuthenticated()) return true

  const expiry = localStorage.getItem(SESSION_KEY)

  if (!expiry) return false

  if (Date.now() < Number(expiry)) {
    return true
  }

  localStorage.removeItem(SESSION_KEY)
  return false
}

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('Nurse')
  const [rememberMe, setRememberMe] = useState(false)
  const [message, setMessage] = useState('')
  const [showDashboard, setShowDashboard] = useState(
    () => hasValidSession()
  )

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setMessage('')

    if (!email.trim() || !password) {
      setMessage('Please enter your email and password.')
      return
    }

    // Demo login only. Real credential verification
    // will be added after backend authentication is confirmed.
    if (rememberMe) {
      const expiryTime = Date.now() + THIRTY_DAYS
      localStorage.setItem(SESSION_KEY, String(expiryTime))
    } else {
      localStorage.removeItem(SESSION_KEY)
    }

    setShowDashboard(true)
  }

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY)
    clearAuthSession()

    setShowDashboard(false)
    setEmail('')
    setPassword('')
    setRememberMe(false)
    setMessage('')
  }

  if (showDashboard) {
    return <Dashboard onLogout={handleLogout} />
  }

  return (
    <main className="login-page">
      <section className="login-left">
        <div className="brand">
          <div className="brand-icon">H</div>
          <span>HandoverGuard</span>
        </div>

        <div className="welcome-content">
          <span className="eyebrow">SMARTER SHIFT HANDOVERS</span>

          <h1>
            Every handover.
            <br />
            Every instruction.
            <br />
            <span>Accounted for.</span>
          </h1>

          <p>
            A smarter way for healthcare teams to communicate,
            coordinate patient care, and ensure no important
            instruction gets missed between shifts.
          </p>

          <div className="feature-list">
            <div className="feature">
              <span className="feature-check">✓</span>
              Secure staff access
            </div>

            <div className="feature">
              <span className="feature-check">✓</span>
              Accountable patient handovers
            </div>

            <div className="feature">
              <span className="feature-check">✓</span>
              Real-time task tracking
            </div>
          </div>
        </div>

        <div className="left-footer">
          <span>HANDOVERGUARD</span>
          <span>Reliable care starts with clear communication.</span>
        </div>
      </section>

      <section className="login-right">
        <div className="login-card">
          <div className="mobile-brand">
            <div className="brand-icon">H</div>
            <span>HandoverGuard</span>
          </div>

          <div className="form-heading">
            <span className="welcome-label">WELCOME BACK</span>
            <h2>Staff Sign In</h2>
            <p>Enter your credentials to access your workspace.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Work Email</label>
              <input
                id="email"
                type="email"
                placeholder="name@hospital.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="role">Staff Role</label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="Nurse">Nurse</option>
                <option value="Doctor">Doctor</option>
                <option value="Administrator">Administrator</option>
                <option value="Healthcare Staff">Healthcare Staff</option>
              </select>
            </div>

            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me for 30 days</span>
            </label>

            <button className="sign-in-button" type="submit">
              Sign In <span>→</span>
            </button>

            {message && (
              <p className="form-message" role="status">
                {message}
              </p>
            )}
          </form>

          <div className="security-note">
            <span>♢</span>
            Secure access for authorised healthcare staff
          </div>
        </div>

        <footer className="right-footer">
          © 2026 HandoverGuard. All rights reserved.
        </footer>
      </section>
    </main>
  )
}

export default App
