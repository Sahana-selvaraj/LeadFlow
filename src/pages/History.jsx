import { useMemo, useState } from 'react';
import { Search, Download, ChevronDown, ArrowUpDown, MoreHorizontal, MailOpen, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { Avatar } from '../components/LeadsTable.jsx';

function exportHistory(records) {
  const columns = ['Company name', 'Email address', 'Sent date', 'Campaign name', 'Delivery status'];
  const csvRows = [columns, ...records.map(record => [record.company, record.email, record.date, record.campaign, record.status])];
  const csv = csvRows.map(row => row.map(value => `"${String(value ?? '').replaceAll('"', '""')}"`).join(',')).join('\r\n');
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'email-history.csv';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function History({ rows }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All statuses');
  const data = useMemo(() => rows.filter(row =>
    (row.company + row.email + row.campaign).toLowerCase().includes(query.toLowerCase()) &&
    (status === 'All statuses' || row.status === status)
  ), [rows, query, status]);
  const counts = {
    Delivered: rows.filter(row => row.status === 'Delivered').length,
    Opened: rows.filter(row => row.status === 'Opened').length,
    Bounced: rows.filter(row => row.status === 'Bounced').length,
  };

  return <div className="page-content">
    <div className="history-stats">
      <div className="history-stat"><span className="history-stat-icon blue"><Send size={16} /></span><div><strong>{rows.length.toLocaleString()}</strong><small>Total sent</small></div><span className="history-stat-note">all time</span></div>
      <div className="history-stat"><span className="history-stat-icon green"><CheckCircle2 size={16} /></span><div><strong>{counts.Delivered.toLocaleString()}</strong><small>Delivered</small></div><span className="history-stat-note">successfully sent</span></div>
      <div className="history-stat"><span className="history-stat-icon violet"><MailOpen size={16} /></span><div><strong>{counts.Opened.toLocaleString()}</strong><small>Opened</small></div><span className="history-stat-note">engaged contacts</span></div>
      <div className="history-stat"><span className="history-stat-icon red"><AlertCircle size={16} /></span><div><strong>{counts.Bounced.toLocaleString()}</strong><small>Bounced</small></div><span className="history-stat-note">needs attention</span></div>
    </div>
    <section className="panel history-panel">
      <div className="panel-head"><div><h2>All email activity <span className="result-count">{data.length}</span></h2><p>Monitor sent emails and delivery outcomes</p></div><button className="secondary-button" onClick={() => exportHistory(data)}><Download size={14} /> Export history</button></div>
      <div className="table-toolbar"><label className="table-search"><Search size={15} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by company or email..." /></label><select value={status} onChange={event => setStatus(event.target.value)}><option>All statuses</option><option>Delivered</option><option>Opened</option><option>Bounced</option></select><button className="filter-button">Last 30 days <ChevronDown size={14} /></button></div>
      <div className="table-scroll"><table className="leads-table history-table"><thead><tr><th>COMPANY <ArrowUpDown size={12} /></th><th>EMAIL ADDRESS</th><th>SENT DATE <ArrowUpDown size={12} /></th><th>CAMPAIGN NAME</th><th>DELIVERY STATUS</th><th /></tr></thead><tbody>{data.map(row => <tr key={row.id}><td><div className="company-cell"><Avatar initials={row.initials} color={row.color} /><strong>{row.company}</strong></div></td><td>{row.email}</td><td>{row.date}</td><td><span className="campaign-name-cell"><span />{row.campaign}</span></td><td><span className={`status-pill ${row.status.toLowerCase()}`}><i />{row.status}</span></td><td><button className="more-button"><MoreHorizontal size={17} /></button></td></tr>)}</tbody></table>{!data.length && <div className="empty-state">No email activity matches your search.</div>}</div>
      <div className="table-pagination"><span>Showing <b>{data.length ? `1–${data.length}` : '0'}</b> of <b>{rows.length}</b> emails</span><div><button disabled>Previous</button><button className="current-page">1</button><button disabled>Next</button></div></div>
    </section>
  </div>;
}
