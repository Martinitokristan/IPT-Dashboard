import React from 'react'
import '../../sass/login.scss';

function Login() {
  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">🎓</div>
        <h1 className="login-title">EduTech Management</h1>
        <p className="login-subtitle">Sign in to your account</p>

        <form className="login-form">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            name="username"
            placeholder="Enter your username"
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="Enter your password"
          />

          <div className="button-group">
            <button type="button" className="login-submit">Log in</button>
          </div>
        </form>

        <p className="login-footer">
          {"Don't have an account? "}
          <a href="#" className="login-link">Register</a>
        </p>
      </div>
    </div>
  )
}

export default Login