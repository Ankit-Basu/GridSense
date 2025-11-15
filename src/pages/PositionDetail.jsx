import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getPositions, getTelemetry, postFeedback, postMLAnomalyRequest } from '../services/api.js'
import TelemetryChart from '../components/TelemetryChart.jsx'
import FeedbackForm from '../components/FeedbackForm.jsx'
import { useAnomalyFlag } from '../hooks/useAnomalyFlag.js'
import LegacyLayout from '../ui/legacy/Layout.jsx'

export default function PositionDetail() {
  const { id } = useParams()
  const [position, setPosition] = useState(null)
  const [telemetry, setTelemetry] = useState([])
  const [feedbacks, setFeedbacks] = useState([{
    id: 1,
    rating: 4,
    type: 'maintenance',
    description: 'Routine check completed',
    timestamp: new Date().toISOString()
  }])
  const [showForm, setShowForm] = useState(false)
  const latestVoltage = telemetry.length ? telemetry[telemetry.length - 1].voltage : undefined
  const isAnomaly = latestVoltage !== undefined ? useAnomalyFlag(latestVoltage) : false

  useEffect(() => {
    getPositions().then(list => {
      setPosition(list.find(p => String(p.id) === String(id)) || null)
    })
    getTelemetry(id).then(setTelemetry)
  }, [id])

  const locationText = useMemo(() => {
    if (!position) return ''
    return `${position.location.lat.toFixed(4)}, ${position.location.lng.toFixed(4)}`
  }, [position])

  async function handleSubmitFeedback(payload) {
    const res = await postFeedback({ positionId: Number(id), ...payload })
    setFeedbacks(prev => [{ id: Date.now(), timestamp: new Date().toISOString(), ...res }, ...prev])
    setShowForm(false)
  }

  async function handleMLAnomaly() {
    const res = await postMLAnomalyRequest({ positionId: Number(id), telemetry })
    alert(`ML Anomalies: ${res.anomalies?.length || 0}`)
  }

  return (
    <LegacyLayout title="Power Supply Positions">
      {position && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          <Card title="Name" value={position.name} />
          <Card title="Status" value={position.status} />
          <Card title="Location" value={locationText} />
        </div>
      )}
      <div style={{ marginTop: 12 }}>
        {isAnomaly && <span style={{ color: '#d32f2f' }}>Voltage Anomaly</span>}
      </div>
      <section style={{ marginTop: 16 }}>
        <h3>Live Telemetry</h3>
        <TelemetryChart data={telemetry} keyName="voltage" />
      </section>

      <section style={{ marginTop: 16 }}>
        <h3>Feedback</h3>
        <button onClick={() => setShowForm(true)}>Add Feedback</button>
        {showForm && (
          <div style={{ marginTop: 8 }}>
            <FeedbackForm onSubmit={handleSubmitFeedback} onCancel={() => setShowForm(false)} />
          </div>
        )}
        <ul style={{ marginTop: 8 }}>
          {feedbacks.map(f => (
            <li key={f.id}>{f.type} • {f.rating} • {f.description}</li>
          ))}
        </ul>
      </section>

      <section style={{ marginTop: 16 }}>
        <h3>ML Insights</h3>
        <button onClick={handleMLAnomaly}>Analyze Anomaly</button>
      </section>
    </LegacyLayout>
  )
}

function Card({ title, value }) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
      <div style={{ fontSize: 12, opacity: 0.8 }}>{title}</div>
      <div style={{ fontSize: 18 }}>{value}</div>
    </div>
  )
}