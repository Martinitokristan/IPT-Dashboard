import React, { useState } from 'react'

function Report() {
  const [reportType, setReportType] = useState('student')
  const [course, setCourse] = useState('')
  const [department, setDepartment] = useState('')

  return (
    <div className="report-page">
      <h1 className="list-title">Report</h1>

      <div className="report-config card">
        <div className="config-header">
          <span>Report Configuration</span>
        </div>

        <div className="config-grid">
          <div className="config-item">
            <label>Report Type</label>
            <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
              <option value="student">Student Report</option>
              <option value="faculty">Faculty Report</option>
              <option value="department">Department Report</option>
            </select>
          </div>

          <div className="config-item">
            <label>Filter by Course</label>
            <select value={course} onChange={(e) => setCourse(e.target.value)}>
              <option value="">All</option>
            </select>
          </div>

          <div className="config-item">
            <label>Filter by Department</label>
            <select value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option value="">All</option>
            </select>
          </div>

          <div className="config-actions">
            <button type="button" className="btn-primary">Generate Report</button>
          </div>
        </div>
      </div>

      <div className="report-output card">
        <div className="report-title">No report generated</div>
        <div className="report-grid">
          <div className="skeleton wide" />
        </div>
      </div>
    </div>
  )
}

export default Report



