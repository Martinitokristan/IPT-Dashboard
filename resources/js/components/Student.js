import React from 'react'
import ReuseablitiyUI from './ReuseablitiyUI'

function Student() {
  const columns = [
    { key: 'name', label: 'Student Name' },
    { key: 'department', label: 'Department' },
    { key: 'status', label: 'Status' },
  ]

  return (
    <ReuseablitiyUI
      title="Students"
      columns={columns}
      rows={[]}
      page={1}
      pages={1}
      filters={(
        <>
          <select defaultValue="all-course"><option value="all-course">All Course</option></select>
          <select defaultValue="all-dept"><option value="all-dept">All Department</option></select>
        </>
      )}
      renderActions={() => (
        <>
          <button type="button" className="btn-light">Edit</button>
          <button type="button" className="btn-success">Archive</button>
        </>
      )}
    />
  )
}

export default Student


