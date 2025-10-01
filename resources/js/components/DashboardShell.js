import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import '../../sass/dashboard.scss'

function DashboardShell() {
  return (
    <div className="dashboard-shell">
      <aside className="dashboard-nav">
        <div className="nav-brand">🎓 M&P EduTech<br/>Academic Management Portal</div>
        <nav>
          <ul>
            <li><NavLink to="/dashboard" end><span className="icon">🏠</span><span>Dashboard</span></NavLink></li>
            <li><NavLink to="/dashboard/faculty"><span className="icon">🧑‍🏫</span><span>Faculty</span></NavLink></li>
            <li><NavLink to="/dashboard/student"><span className="icon">🎓</span><span>Student</span></NavLink></li>
            <li><NavLink to="/dashboard/report"><span className="icon">📊</span><span>Report</span></NavLink></li>
            <li><NavLink to="/dashboard/settings"><span className="icon">⚙️</span><span>Settings</span></NavLink></li>
            <li><NavLink to="/dashboard/profile"><span className="icon">👤</span><span>My Profile</span></NavLink></li>
          </ul>
        </nav>
      </aside>
      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardShell


