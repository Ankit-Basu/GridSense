// src/components/TelemetryChart.jsx
import React, { useEffect, useRef } from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';

export default function TelemetryChart({ data = [], yKey = 'voltage', height = 260 }) {
  const wrapperRef = useRef(null);

  useEffect(() => { 
    const t = setTimeout(() => window.dispatchEvent(new Event('resize')), 120); 
    return () => clearTimeout(t); 
  }, []);

  useEffect(() => { 
    const el = wrapperRef.current; 
    if (!el) return; 
    const rect = el.getBoundingClientRect(); 
    console.log( 
      'TelemetryChart wrapper size:', 
      rect.width, 
      rect.height 
    ); 
  }, []);

  return ( 
    <div 
      ref={wrapperRef} 
      className="chart-card" 
      style={{ 
        width: '100%', 
        height: height, 
        minHeight: height, 
        display: 'block', 
        boxSizing: 'border-box' 
      }} 
    > 
      <ResponsiveContainer 
        width="100%" 
        height="100%" 
        minWidth={0} 
        minHeight={0} 
      > 
        <LineChart data={data}> 
          <CartesianGrid strokeDasharray="3 3" /> 
          <XAxis 
            dataKey="timestamp" 
            tickFormatter={(t) => 
              typeof t === 'number' 
                ? new Date(t).toLocaleTimeString() 
                : t 
            } 
          /> 
          <YAxis /> 
          <Tooltip 
            labelFormatter={(l) => 
              typeof l === 'number' 
                ? new Date(l).toLocaleString() 
                : l 
            } 
          /> 
          <Line 
            type="monotone" 
            dataKey={yKey} 
            stroke="#00c853" 
            dot={false} 
            strokeWidth={2} 
          /> 
        </LineChart> 
      </ResponsiveContainer> 
    </div> 
  ); 
}