import { LayoutDashboard, Search, UsersRound, Send, Clock3, ChevronDown, Plus, Sparkles } from 'lucide-react';

const nav = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard }, { id: 'discovery', label: 'Buyer discovery', icon: Search },
  { id: 'leads', label: 'Leads management', icon: UsersRound, count: '2.4k' }, { id: 'campaign', label: 'Outreach campaign', icon: Send },
  { id: 'history', label: 'Email history', icon: Clock3 },
];

export default function Sidebar({ page, setPage }) {
  return <aside className="sidebar">
    <a className="brand" href="#overview" onClick={() => setPage('overview')}><span className="brand-mark"><span /></span><span>leadflow<span className="brand-dot">.</span></span></a>
    <button className="workspace-switch"><span className="workspace-avatar">A</span><span className="workspace-copy"><strong>Acme Industries</strong><small>Growth workspace</small></span><ChevronDown size={15} /></button>
    <div className="nav-label">WORKSPACE</div>
    <nav className="nav-list">{nav.map(({ id, label, icon: Icon, count }) => <button key={id} onClick={() => setPage(id)} className={`nav-item ${page === id ? 'active' : ''}`}><Icon size={18} strokeWidth={1.8} /><span>{label}</span>{count && <span className="nav-count">{count}</span>}</button>)}</nav>
    <div className="sidebar-bottom">
      <div className="sidebar-promo"><span className="promo-icon"><Sparkles size={17} /></span><strong>Find your next<br />best buyer.</strong><p>Unlock more verified leads with AI discovery.</p><button onClick={() => setPage('discovery')}>Explore discovery <span>→</span></button><span className="promo-orb" /></div>
      <div className="user-profile"><div className="profile-avatar">SS<span /></div><div className="profile-copy"><strong>Sahana S</strong><small>Admin</small></div><button className="more-button">•••</button></div>
    </div>
  </aside>;
}
