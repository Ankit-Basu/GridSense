import React, { useState } from 'react';
import { generateReport, getReportStatus } from '../services/api';
import { saveAs } from 'file-saver';

export default function ReportGenerator() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [format, setFormat] = useState('pdf');
  const [email, setEmail] = useState('');
  const [jobId, setJobId] = useState('');
  const [status, setStatus] = useState('');
  const [url, setUrl] = useState('');

  const submit = async () => {
    const res = await generateReport({ from, to }, format, email);
    setJobId(res.jobId);
    setStatus('queued');
    poll(res.jobId);
  };

  const poll = async (id) => {
    const timer = setInterval(async () => {
      const s = await getReportStatus(id);
      setStatus(s.status || 'queued');
      if (s.url) setUrl(s.url);
      if (s.status === 'done') clearInterval(timer);
    }, 1500);
  };

  const download = async () => {
    if (!url) return;
    const res = await fetch(url);
    const blob = await res.blob();
    saveAs(blob, url.split('/').pop());
  };

  return (
    <div className="glass-light" style={{ padding: 16, borderRadius: 12 }}>
      <div style={{ color: 'white', fontWeight: 700, marginBottom: 8 }}>Report Generator</div>
      <div style={{ display: 'grid', gap: 8 }}>
        <input type="datetime-local" value={from} onChange={(e)=>setFrom(e.target.value)} />
        <input type="datetime-local" value={to} onChange={(e)=>setTo(e.target.value)} />
        <select value={format} onChange={(e)=>setFormat(e.target.value)}>
          <option value="pdf">PDF</option>
          <option value="csv">CSV</option>
        </select>
        <input type="email" placeholder="Email (optional)" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <button className="glass" style={{ padding: '8px 12px', border: 'none', color: 'white', borderRadius: 8 }} onClick={submit}>Generate Report</button>
      </div>
      {jobId && (
        <div style={{ marginTop: 8, color: 'var(--text-secondary)' }}>Job: {jobId} — Status: {status}</div>
      )}
      {url && (
        <button className="glass" style={{ marginTop: 8, padding: '8px 12px', border: 'none', color: 'white', borderRadius: 8 }} onClick={download}>Download</button>
      )}
    </div>
  );
}