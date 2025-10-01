import React, { useState } from 'react'
import '../../sass/welcomep.scss'

function WelcomeP() {
  const [open, setOpen] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function submitLogin(e) {
    e.preventDefault()
    setError('')
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    if (res.ok) {
      window.location.href = '/dashboard'
    } else {
      const data = await res.json().catch(() => ({}))
      setError(data.message || 'Login failed')
    }
  }
  return (
    <div className="welcome-page">
      <header className="welcome-header">
        <div className="brand"> 🎓 EduTech Management</div>
        <nav className="nav-actions">
          <button type="button" className="btn-primary" onClick={() => setOpen(true)}>Log in</button>
        </nav>
      </header>

      <main className="welcome-hero">
        <div className="hero-content">
          <p className="eyebrow">Welcome to</p>
          <h1 className="hero-title">Educational Tech Management</h1>
          <button type="button" className="btn-secondary">About Us</button>
        </div>

        <div className="hero-illustration" aria-hidden="true">
          {/* illustration image can be placed via CSS background-image */}
        </div>
      </main>

      <footer className="welcome-footer">
        <div className="footer-left">
          <div className="contact">
            <span>CONTACT US:</span>
            <span>Tel No.: +63 (085) 9826440</span>
            <span>Email: akademi@edutech.com</span>
          </div>
        </div>
        <div className="footer-right"></div>
      </footer>

      {open && (
        <div className="login-overlay" onClick={() => setOpen(false)}>
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span>Log In</span>
              <button type="button" className="close" onClick={() => setOpen(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="hat">🎓</div>
              <h2>Administrator Log In</h2>
              <form onSubmit={submitLogin} className="modal-form">
                <input type="text" placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)} />
                <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
                {error && <div className="error-text">{error}</div>}
                <button type="submit" className="modal-submit">Log In</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WelcomeP

