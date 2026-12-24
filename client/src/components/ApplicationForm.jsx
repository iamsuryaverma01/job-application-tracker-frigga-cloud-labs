import React, { useState } from 'react';
import { Icon } from '../icons.jsx';

export const statuses = ['Applied', 'Interview', 'Selected', 'Rejected'];
const jobTypes = ['Full-time', 'Part-time', 'Internship', 'Contract'];

function today() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export default function ApplicationForm({ application, onClose, onSave }) {
  const [form, setForm] = useState(() => ({
    companyName: application?.companyName || '',
    jobRole: application?.jobRole || '',
    location: application?.location || '',
    applicationDate: application?.applicationDate?.slice(0, 10) || today(),
    jobType: application?.jobType || 'Full-time',
    status: application?.status || 'Applied'
  }));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }
  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onSave({ ...form, companyName: form.companyName.trim(), jobRole: form.jobRole.trim(), location: form.location.trim() });
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }
  return <div className="overlay" onMouseDown={event => { if (event.target === event.currentTarget && !saving) onClose(); }}>
    <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="form-title">
      <div className="dialog-heading">
        <div><p className="eyebrow">APPLICATION DETAILS</p><h2 id="form-title">{application ? 'Edit application' : 'Add an application'}</h2></div>
        <button className="icon-button" type="button" onClick={onClose} disabled={saving} aria-label="Close form"><Icon name="close"/></button>
      </div>
      <p className="dialog-description">Enter the details of your job application.</p>
      <form onSubmit={submit}>
        <div className="form-grid">
          <label>Company name<input name="companyName" value={form.companyName} onChange={change} placeholder="e.g. Acme Studio" required maxLength={120} pattern=".*\S.*" autoFocus /></label>
          <label>Job role<input name="jobRole" value={form.jobRole} onChange={change} placeholder="e.g. Frontend Developer" required maxLength={120} pattern=".*\S.*" /></label>
          <label>Location<input name="location" value={form.location} onChange={change} placeholder="e.g. Remote" required maxLength={120} pattern=".*\S.*" /></label>
          <label>Application date<input name="applicationDate" type="date" value={form.applicationDate} onChange={change} required /></label>
          <label>Job type<select name="jobType" value={form.jobType} onChange={change}>{jobTypes.map(type => <option key={type}>{type}</option>)}</select></label>
          <label>Status<select name="status" value={form.status} onChange={change}>{statuses.map(status => <option key={status}>{status}</option>)}</select></label>
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="dialog-actions"><button type="button" className="button secondary" onClick={onClose} disabled={saving}>Cancel</button><button className="button primary" disabled={saving}>{saving ? 'Saving…' : application ? 'Save changes' : 'Save application'}</button></div>
      </form>
    </section>
  </div>;
}
