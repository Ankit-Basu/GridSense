import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { getPositions } from '../services/api.js'
import systemVoltageMock from '../mocks/system_voltage.json'
import LegacyLayout from '../ui/legacy/Layout.jsx'

export default function Dashboard() {
  const [positions, setPositions] = useState([])
  const [systemVoltage, setSystemVoltage] = useState([])

  useEffect(() => {
    getPositions().then(d => setPositions(Array.isArray(d) ? d : (d?.positions || [])))
    setSystemVoltage(systemVoltageMock)
  }, [])

  const kpis = useMemo(() => {
    const list = Array.isArray(positions) ? positions : []
    const total = list.length
    const warnings = list.reduce((a, b) => a + (b.warnings || 0), 0)
    const complaints = list.reduce((a, b) => a + (b.complaints || 0), 0)
    return { total, warnings, complaints }
  }, [positions])

  return (
    <LegacyLayout title="Power Supply Positions">
      <div style={{ display: 'flex', gap: 12 }}>
        <KPI title="Total Positions" value={kpis.total} />
        <KPI title="Warnings" value={kpis.warnings} />
        <KPI title="Complaints" value={kpis.complaints} />
      </div>

      <section style={{ marginTop: 16 }}>
        <h3>Positions Map</h3>
        <Map positions={positions} />
      </section>

      <section style={{ marginTop: 16 }}>
        <h3>System Voltage</h3>
        <div style={{ width: '100%', height: 120 }}>
          <ResponsiveContainer>
            <LineChart data={systemVoltage} margin={{ top: 5, right: 20, bottom: 0, left: 0 }}>
              <XAxis dataKey="t" hide />
              <YAxis hide />
              <Tooltip />
              <Line type="monotone" dataKey="voltage" stroke="#4caf50" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section style={{ marginTop: 16 }}>
        <h3>Positions</h3>
        <ul>
          {positions.map(p => (
            <li key={p.id}>
              <Link to={`/positions/${p.id}`}>{p.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </LegacyLayout>
  )
}

function KPI({ title, value }) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12, minWidth: 160 }}>
      <div style={{ fontSize: 12, opacity: 0.8 }}>{title}</div>
      <div style={{ fontSize: 24 }}>{value}</div>
    </div>
  )
}

import MapPositions from '../components/MapPositions.jsx'
function Map({ positions }) {
  return <MapPositions positions={positions} />
}