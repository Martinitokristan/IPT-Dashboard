import React, { useState } from 'react'

function Tab({ active, onClick, icon, children }) {
  return (
    <button type="button" className={`tab-btn${active ? ' active' : ''}`} onClick={onClick}>
      {icon ? <span className="icon" /> : null}
      {children}
    </button>
  )
}

function ProfileTab() {
  const [createdAt, setCreatedAt] = useState('')

  React.useEffect(() => {
    fetch('/api/me?username=AKademi')
      .then((r) => r.json())
      .then((d) => {
        if (d && d.created_at) {
          const dt = new Date(d.created_at)
          setCreatedAt(dt.toLocaleDateString())
        }
      })
      .catch(() => { })
  }, [])
  return (
    <div className="profile-card">
      <div className="card-header">
        <div>
          <div className="section-title">Profile Information</div>
          <div className="section-sub">Update you personal details and contact  information</div>
        </div>
        <button type="button" className="btn-primary">Edit Profile</button>
      </div>

      <div className="user-row">
        <div className="avatar" />
        <div className="user-meta" />
      </div>

      <div className="grid-2">
        <div className="form-group"><label>First Name</label><input type="text" defaultValue="" /></div>
        <div className="form-group"><label>Last Name</label><input type="text" defaultValue="" /></div>
        <div className="form-group"><label>Email address</label><input type="email" defaultValue="" /></div>
        <div className="form-group"><label>Phone number</label><input type="text" defaultValue="" /></div>
      </div>

      <div className="account-created">
        <span className="icon" /> Account created: {createdAt || '—'}
      </div>
    </div>
  )
}

function SecurityTab() {
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setMessage('')
    const form = new FormData(e.currentTarget)
    const res = await fetch('/api/profile/change-password', {
      method: 'POST',
      headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' },
      body: form,
    })
    const data = await res.json()
    setSaving(false)
    setMessage(data.message || (res.ok ? 'Updated' : 'Failed'))
  }
  return (
    <div className="profile-card">
      <div className="card-header">
        <div>
          <div className="section-title">Security System</div>
          <div className="section-sub">Manage your system security and access control</div>
        </div>
      </div>

      <form onSubmit={onSubmit}>
        <input type="hidden" name="username" value="AKademi" />
        <div className="grid-3n">
          <div className="form-group">
            <label>Current Password</label>
            <input name="current_password" type="password" placeholder="Type here..." />
          </div>
          <div className="form-group">
            <label>New Password</label>
            <input name="new_password" type="password" placeholder="Type here..." />
          </div>
          <div className="form-group">
            <label>Confirm New Password</label>
            <input name="new_password_confirmation" type="password" placeholder="Type here..." />
          </div>
        </div>

        <div className="notice">
          <div className="notice-title">Security Notice</div>
          <div className="notice-text">Changing your password will log you out of all active sessions. Make sure to use a strong password with at least 8 characters.</div>
        </div>

        <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Update Password'}</button>
        {message && <div style={{ marginTop: 8 }}>{message}</div>}
      </form>

      <div className="logout-card">
        <div className="logout-title">Account Action</div>
        <div className="logout-sub">Log out from Account</div>
        <div className="logout-desc">This will end your session and redirect you to the log in page.</div>
        <button type="button" className="btn-danger">Log out</button>
      </div>
    </div>
  )
}

function Profile() {
  const [active, setActive] = useState('profile')

  return (
    <div className="profile-page">
      <h1 className="list-title">Profile</h1>

      <div className="tabs">
        <Tab active={active === 'profile'} onClick={() => setActive('profile')} icon>Profile</Tab>
        <Tab active={active === 'security'} onClick={() => setActive('security')} icon>Security</Tab>
      </div>

      {active === 'profile' ? <ProfileTab /> : <SecurityTab />}
    </div>
  )
}

export default Profile



