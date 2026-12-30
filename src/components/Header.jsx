import { useState } from 'react';
import { Search, Bell, ChevronDown, Command, Check, ArrowRight } from 'lucide-react';
const titles = { overview: ['Overview', 'Here’s what’s happening with your leads today.'], discovery: ['Buyer discovery', 'Find and qualify high intent buyers for your business.'], leads: ['Leads management', 'Organize, validate, and qualify your best prospects.'], campaign: ['Outreach campaign', 'Create thoughtful outreach that starts conversations.'], history: ['Email history', 'Track delivery and engagement across your campaigns.'] };
export default function Header({ page, range, setRange }) {
  const [open, setOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const ranges = ['Last 30 days', 'Last 1 month', 'Last 3 months', 'Last 6 months', 'Last 1 year'];
  const notifications = [
    { title: 'Campaign delivered', detail: 'Q3 Supplier Introduction · 128 emails', time: '1 hr ago', tone: 'green' },
    { title: 'Email validation complete', detail: '38 of 42 addresses are valid', time: '3 hrs ago', tone: 'purple' },
    { title: 'New leads imported', detail: 'Industrial equipment · 34 contacts', time: 'Yesterday', tone: 'blue' },
  ];
  const [title, subtitle] = titles[page];
  return <header className="topbar"><div className="heading"><div className="eyebrow">WORKSPACE <span>/</span> {title.toUpperCase()}</div><h1>{title}</h1><p>{subtitle}</p></div><div className="header-tools"><label className="global-search"><Search size={16} /><input placeholder="Search anything..." /><kbd><Command size={11} /> K</kbd></label><div className="notification-wrap"><button className="icon-button notification" aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen(value => !value)}><Bell size={18} />{hasUnread && <i />}</button>{notificationsOpen && <section className="notification-popover"><div className="notification-head"><div><h2>Notifications</h2><p>Recent workspace updates</p></div><button onClick={() => setHasUnread(false)}>Mark all read</button></div><div className="notification-list">{notifications.map(item => <article className="notification-item" key={item.title}><span className={`notification-dot ${item.tone}`} /> <div><strong>{item.title}</strong><small>{item.detail}</small><time>{item.time}</time></div>{hasUnread && <i className="notification-unread" />}</article>)}</div><button className="notification-footer" onClick={() => setNotificationsOpen(false)}>Close <ArrowRight size={13} /></button></section>}</div><span className="tool-divider" /><div className="range-picker"><button className="date-picker" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(value => !value)}>{range}<ChevronDown size={14} /></button>{open && <div className="range-menu" role="listbox" aria-label="Date range">{ranges.map(option => <button key={option} role="option" aria-selected={range === option} onClick={() => { setRange(option); setOpen(false); }}>{option}{range === option && <Check size={14} />}</button>)}</div>}</div></div></header>;
}
