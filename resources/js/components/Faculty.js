import React, { useEffect, useState } from 'react'
import ReuseablitiyUI from './ReuseablitiyUI'

function Faculty() {
  const columns = [
    { key: 'name', label: 'Faculty Name' },
    { key: 'department', label: 'Department' },
    { key: 'status', label: 'Status' },
  ]

  const [open, setOpen] = useState(false)
  const [departments, setDepartments] = useState([])
  const [form, setForm] = useState({ faculty_id: '', f_name: '', m_name: '', l_name: '', suffix: '', date_of_birth: '', sex: '', phone_number: '', email_address: '', address: '', position: '', department_id: '' })

  useEffect(() => { fetch('/api/departments').then(r => r.json()).then(setDepartments).catch(() => { }) }, [])

  async function submitFaculty(e) {
    e.preventDefault()
    // TODO: Call your backend to create faculty (endpoint not yet defined)
    setOpen(false)
  }

  return (
    <>
      <ReuseablitiyUI
        title="Faculty"
        columns={columns}
        rows={[]}
        page={1}
        pages={1}
        filters={(
          <>
            <select defaultValue="all-courses"><option value="all-courses">All Course</option></select>
            <select defaultValue="all-dept"><option value="all-dept">All Department</option></select>
          </>
        )}
        onCreate={() => setOpen(true)}
        renderActions={() => (
          <>
            <button type="button" className="btn-light">Edit</button>
            <button type="button" className="btn-success">Archive</button>
          </>
        )}
      />

      {open && (
        <div className="login-overlay" onClick={() => setOpen(false)}>
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span>Add New Faculty</span>
              <button type="button" className="close" onClick={() => setOpen(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="section-sub">Enter faculty details to add them to the system</div>
              <form onSubmit={submitFaculty} className="modal-form">
                <input placeholder="Faculty ID" value={form.faculty_id} onChange={(e) => setForm({ ...form, faculty_id: e.target.value })} />
                <div className="grid-2">
                  <input placeholder="First Name" value={form.f_name} onChange={(e) => setForm({ ...form, f_name: e.target.value })} />
                  <input placeholder="Middle Name" value={form.m_name} onChange={(e) => setForm({ ...form, m_name: e.target.value })} />
                </div>
                <div className="grid-2">
                  <input placeholder="Last Name" value={form.l_name} onChange={(e) => setForm({ ...form, l_name: e.target.value })} />
                  <input placeholder="Suffix Name" value={form.suffix} onChange={(e) => setForm({ ...form, suffix: e.target.value })} />
                </div>
                <div className="grid-3n">
                  <input placeholder="Date of Birth" type="date" value={form.date_of_birth} onChange={(e) => setForm({ ...form, date_of_birth: e.target.value })} />
                  <input placeholder="Sex" value={form.sex} onChange={(e) => setForm({ ...form, sex: e.target.value })} />
                  <input placeholder="Position" value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} />
                </div>
                <div className="grid-2">
                  <input placeholder="Phone Number" value={form.phone_number} onChange={(e) => setForm({ ...form, phone_number: e.target.value })} />
                  <select value={form.department_id} onChange={(e) => setForm({ ...form, department_id: e.target.value })}>
                    <option value="">Select Department</option>
                    {departments.map((d) => (
                      <option key={d.department_id} value={d.department_id}>{d.department_name} {d.department_code ? `(${d.department_code})` : ''}</option>
                    ))}
                  </select>
                </div>
                <input placeholder="Email Address" type="email" value={form.email_address} onChange={(e) => setForm({ ...form, email_address: e.target.value })} />
                <input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                <div className="modal-actions">
                  <button type="button" className="btn-light" onClick={() => setOpen(false)}>Save as Draft</button>
                  <button type="submit" className="modal-submit">Submit</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Faculty


