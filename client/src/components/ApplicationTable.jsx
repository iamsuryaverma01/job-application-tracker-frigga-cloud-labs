import React from 'react';
import { Icon } from '../icons.jsx';

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export default function ApplicationTable({ applications, onEdit, onDelete, onAdd, filtered }) {
  if (!applications.length) return <div className="empty-state">
    <div className="empty-icon"><Icon name={filtered ? 'search' : 'briefcase'} size={28}/></div>
    <h3>{filtered ? 'No matching applications' : 'No applications yet'}</h3>
    <p>{filtered ? 'Try a different search or status filter.' : 'Add your first application to start tracking your progress.'}</p>
    {!filtered && <button className="button primary" onClick={onAdd}><Icon name="plus" size={17}/> Add application</button>}
  </div>;
  return <div className="table-wrap"><table>
    <thead><tr><th>Company / Role</th><th>Location</th><th>Date applied</th><th>Job type</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
    <tbody>{applications.map(item => <tr key={item._id}>
      <td><div className="company-cell"><span className="company-avatar">{item.companyName.slice(0, 1).toUpperCase()}</span><span><strong>{item.companyName}</strong><small>{item.jobRole}</small></span></div></td>
      <td>{item.location}</td><td className="nowrap">{formatDate(item.applicationDate)}</td><td className="nowrap">{item.jobType}</td>
      <td><span className={`badge ${item.status.toLowerCase()}`}><i/>{item.status}</span></td>
      <td><div className="row-actions"><button className="icon-button" onClick={() => onEdit(item)} aria-label={`Edit ${item.companyName}`} title="Edit"><Icon name="edit" size={17}/></button><button className="icon-button danger" onClick={() => onDelete(item)} aria-label={`Delete ${item.companyName}`} title="Delete"><Icon name="trash" size={17}/></button></div></td>
    </tr>)}</tbody>
  </table></div>;
}
