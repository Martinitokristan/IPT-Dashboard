import React, { useState } from 'react'
import '../../sass/login.scss';

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin(e) {
    e.preventDefault()
    if (!username || !password) {
      setError('Please enter both username and password.')
      return
    }
    setIsSubmitting(true)
    setError('')
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ username, password })
    })
    if (res.ok) {
      window.location.href = '/dashboard'
    } else {
      const data = await res.json().catch(() => ({}))
      setError(data.message || 'Login failed. Please try again.')
    }
    setIsSubmitting(false)
  }
  return (
    <div className="login-hero">
      <div className="hero-topbar">
        <div className="brand">EduTech Management</div>
        <button type="button" className="top-login-btn">Log In</button>
      </div>

      <div className="login-modal">
        <div className="modal-header">
          <span className="modal-title">Log In</span>
          <button type="button" className="modal-close">×</button>
        </div>

        <div className="modal-body">
          <div className="hat">🎓</div>
          <h2 className="admin-title">Administrator Log In</h2>
          <form className="modal-form" onSubmit={handleLogin}>
            <input type="text" name="username" placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)} />
            <input type="password" name="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            {error && <div className="error-text">{error}</div>}
            <div className="modal-actions">
              <button type="submit" className="modal-submit" disabled={isSubmitting}>{isSubmitting ? 'Logging in...' : 'Log In'}</button>
              <a href="#" className="forgot">forgot password?</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login