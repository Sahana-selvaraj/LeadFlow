import { useRef, useState } from 'react';
import { Paperclip, Send, Eye, Sparkles, X, CheckCircle2, ChevronDown, UsersRound, Clock3, FileText, Mail } from 'lucide-react';

export default function Campaign({ onSend }) {
  const [name, setName] = useState('Q3 Supplier Introduction');
  const [subject, setSubject] = useState('A better way to source quality components');
  const [message, setMessage] = useState('Hi {{first_name}},\n\nI came across {{company_name}} and thought there might be a great opportunity for us to work together.\n\nWe help businesses like yours source high-quality components with reliable lead times and competitive pricing.\n\nWould you be open to a quick conversation next week?\n\nBest,\nJordan Davis\nPartnerships · Acme Industries');
  const [attachment, setAttachment] = useState('');
  const [testEmail, setTestEmail] = useState('');
  const [notice, setNotice] = useState('');
  const fileRef = useRef(null);
  const flash = text => { setNotice(text); setTimeout(() => setNotice(''), 3200); };

  const sendTest = () => testEmail.includes('@')
    ? flash(`Test email sent to ${testEmail}`)
    : flash('Enter a valid email address to send a test');

  return <div className="page-content campaign-layout">
    <div className="campaign-main">
      <div className="campaign-steps"><span className="step-done"><i>✓</i> Campaign details</span><b /><span className="step-current"><i>2</i> Compose email</span><b /><span><i>3</i> Review &amp; send</span></div>
      <section className="panel compose-panel">
        <div className="panel-head"><div><h2>Compose your email</h2><p>Keep it personal. Good outreach starts with a real conversation.</p></div><button className="ai-writing" onClick={() => flash('AI suggestions are ready to review')}><Sparkles size={14} /> AI assist</button></div>
        <label className="compose-field"><span>CAMPAIGN NAME</span><input value={name} onChange={event => setName(event.target.value)} /></label>
        <label className="compose-field"><span>EMAIL SUBJECT</span><input value={subject} onChange={event => setSubject(event.target.value)} /></label>
        <div className="compose-field message-field"><span>EMAIL MESSAGE</span><div className="editor-toolbar"><button title="Bold"><b>B</b></button><button title="Italic"><i>I</i></button><button title="Underline"><u>U</u></button><span /><button type="button">Insert variable <ChevronDown size={12} /></button><button type="button">Link</button></div><textarea value={message} onChange={event => setMessage(event.target.value)} /><div className="editor-foot"><span>Personalize with <b>{'{{first_name}}'}</b> and <b>{'{{company_name}}'}</b></span><span>{message.length} characters</span></div></div>
        <div className="attachment-row"><div><span className="attachment-icon"><Paperclip size={16} /></span><div><strong>PDF attachment</strong><small>Attach a product sheet or company overview</small></div></div><input ref={fileRef} hidden type="file" accept="application/pdf,.pdf" onChange={event => setAttachment(event.target.files?.[0]?.name || '')} />{attachment ? <span className="file-name"><FileText size={14} />{attachment}<button onClick={() => setAttachment('')}><X size={13} /></button></span> : <button className="secondary-button" onClick={() => fileRef.current?.click()}><Paperclip size={14} /> Attach PDF</button>}</div>
      </section>
      <section className="panel test-panel"><div className="test-icon"><Mail size={17} /></div><div className="test-copy"><h3>Send yourself a test email</h3><p>Preview exactly how your message will look in the inbox.</p></div><div className="test-form"><input value={testEmail} onChange={event => setTestEmail(event.target.value)} placeholder="you@company.com" type="email" /><button className="secondary-button" onClick={sendTest}><Send size={14} /> Send test</button></div></section>
    </div>
    <aside className="campaign-side">
      <section className="panel audience-card"><div className="audience-head"><div><span className="side-eyebrow">RECIPIENTS</span><h2>Choose your audience</h2></div><button className="edit-link">Edit</button></div><div className="audience-select"><span className="audience-ico"><UsersRound size={17} /></span><span><b>Verified buyers</b><small>All verified buyer contacts</small></span><ChevronDown size={15} /></div><div className="audience-count"><strong>1,386</strong><span>contacts selected</span><div className="audience-bar"><i /></div></div><div className="audience-tip"><Sparkles size={14} /><span>Your audience has a <b>94% delivery score</b>. Nice and clean.</span></div></section>
      <section className="panel delivery-card"><span className="side-eyebrow">DELIVERY WINDOW</span><h3>Send your campaign</h3><p>Choose the best time to reach your audience.</p><label className="delivery-choice"><input type="radio" name="when" defaultChecked /><span><b>Send now</b><small>Start reaching buyers immediately</small></span></label><label className="delivery-choice"><input type="radio" name="when" /><span><b>Schedule for later</b><small>Pick a date and time</small></span></label><div className="send-estimate"><Clock3 size={14} /> Estimated completion: <b>~4 minutes</b></div></section>
      <div className="campaign-actions"><button className="secondary-button"><Eye size={15} /> Preview email</button><button className="primary-button" onClick={() => { onSend({ name, subject }); flash('Campaign queued for delivery'); }}><Send size={15} /> Review &amp; send <span>→</span></button></div>
    </aside>
    {notice && <div className="toast"><CheckCircle2 size={16} /> {notice}<button onClick={() => setNotice('')}><X size={14} /></button></div>}
  </div>;
}
