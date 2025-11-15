import React, { useEffect } from 'react';
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';

export default function TelemetryChart({ data = [], yKey = 'voltage', height = 260 }) {
  useEffect(() => {
    const t = setTimeout(() => window.dispatchEvent(new Event('resize')), 120);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ width: '100%', minHeight: height, display: 'block' }}>
      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} >
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="timestamp" tickFormatter={(t) => new Date(t).toLocaleTimeString()} />
          <YAxis />
          <Tooltip labelFormatter={(l) => new Date(l).toLocaleString()} />
          <Line type="monotone" dataKey={yKey} stroke="#00c853" dot={false} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}