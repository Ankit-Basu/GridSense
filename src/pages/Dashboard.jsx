// src/pages/Dashboard.jsx
import React from 'react';
import TelemetryChart from '../components/TelemetryChart';
import mockTelemetry from '../mocks/mockTelemetry.json';

export default function Dashboard() { 
  return ( 
    <div style={{ padding: 24, minHeight: '100vh' }}> 
      <h1>Power Supply Dashboard — Test</h1> 

      <div 
        style={{ 
          marginTop: 20, 
          background: '#062b3d', 
          padding: 16, 
          borderRadius: 12, 
          minHeight: 300 
        }} 
      > 
        <h3 style={{ color: '#fff' }}>System Voltage</h3> 
        <TelemetryChart data={mockTelemetry} yKey="voltage" height={260} /> 
      </div> 
    </div> 
  ); 
}