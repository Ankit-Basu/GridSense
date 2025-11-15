import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceDot, ResponsiveContainer } from 'recharts'
import { detectAnomalies } from '../hooks/useAnomalyFlag.js'
import { format } from 'date-fns'

export default function TelemetryChart({ data = [], keyName = 'voltage' }) {
  if (!Array.isArray(data) || data.length === 0) {
    return <div style={{ width: '100%', height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #ddd' }}>No telemetry</div>
  }
  const anomalies = detectAnomalies(data, keyName)
  const dots = anomalies.filter(a => a.isAnomaly)
  const chartData = data.map(d => ({ ...d, tsLabel: format(new Date(d.timestamp), 'HH:mm') }))
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <LineChart data={chartData} margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="tsLabel" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey={keyName} stroke="#1976d2" dot={false} />
          {dots.map((a, idx) => (
            <ReferenceDot key={idx} x={chartData[a.i]?.tsLabel} y={chartData[a.i]?.[keyName]} r={5} fill="#d32f2f" />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}