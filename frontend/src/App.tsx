
import { useState, type FormEvent } from 'react'
import './App.css'

import Dashboard from './Dashboard'

import {
  clearAuthSession,
  isAuthenticated,
  saveAuthSession,
} from './services/authService'

import { loginUser } from './services/appServices'

const SESSION_KEY = 'handoverguard_demo_session'

function hasValidSession() {
  // Only a real backend JWT session is accepted.
  if (isAuthenticated()) return true

  // Remove any previous demo session.
  localStorage.removeItem(SESSION_KEY)

  return false
}

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const [showDashboard, setShowDashboard] = useState(
    () => hasValidSession()
  )

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setMessage('')

    if (!email.trim() || !password) {
      setMessage('Please enter your email and password.')
      return
    }

    setIsLoading(true)

    try {
      const response = await loginUser({
        email: email.trim(),
        password,
      })

      if (!response.accessToken) {
        throw new Error('Authentication token was not received.')
      }

      saveAuthSession(response.accessToken, {
        id: String(response.staffId),
        name: response.fullName,
        email: response.email,
        role: response.role,
      })

      localStorage.removeItem(SESSION_KEY)

      setPassword('')
      setShowDashboard(true)

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Login failed. Please try again.'
      )
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    clearAuthSession()
    localStorage.removeItem(SESSION_KEY)

    setShowDashboard(false)
    setEmail('')
    setPassword('')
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

          <span className="eyebrow">
            SMARTER SHIFT HANDOVERS
          </span>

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
          <span>
            Reliable care starts with clear communication.
          </span>
        </div>

      </section>

      <section className="login-right">

        <div className="login-card">

          <div className="mobile-brand">
            <div className="brand-icon">H</div>
            <span>HandoverGuard</span>
          </div>

          <div className="form-heading">

            <span className="welcome-label">
              WELCOME BACK
            </span>

            <h2>Staff Sign In</h2>

            <p>
              Enter your credentials to access your workspace.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-group">

              <label htmlFor="email">
                Work Email
              </label>

              <input
                id="email"
                type="email"
                placeholder="name@hospital.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                required
                disabled={isLoading}
              />

            </div>

            <div className="form-group">

              <label htmlFor="password">
                Password
              </label>

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                disabled={isLoading}
              />

            </div>

            <button
              className="sign-in-button"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}

              {!isLoading && <span>→</span>}
            </button>

            {message && (
              <p className="form-message" role="alert">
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
