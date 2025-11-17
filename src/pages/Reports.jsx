import React, { useEffect, useState } from 'react';
import ReportGenerator from '../components/ReportGenerator.jsx';
import { listReports } from '../services/api.js';

export default function Reports() {
  const [files, setFiles] = useState([]);
  useEffect(() => {
    listReports().then((res)=> setFiles(res.files||[])).catch(()=> setFiles([]));
  }, []);

  return (
    <div style={{ padding: '32px', backgroundColor: '#0f172a', minHeight: '100vh' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <ReportGenerator />
        <div className="glass-light" style={{ padding: 16, borderRadius: 12 }}>
          <div style={{ color: 'white', fontWeight: 700, marginBottom: 8 }}>Available Reports</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {files.map((f)=> (
              <a key={f.name} href={`/reports/${f.name}`} style={{ color: 'var(--text-secondary)', textDecoration: 'none' }} download>
                {f.name} — {new Date(f.mtime).toLocaleString()}
              </a>
            ))}
            {files.length === 0 && (
              <div style={{ color: 'var(--text-secondary)' }}>No reports yet</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}