import React from 'react'

function ListToolbar({ title, onCreate, onArchive, filters }) {
  return (
    <div className="list-toolbar">
      <h1 className="list-title">{title}</h1>
      <div className="toolbar-actions">
        <div className="toolbar-search">
          <input type="text" placeholder="Search here..." />
          <button type="button" className="btn-secondary" onClick={onArchive}>Archive</button>
        </div>
        <div className="toolbar-filters">
          {filters}
        </div>
        <button type="button" className="btn-primary" onClick={onCreate}>+ New</button>
      </div>
    </div>
  )
}

function ListTable({ columns, rows, renderActions }) {
  return (
    <div className="list-table">
      <div className="table-head">
        {columns.map((col) => (
          <div key={col.key} className="th">{col.label}</div>
        ))}
        <div className="th th-actions">Action</div>
      </div>
      <div className="table-body">
        {(rows || []).map((row) => (
          <div key={row.id || JSON.stringify(row)} className="tr">
            {columns.map((col) => (
              <div key={col.key} className="td">{row[col.key]}</div>
            ))}
            <div className="td td-actions">{renderActions ? renderActions(row) : null}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Pagination({ page, pages, onPageChange }) {
  return (
    <div className="pagination">
      <button type="button" onClick={() => onPageChange(Math.max(1, page - 1))}>{'<'}</button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <button key={p} type="button" className={p === page ? 'active' : ''} onClick={() => onPageChange(p)}>{p}</button>
      ))}
      <button type="button" onClick={() => onPageChange(Math.min(pages, page + 1))}>{'>'}</button>
    </div>
  )
}

function ReuseablitiyUI({
  title,
  columns,
  rows,
  page = 1,
  pages = 1,
  onPageChange = () => {},
  onCreate = () => {},
  onArchive = () => {},
  filters = null,
  renderActions,
}) {
  return (
    <div className="list-page">
      <ListToolbar title={title} onCreate={onCreate} onArchive={onArchive} filters={filters} />
      <div className="list-card">
        <ListTable columns={columns} rows={rows} renderActions={renderActions} />
        <Pagination page={page} pages={pages} onPageChange={onPageChange} />
      </div>
    </div>
  )
}

export default ReuseablitiyUI


