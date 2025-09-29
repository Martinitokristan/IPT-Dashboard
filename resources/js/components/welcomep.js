import React from 'react'
import '../../sass/welcomep.scss'
import login from './login';

function WelcomeP() {
  return (
    <div className="welcome-page">
      <header className="welcome-header">
        <div className="brand"> 🎓 EduTech Management</div>
        <nav className="nav-actions">
          <button type="button" className="btn-primary">Log in</button>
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
          <h2 className="footer-title">EDUTECH<br/>MANAGEMENT</h2>
        </div>
        <div className="footer-right">
          <div className="contact">
            <span>CONTACT US:</span>
            <span>Tel No.: +63 (085) 9826440</span>
            <span>Email: akademi@edutech.com</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default WelcomeP

