import React from 'react';
import RealtimeHeatmap from '../components/RealtimeHeatmap.jsx';

export default function Heatmap() {
  return (
    <div style={{ padding: '32px', backgroundColor: '#0f172a', minHeight: '100vh' }}>
      <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center' }}>
        <div className="status-dot"></div>
        <h2 className="card-title" style={{ marginLeft: 8 }}>Realtime Heatmap</h2>
      </div>
      <div className="glass-card" style={{ padding: 16 }}>
        <RealtimeHeatmap />
      </div>
    </div>
  );
}