import React, { useEffect, useState } from 'react';
import RealtimeHeatmap from '../components/RealtimeHeatmap.jsx';
import { onTelemetry, onPositionUpdate } from '../services/socket';
import { getPositions } from '../services/api';

export default function Heatmap() {
  const [events, setEvents] = useState([]);
  const [summary, setSummary] = useState({ ok: 0, warning: 0, critical: 0 });
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    getPositions().then(setPositions).catch(() => setPositions([]));
    const offT = onTelemetry((p) => {
      setEvents((prev) => [{ t: p.timestamp, id: p.positionId, v: Math.round(p.voltage), c: Math.round(p.current), s: p.status }, ...prev].slice(0, 10));
      setSummary((prev) => ({
        ok: prev.ok + (p.status === 'OK' ? 1 : 0),
        warning: prev.warning + (p.status === 'WARNING' ? 1 : 0),
        critical: prev.critical + (p.status === 'CRITICAL' ? 1 : 0)
      }));
    });
    const offP = onPositionUpdate(() => {});
    return () => {
      offT && offT();
      offP && offP();
    };
  }, []);

  return (
    <div style={{ padding: '32px', backgroundColor: '#0f172a', minHeight: '100vh' }}>
      <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center' }}>
        <div className="status-dot"></div>
        <h2 className="card-title" style={{ marginLeft: 8 }}>Realtime Heatmap</h2>
      </div>
      <div className="glass-card" style={{ padding: 16, marginBottom: 16 }}>
        <RealtimeHeatmap />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
        <div className="glass-light" style={{ padding: 16, borderRadius: 12 }}>
          <div style={{ color: 'white', fontWeight: 700, marginBottom: 8 }}>Status Totals</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 8, padding: 12, color: '#20e3b2' }}>OK: {summary.ok}</div>
            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 8, padding: 12, color: '#f59e0b' }}>Warning: {summary.warning}</div>
            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 8, padding: 12, color: '#ef4444' }}>Critical: {summary.critical}</div>
          </div>
        </div>
        <div className="glass-light" style={{ padding: 16, borderRadius: 12 }}>
          <div style={{ color: 'white', fontWeight: 700, marginBottom: 8 }}>Recent Telemetry</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {events.map((e, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: 12 }}>
                <span>{new Date(e.t).toLocaleTimeString()}</span>
                <span>{e.id}</span>
                <span>{e.v}V/{e.c}A</span>
                <span style={{ color: e.s === 'CRITICAL' ? '#ef4444' : e.s === 'WARNING' ? '#f59e0b' : '#20e3b2' }}>{e.s}</span>
              </div>
            ))}
            {events.length === 0 && <div style={{ color: 'var(--text-secondary)' }}>Listening for updates…</div>}
          </div>
        </div>
        <div className="glass-light" style={{ padding: 16, borderRadius: 12 }}>
          <div style={{ color: 'white', fontWeight: 700, marginBottom: 8 }}>Positions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {positions.map((p) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: 12 }}>
                <span>{p.name}</span>
                <span>Complaints: {p.complaints}</span>
                <span>Health: {Math.round(p.health * 100)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
