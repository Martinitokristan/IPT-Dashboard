import React from 'react'

function MetricCard({ icon, label, value }) {
  return (
    <div className="metric-card">
      <div className="metric-icon">{icon}</div>
      <div className="metric-content">
        <div className="metric-label">{label}</div>
        <div className="metric-value">{value}</div>
      </div>
    </div>
  )
}

function DashboardOverview() {
  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">Welcome Back! Here's your system overview.</p>
      </header>

      <section className="dashboard-metrics">
        <MetricCard icon={<span role="img" aria-label="students">🎓</span>} label="Students" value={null} />
        <MetricCard icon={<span role="img" aria-label="faculty">👩‍🏫</span>} label="Faculty" value={null} />
        <MetricCard icon={<span role="img" aria-label="department">🏛️</span>} label="Department" value={null} />
        <MetricCard icon={<span role="img" aria-label="courses">📘</span>} label="Courses" value={null} />
      </section>

      <section className="dashboard-rows">
        <div className="dashboard-card">
          <h2 className="card-title">No. students per course</h2>
          <div className="chart-placeholder" aria-label="students per course chart" />
        </div>
        <div className="dashboard-card">
          <h2 className="card-title">No. faculty per department</h2>
          <div className="chart-placeholder" aria-label="faculty per department chart" />
        </div>
      </section>
    </div>
  )
}

export default DashboardOverview


