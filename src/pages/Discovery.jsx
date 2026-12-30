import { useMemo, useRef, useState } from 'react';
import { Search, Upload, FileSpreadsheet, X, Sparkles, ArrowRight, SlidersHorizontal, CheckCircle2 } from 'lucide-react';
import { leads as sampleLeads } from '../data/sampleData.js';

const uniqueSorted = values => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));

export default function Discovery({ onImport, setPage }) {
  const [keyword, setKeyword] = useState('');
  const [country, setCountry] = useState('');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [source, setSource] = useState('');
  const [found, setFound] = useState(false);
  const [fileName, setFileName] = useState('');
  const [imported, setImported] = useState([]);
  const fileRef = useRef(null);

  const countries = useMemo(() => uniqueSorted(sampleLeads.map(lead => lead.country)), []);
  const states = useMemo(() => uniqueSorted(sampleLeads.filter(lead => !country || lead.country === country).map(lead => lead.state)), [country]);
  const cities = useMemo(() => uniqueSorted(sampleLeads.filter(lead => (!country || lead.country === country) && (!state || lead.state === state)).map(lead => lead.city)), [country, state]);
  const sources = useMemo(() => uniqueSorted(sampleLeads.map(lead => lead.source)), []);

  const shown = useMemo(() => {
    const terms = keyword.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return sampleLeads.filter(lead => {
      const corpus = [lead.company, lead.email, lead.phone, lead.location, lead.country, lead.state, lead.city, lead.source, lead.category, ...(lead.products || [])].join(' ').toLowerCase();
      return terms.every(term => corpus.includes(term)) &&
        (!country || lead.country === country) &&
        (!state || lead.state === state) &&
        (!city || lead.city === city) &&
        (!source || lead.source === source);
    });
  }, [keyword, country, state, city, source]);

  const upload = file => {
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const lines = String(reader.result).split(/\r?\n/).filter(Boolean);
      const data = lines.slice(1).map((line, index) => {
        const cells = line.split(',').map(value => value.trim().replace(/^"|"$/g, ''));
        const company = cells[0] || 'Imported company';
        return {
          id: Date.now() + index,
          company,
          email: cells[1] || '',
          phone: cells[2] || '—',
          location: cells[3] || '—',
          category: 'Unclassified',
          validation: 'Review',
          initials: company.split(/\s+/).slice(0, 2).map(value => value[0]).join('').toUpperCase(),
          color: 'teal',
        };
      });
      setImported(data);
      onImport(data);
    };
    reader.readAsText(file);
  };

  return <div className="page-content discovery-content">
    <div className="discovery-hero">
      <div className="hero-copy">
        <span className="hero-label"><Sparkles size={13} /> AI POWERED PROSPECTING</span>
        <h2>Meet your next<br />great customer.</h2>
        <p>Search millions of business profiles and discover the right buyers for your products.</p>
        <div className="hero-statline"><div><strong>12M+</strong><small>business profiles</small></div><span /><div><strong>98%</strong><small>email accuracy</small></div><span /><div><strong>40+</strong><small>data points</small></div></div>
      </div>
      <div className="hero-art"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-globe"><span className="globe-grid" /><span className="globe-dot dot-one" /><span className="globe-dot dot-two" /><span className="globe-dot dot-three" /><span className="globe-spark">✦</span></div><div className="floating-card float-one"><i>↗</i><span><b>+286 leads</b><small>this week</small></span></div><div className="floating-card float-two"><span className="mini-avatars">A M J</span><span><b>Verified buyers</b><small>matched to you</small></span></div></div>
    </div>

    <section className="panel search-panel">
      <div className="search-panel-head"><div><h2>Build your search</h2><p>Set your ideal buyer profile to get the best matches.</p></div><span className="step-chip"><span>01</span> SEARCH CRITERIA</span></div>
      <div className="search-fields">
        <label className="field wide"><span>PRODUCT OR KEYWORD</span><div className="input-wrap"><Search size={16} /><input value={keyword} onChange={event => setKeyword(event.target.value)} placeholder="e.g. industrial valves, organic cotton..." /></div></label>
        <label className="field"><span>COUNTRY</span><select value={country} onChange={event => { setCountry(event.target.value); setState(''); setCity(''); }}><option value="">All countries</option>{countries.map(option => <option key={option}>{option}</option>)}</select></label>
        <label className="field"><span>STATE / REGION</span><select value={state} onChange={event => { setState(event.target.value); setCity(''); }}><option value="">All states &amp; regions</option>{states.map(option => <option key={option}>{option}</option>)}</select></label>
        <label className="field"><span>CITY</span><select value={city} onChange={event => setCity(event.target.value)}><option value="">All cities</option>{cities.map(option => <option key={option}>{option}</option>)}</select></label>
        <label className="field"><span>DATA SOURCE</span><select value={source} onChange={event => setSource(event.target.value)}><option value="">All sources</option>{sources.map(option => <option key={option}>{option}</option>)}</select></label>
      </div>
      <div className="search-panel-foot"><span><i /> Search includes verified business contacts only</span><button className="primary-button search-submit" onClick={() => setFound(true)}><Search size={16} /> Find matching buyers <ArrowRight size={15} /></button></div>
    </section>

    <section className="panel upload-panel"><div className="upload-icon"><FileSpreadsheet size={19} /></div><div className="upload-copy"><h3>Have a list already?</h3><p>Upload a CSV and we’ll enrich and validate your contacts.</p></div>{fileName && <span className="file-name"><CheckCircle2 size={14} />{fileName}<button onClick={() => { setFileName(''); setImported([]); }}><X size={13} /></button></span>}<input ref={fileRef} type="file" accept=".csv,text/csv" hidden onChange={event => upload(event.target.files?.[0])} /><button className="secondary-button" onClick={() => fileRef.current?.click()}><Upload size={15} /> Upload CSV</button><span className="upload-hint">CSV up to 10 MB</span></section>

    {found && <section className="panel result-panel"><div className="panel-head"><div><h2>Buyer matches <span className="result-count">{shown.length}</span></h2><p>Profiles matching your search criteria</p></div><button className="secondary-button" onClick={() => setPage('leads')}><SlidersHorizontal size={14} /> Manage leads</button></div>{shown.length ? <div className="match-grid">{shown.map(lead => <article className="match-card" key={lead.id}><span className="match-check"><CheckCircle2 size={15} /> {lead.source}</span><h3>{lead.company}</h3><p>{lead.location} · {lead.category}</p><div className="match-email">{lead.email}</div><button onClick={() => { onImport([lead]); setPage('leads'); }}>Add to leads <ArrowRight size={13} /></button></article>)}</div> : <div className="empty-state">No sample matches for these filters. Try a broader keyword or location.</div>}</section>}
    {imported.length > 0 && <div className="import-success"><CheckCircle2 size={16} /> Imported {imported.length} contacts from {fileName}.</div>}
  </div>;
}
