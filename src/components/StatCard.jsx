import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
export default function StatCard({ label, value, change, icon: Icon, tone = 'blue', down = false, note }) {
  return <article className="stat-card"><div className="stat-top"><span>{label}</span><span className={`stat-icon ${tone}`}><Icon size={17} strokeWidth={1.9} /></span></div><div className="stat-number">{value}</div><div className="stat-bottom"><span className={`stat-change ${down ? 'down' : ''}`}>{down ? <ArrowDownRight size={13} /> : <ArrowUpRight size={13} />}{change}</span><span>{note || 'vs. last month'}</span></div></article>;
}
