import React, { useEffect, useState } from "react"

// ---------- UI Helpers ----------
function TabButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      className={`tab-btn${active ? " active" : ""}`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

function Card({ children }) {
  return <div className="settings-card">{children}</div>
}

// ---------- Tab Contents ----------
function CoursesTab() {
  return (
    <>
      <div className="section-sub">Courses Management</div>
      <div className="section-sub">Add, edit, and manage course offerings</div>
      <div className="items">
        <div className="settings-card skeleton" />
        <div className="settings-card skeleton" />
        <div className="settings-card skeleton" />
      </div>
    </>
  )
}

function DepartmentsTab({ departments, onAddDepartment }) {
  const [deptName, setDeptName] = useState("")
  const [deptCode, setDeptCode] = useState("")

  const handleSubmit = () => {
    if (!deptName) return
    onAddDepartment({ department_name: deptName, department_code: deptCode })
    setDeptName("")
    setDeptCode("")
  }

  return (
    <>
      <div className="section-sub">Department Management</div>
      <div className="section-sub">Create departments and manage department information</div>
      <div className="tab-toolbar">
        <input
          placeholder="Department Name"
          value={deptName}
          onChange={(e) => setDeptName(e.target.value)}
        />
        <input
          placeholder="Code (e.g., CSP)"
          value={deptCode}
          onChange={(e) => setDeptCode(e.target.value)}
        />
        <button type="button" className="btn-primary" onClick={handleSubmit}>
          + Add Department
        </button>
      </div>

      <div className="items">
        {departments.length === 0 && (
          <>
            <div className="settings-card skeleton" />
            <div className="settings-card skeleton" />
            <div className="settings-card skeleton" />
          </>
        )}
        {departments.map((d) => (
          <Card key={d.department_id}>
            <div className="item-header">
              <div>
                <div className="item-title">
                  {d.department_name}{" "}
                  {d.department_code ? (
                    <span className="pill">{d.department_code}</span>
                  ) : null}
                </div>
              </div>
              <div className="item-actions">
                <button type="button" className="btn-light">
                  Edit
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  )
}

function AcademicYearTab() {
  return (
    <>
      <div className="section-sub">Academic Year Management</div>
      <div className="section-sub">Create and manage academic years</div>
      <div className="items">
        <div className="settings-card skeleton" />
        <div className="settings-card skeleton" />
        <div className="settings-card skeleton" />
      </div>
    </>
  )
}

// ---------- Main Settings ----------
function Settings() {
  const [tab, setTab] = useState("courses")
  const [departments, setDepartments] = useState([])

  useEffect(() => {
    fetch("/api/departments")
      .then((r) => r.json())
      .then(setDepartments)
      .catch(() => {})
  }, [])

  const handleAddDepartment = async (data) => {
    const res = await fetch("/api/departments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    })

    if (res.ok) {
      const newDept = await res.json()
      setDepartments((prev) => [...prev, newDept])
    }
  }

  return (
    <div className="settings-page">
      <h1 className="list-title">Settings</h1>

      {/* Tabs */}
      <div className="tabs">
        <TabButton active={tab === "courses"} onClick={() => setTab("courses")}>
          Courses
        </TabButton>
        <TabButton
          active={tab === "department"}
          onClick={() => setTab("department")}
        >
          Department
        </TabButton>
        <TabButton active={tab === "year"} onClick={() => setTab("year")}>
          Academic Year
        </TabButton>
      </div>

      {/* Toolbar (common buttons) */}
      <div className="tab-toolbar">
        <button type="button" className="btn-secondary">
          Archive
        </button>
        {tab === "courses" && (
          <button type="button" className="btn-primary">
            + Add Courses
          </button>
        )}
        {tab === "year" && (
          <button type="button" className="btn-primary">
            + Add Academic Year
          </button>
        )}
      </div>

      {/* Active Tab Content */}
      {tab === "courses" && <CoursesTab />}
      {tab === "department" && (
        <DepartmentsTab
          departments={departments}
          onAddDepartment={handleAddDepartment}
        />
      )}
      {tab === "year" && <AcademicYearTab />}
    </div>
  )
}

export default Settings
