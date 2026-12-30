import { useMemo, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import Overview from './pages/Overview.jsx';
import Discovery from './pages/Discovery.jsx';
import Leads from './pages/Leads.jsx';
import Campaign from './pages/Campaign.jsx';
import History from './pages/History.jsx';
import { leads as seedLeads, history as seedHistory } from './data/sampleData.js';

export default function App() {
  const [page, setPage] = useState('overview');
  const [range, setRange] = useState('Last 30 days');
  const [leads, setLeads] = useState(seedLeads);
  const [emails, setEmails] = useState(seedHistory);
  const onImport = values => setLeads(current => [...values, ...current.filter(existing => !values.some(value => value.email && existing.email === value.email))]);
  const onSend = campaign => { const now = new Date(); const formatted = now.toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'}); const recent = leads.slice(0,3).map((lead,i)=>({id:Date.now()+i,company:lead.company,email:lead.email,date:formatted,campaign:campaign.name,status:i===1?'Opened':'Delivered',initials:lead.initials,color:lead.color})); setEmails(current=>[...recent,...current]); };
  const view = useMemo(() => ({ overview: <Overview setPage={setPage} range={range} leadsData={leads} emailsData={emails} />, discovery: <Discovery onImport={onImport} setPage={setPage} />, leads: <Leads rows={leads} setRows={setLeads} setPage={setPage} />, campaign: <Campaign onSend={onSend} />, history: <History rows={emails} /> })[page], [page, leads, emails, range]);
  return <div className="app-shell"><Sidebar page={page} setPage={setPage} /><main className="main-area"><Header page={page} range={range} setRange={setRange} /><div className="main-body">{view}<footer className="app-footer"><span>© 2024 Leadflow</span><span>Built for better business connections <i>✦</i></span><a href="#help">Help center</a></footer></div></main></div>;
}
