import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, SlidersHorizontal, Download, Plus, Sparkles, CheckCircle2, X } from 'lucide-react';
import LeadsTable from '../components/LeadsTable.jsx';

const uniqueSorted = values => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));

export default function Leads({ rows, setRows, setPage }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All categories');
  const [location, setLocation] = useState('All locations');
  const [status, setStatus] = useState('All statuses');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [toast, setToast] = useState('');
  const filterRef = useRef(null);
  const locations = useMemo(() => uniqueSorted(rows.map(row => row.location)), [rows]);
  const statuses = useMemo(() => uniqueSorted(rows.map(row => row.validation)), [rows]);
  const activeFilters = Number(location !== 'All locations') + Number(status !== 'All statuses');
  useEffect(() => {
    const closeOnOutsideClick = event => {
      if (filterRef.current && !filterRef.current.contains(event.target)) setFiltersOpen(false);
    };
    const closeOnEscape = event => {
      if (event.key === 'Escape') setFiltersOpen(false);
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);
  const filtered = useMemo(() => rows.filter(row =>
    (row.company + row.email + row.location).toLowerCase().includes(query.toLowerCase()) &&
    (category === 'All categories' || row.category === category) &&
    (location === 'All locations' || row.location === location) &&
    (status === 'All statuses' || row.validation === status)
  ), [rows, query, category, location, status]);

  const clearFilters = () => {
    setQuery('');
    setCategory('All categories');
    setLocation('All locations');
    setStatus('All statuses');
  };
  const classify = id => {
    setRows(current => current.map(row => row.id === id ? { ...row, category: 'Verified buyer' } : row));
    setToast('AI classification complete');
    setTimeout(() => setToast(''), 2600);
  };
  const exportCsv = () => {
    const csv = ['Company,Email,Phone,Location,Category,Status', ...rows.map(row => [row.company, row.email, row.phone, row.location, row.category, row.validation].join(','))].join('\n');
    const anchor = document.createElement('a');
    anchor.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    anchor.download = 'leads.csv';
    anchor.click();
    URL.revokeObjectURL(anchor.href);
  };

  return <div className="page-content">
    <div className="lead-summary-strip"><div><strong>{rows.length.toLocaleString()}</strong><span>Total leads</span></div><div><strong>{rows.filter(row => row.validation === 'Valid').length.toLocaleString()}</strong><span>Valid emails</span></div><div><strong>{rows.filter(row => row.category === 'Verified buyer').length.toLocaleString()}</strong><span>Verified buyers</span></div><div className="lead-strip-note"><Sparkles size={15} /> AI can classify your leads by buyer intent.</div></div>
    <section className="panel leads-main-panel">
      <div className="panel-head leads-panel-heading"><div><h2>All leads <span className="result-count">{filtered.length}</span></h2><p>Manage and enrich your business contacts</p></div><div className="panel-actions"><button className="secondary-button" onClick={exportCsv}><Download size={14} /> Export</button><button className="primary-button" onClick={() => setPage('discovery')}><Plus size={15} /> Add leads</button></div></div>
      <div className="table-toolbar">
        <label className="table-search"><Search size={15} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search leads..." /></label>
        <select value={category} onChange={event => setCategory(event.target.value)}><option>All categories</option><option>Verified buyer</option><option>Distributor</option><option>Manufacturer</option><option>Unclassified</option></select>
        <div className="leads-filter-wrap" ref={filterRef}>
          <button className="filter-button" aria-expanded={filtersOpen} onClick={() => setFiltersOpen(open => !open)}><SlidersHorizontal size={14} /> Filters{activeFilters > 0 && <span className="filter-count">{activeFilters}</span>}</button>
          {filtersOpen && <div className="leads-filter-popover"><div className="filter-popover-head"><strong>Filter leads</strong><button onClick={clearFilters}>Clear all</button></div><label><span>LOCATION</span><select value={location} onChange={event => setLocation(event.target.value)}><option>All locations</option>{locations.map(value => <option key={value}>{value}</option>)}</select></label><label><span>EMAIL STATUS</span><select value={status} onChange={event => setStatus(event.target.value)}><option>All statuses</option>{statuses.map(value => <option key={value}>{value}</option>)}</select></label><div className="filter-popover-foot">Showing {filtered.length} of {rows.length} leads</div></div>}
        </div>
        <button className="classify-button" onClick={() => { setRows(current => current.map(row => ({ ...row, category: 'Verified buyer' }))); setToast('AI classified all leads'); setTimeout(() => setToast(''), 2600); }}><Sparkles size={14} /> AI classify all</button>
      </div>
      <LeadsTable rows={filtered} onClassify={classify} />
      <div className="table-pagination"><span>Showing <b>{filtered.length ? 1 : 0}–{filtered.length}</b> of <b>{rows.length}</b> leads</span><div><button disabled>Previous</button><button className="current-page">1</button><button disabled>Next</button></div></div>
    </section>
    {toast && <div className="toast"><CheckCircle2 size={16} /> {toast}<button onClick={() => setToast('')}><X size={14} /></button></div>}
  </div>;
}
