import React, { useEffect, useMemo, useState } from 'react';
import { api } from './api.js';
import { Icon } from './icons.jsx';
import ApplicationForm, { statuses } from './components/ApplicationForm.jsx';
import ApplicationTable from './components/ApplicationTable.jsx';

const statIcons = { Total: 'briefcase', Applied: 'list', Interview: 'chat', Selected: 'check', Rejected: 'xcircle' };
const emptyStats = { total: 0, byStatus: { Applied: 0, Interview: 0, Selected: 0, Rejected: 0 } };

export default function App() {
  const [page, setPage] = useState('Dashboard');
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(emptyStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  async function refresh() {
    const [items, summary] = await Promise.all([api.list(), api.stats()]);
    setApplications(items);
    setStats(summary);
    setError('');
  }
  async function load() {
    setLoading(true);
    try { await refresh(); }
    catch { setError('Could not load applications. Make sure the API and MongoDB are running.'); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return applications.filter(item => (!status || item.status === status) &&
      (!term || item.companyName.toLowerCase().includes(term) || item.jobRole.toLowerCase().includes(term)));
  }, [applications, search, status]);

  async function save(data) {
    if (form.application) await api.update(form.application._id, data);
    else await api.create(data);
    try { await refresh(); }
    catch { setError('Saved, but the list could not refresh. Please retry.'); }
  }
  async function remove() {
    setBusy(true);
    setDeleteError('');
    try {
      await api.remove(deleting._id);
      setDeleting(null);
      try { await refresh(); } catch { setError('Deleted, but the list could not refresh. Please retry.'); }
    } catch (err) { setDeleteError(err.message); }
    finally { setBusy(false); }
  }
  function navigate(next) {
    setPage(next);
    setSearch('');
    setStatus('');
  }
  const add = () => setForm({ application: null });
  const tableProps = {
    onEdit: application => setForm({ application }),
    onDelete: application => { setDeleteError(''); setDeleting(application); },
    onAdd: add
  };
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark"><Icon name="briefcase" size={23}/></span><span>JobTracker<small>APPLICATION WORKSPACE</small></span></div>
      <p className="nav-label">WORKSPACE</p>
      <nav aria-label="Main navigation">
        {['Dashboard', 'Applications'].map(item => <button key={item} className={`nav-item ${page === item ? 'active' : ''}`} onClick={() => navigate(item)} aria-current={page === item ? 'page' : undefined}><Icon name={item === 'Dashboard' ? 'grid' : 'list'} size={19}/>{item}</button>)}
      </nav>
      <div className="sidebar-footer"><span className="footer-mark"><Icon name="briefcase" size={16}/></span><span>Job Application Tracker<small>Personal workspace</small></span></div>
    </aside>
    <main className="main">
      <div className="topbar"><span>Workspace <span className="crumb-divider">/</span> <strong>{page}</strong></span><span className="top-date"><Icon name="calendar" size={16}/>{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span></div>
      <div className="content">
        {page === 'Dashboard' ? <>
          <section className="hero">
            <div className="hero-art" aria-hidden="true"><svg viewBox="0 0 280 180" fill="none">{[0, 1, 2, 3, 4, 5, 6].map(i => <rect key={i} x={42 + i * 10} y={25 + i * 10} width={180 - i * 20} height={130 - i * 20} rx="12" transform="rotate(-18 140 90)" stroke="currentColor" strokeWidth="1.4"/>)}</svg></div>
            <div className="hero-copy"><p className="eyebrow">YOUR WORKSPACE</p><h1>Application overview</h1><p>Keep track of your job search, from first application to final decision.</p><button className="button hero-button" onClick={add}><Icon name="plus" size={18}/> Add application</button></div>
          </section>
          <section className="stats-section" aria-label="Application statistics">
            <div className="section-heading"><div><p className="eyebrow">AT A GLANCE</p><h2>Application stats</h2></div></div>
            <div className="stats-grid">{['Total', ...statuses].map(name => <div key={name} className={`stat-card stat-${name.toLowerCase()}`}><span className="stat-icon"><Icon name={statIcons[name]} size={19}/></span><strong>{loading || error ? '—' : name === 'Total' ? stats.total : stats.byStatus[name]}</strong><span className="stat-label">{name === 'Total' ? 'Total applications' : name}</span></div>)}</div>
          </section>
          <section className="panel">
            <div className="panel-heading"><div><p className="eyebrow">YOUR ACTIVITY</p><h2>Recent applications</h2></div><button className="text-button" onClick={() => navigate('Applications')}>View all <Icon name="arrow" size={17}/></button></div>
            {loading ? <p className="loading">Loading applications…</p> : !error && <ApplicationTable applications={applications.slice(0, 5)} {...tableProps}/>}
          </section>
        </> : <>
          <div className="page-heading"><div><p className="eyebrow">YOUR WORKSPACE</p><h1>Applications</h1><p>Manage and review your job applications.</p></div><button className="button primary" onClick={add}><Icon name="plus" size={18}/> Add application</button></div>
          <section className="panel">
            <div className="filters"><label className="search-box"><Icon name="search" size={19}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company or role" aria-label="Search company or role"/></label><select value={status} onChange={e => setStatus(e.target.value)} aria-label="Filter by status"><option value="">All statuses</option>{statuses.map(s => <option key={s}>{s}</option>)}</select></div>
            {loading ? <p className="loading">Loading applications…</p> : !error && <ApplicationTable applications={filtered} filtered={Boolean(search.trim() || status)} {...tableProps}/>}
          </section>
        </>}
        {error && <div className="error-banner" role="alert"><span>{error}</span><button className="button secondary" onClick={load}>Retry</button></div>}
      </div>
    </main>
    {form && <ApplicationForm application={form.application} onClose={() => setForm(null)} onSave={save}/>}
    {deleting && <div className="overlay"><section className="dialog confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="delete-title">
      <div className="dialog-heading"><h2 id="delete-title">Delete application?</h2><button className="icon-button" onClick={() => setDeleting(null)} disabled={busy} aria-label="Close"><Icon name="close"/></button></div>
      <p className="dialog-description">Remove the application for {deleting.companyName}? This cannot be undone.</p>
      {deleteError && <p className="error" role="alert">{deleteError}</p>}
      <div className="dialog-actions"><button className="button secondary" disabled={busy} onClick={() => setDeleting(null)}>Cancel</button><button className="button destructive" disabled={busy} onClick={remove}>{busy ? 'Deleting…' : 'Delete application'}</button></div>
    </section></div>}
  </div>;
}
