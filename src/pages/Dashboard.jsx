// src/pages/Dashboard.jsx
import React from 'react';
import TelemetryChart from '../components/TelemetryChart';
import mockTelemetry from '../mocks/mockTelemetry.json';

export default function Dashboard() {
  return (
    <div style={{ padding: 24 }}>
      <h1>Power Supply Dashboard — Test</h1>
      <div style={{ marginTop: 16, background: '#0f2b3a', padding: 12, borderRadius: 8 }}>
        <h3 style={{ color: '#fff' }}>System Voltage</h3>
        <TelemetryChart data={mockTelemetry} yKey="voltage" height={240} />
      </div>
    </div>
  );
}