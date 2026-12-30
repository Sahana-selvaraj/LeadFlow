import { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { UsersRound, MailCheck, BadgeCheck, Send, ArrowUpRight, ArrowRight, Download, Plus, MapPin, MoreHorizontal, DownloadCloud, SendHorizontal, Check, Users, FileText, Archive, FileSpreadsheet, Code2, ChevronDown } from 'lucide-react';
import StatCard from '../components/StatCard.jsx';
import LeadsTable from '../components/LeadsTable.jsx';
import { activity, dashboardPeriods, leads, locations } from '../data/sampleData.js';
import { downloadReport } from '../utils/reportExport.js';

export default function Overview({ setPage, range, leadsData, emailsData }) {
  const [recent] = useState(leads.slice(0, 4));
  const [exportOpen, setExportOpen] = useState(false);
  const [exporting, setExporting] = useState('');
  const [exportError, setExportError] = useState('');
  const icons = { download: DownloadCloud, send: SendHorizontal, check: Check, users: Users };
  const report = dashboardPeriods[range] || dashboardPeriods['Last 30 days'];
  const chartLocations = locations.map((location, index) => ({ ...location, leads: report.locations[index] }));
  const chartTotal = report.locations.reduce((total, value) => total + value, 0).toLocaleString();
  const topLocation = chartLocations.reduce((top, entry) => entry.leads > top.leads ? entry : top).name;
  const exportOptions = [
    { format: 'pdf', label: 'PDF report', detail: 'Formatted overview and chart data', icon: FileText },
    { format: 'zip', label: 'ZIP bundle', detail: 'PDF, leads, history, and JSON', icon: Archive },
    { format: 'csv', label: 'CSV summary', detail: 'Metrics and location breakdown', icon: FileSpreadsheet },
    { format: 'json', label: 'JSON data', detail: 'Full report data and records', icon: Code2 },
  ];
  const exportFile = async format => {
    setExportOpen(false);
    setExportError('');
    setExporting(format);
    try {
      await downloadReport(format, range, leadsData, emailsData);
    } catch (error) {
      setExportError('The report could not be generated. Please try again.');
      console.error('Report export failed', error);
    } finally {
      setExporting('');
    }
  };

  return <div className="page-content">
    <div className="overview-actions">
      <span className="live-indicator"><i /> Your pipeline is looking good</span>
      <div>
        <div className="export-menu-wrap">
          <button className="secondary-button export-trigger" aria-haspopup="menu" aria-expanded={exportOpen} disabled={Boolean(exporting)} onClick={() => setExportOpen(value => !value)}>{exporting ? <span className="export-spinner" /> : <Download size={15} />}{exporting ? 'Preparing...' : 'Export report'}<ChevronDown size={13} /></button>
          {exportOpen && <div className="export-menu" role="menu">{exportOptions.map(option => { const Icon = option.icon; return <button key={option.format} role="menuitem" onClick={() => exportFile(option.format)}><span className={`export-format-icon ${option.format}`}><Icon size={15} /></span><span className="export-option-copy"><strong>{option.label}</strong><small>{option.detail}</small></span></button>; })}</div>}
        </div>
        <button className="primary-button" onClick={() => setPage('discovery')}><Plus size={16} /> Find new leads</button>
      </div>
    </div>
    {exportError && <div className="export-error" role="alert">{exportError}</div>}

    <div className="stats-grid">
      <StatCard label="Total leads found" value={report.leads} change={report.growth[0]} icon={UsersRound} tone="blue" note={`vs. prior ${range.toLowerCase()}`} />
      <StatCard label="Valid emails" value={report.valid} change={report.growth[1]} icon={MailCheck} tone="green" note={`vs. prior ${range.toLowerCase()}`} />
      <StatCard label="B2B verified buyers" value={report.buyers} change={report.growth[2]} icon={BadgeCheck} tone="violet" note={`vs. prior ${range.toLowerCase()}`} />
      <StatCard label="Emails sent" value={report.sent} change={report.growth[3]} icon={Send} tone="amber" down note={`vs. prior ${range.toLowerCase()}`} />
    </div>

    <div className="dashboard-grid">
      <section className="panel chart-panel">
        <div className="panel-head">
          <div><h2>Leads by location</h2><p>Buyer leads across your target markets</p></div>
          <span className="chart-range">{range}</span>
        </div>
        <div className="chart-summary"><strong>{chartTotal}</strong><span>leads in selected period <i><ArrowUpRight size={12} /> {report.growth[0]}</i></span></div>
        <div className="location-chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartLocations} margin={{ top: 8, right: 5, left: -25, bottom: 0 }} barCategoryGap="35%">
              <CartesianGrid vertical={false} stroke="#edf0f5" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#858da1', fontSize: 11 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#a0a7b6', fontSize: 10 }} tickCount={5} />
              <Tooltip cursor={{ fill: '#f6f8fc' }} contentStyle={{ border: '1px solid #edf0f5', borderRadius: 10, boxShadow: '0 8px 24px #18325a12' }} />
              <Bar dataKey="leads" radius={[5, 5, 0, 0]}>{chartLocations.map((entry, index) => <Cell key={index} fill={entry.fill} />)}</Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-footer"><span><MapPin size={14} /> Top location: <b>{topLocation}</b></span><button onClick={() => setPage('leads')}>View all locations <ArrowRight size={13} /></button></div>
      </section>

      <section className="panel activity-panel">
        <div className="panel-head"><div><h2>Recent activity</h2><p>Latest updates across your workspace</p></div><button className="more-button"><MoreHorizontal size={19} /></button></div>
        <div className="activity-list">{activity.map(item => { const Icon = icons[item.icon]; return <div className="activity-item" key={item.title}><span className={`activity-icon ${item.tone}`}><Icon size={15} /></span><div className="activity-copy"><strong>{item.title}</strong><small>{item.detail}</small></div><time>{item.time}</time></div>; })}</div>
        <button className="activity-link" onClick={() => setPage('history')}>View all activity <ArrowRight size={14} /></button>
      </section>
    </div>

    <section className="panel recent-panel">
      <div className="panel-head"><div><h2>Recently added leads</h2><p>Your newest prospects, ready for outreach</p></div><button className="text-button" onClick={() => setPage('leads')}>View all leads <ArrowRight size={14} /></button></div>
      <LeadsTable rows={recent} compact onClassify={() => {}} />
    </section>
  </div>;
}
