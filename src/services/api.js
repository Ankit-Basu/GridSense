import axios from 'axios'
import positionsMock from '../mocks/positions.json'
import telemetry1 from '../mocks/telemetry_1.json'
import telemetry2 from '../mocks/telemetry_2.json'
import telemetry3 from '../mocks/telemetry_3.json'

const apiBase = import.meta.env.VITE_API_URL || import.meta.env.REACT_APP_API_URL || '/api'
const api = axios.create({ baseURL: apiBase })

export async function getPositions() {
  try {
    const { data } = await api.get('/positions')
    return data
  } catch {
    return positionsMock
  }
}

export async function getTelemetry(positionId, from, to) {
  try {
    const { data } = await api.get(`/positions/${positionId}/telemetry`, { params: { from, to } })
    return data
  } catch {
    const map = { 1: telemetry1, 2: telemetry2, 3: telemetry3 }
    const all = map[Number(positionId)] || []
    const filtered = all.filter(x => x.positionId === Number(positionId)).filter(x => {
      if (!from && !to) return true
      const t = new Date(x.timestamp).getTime()
      const f = from ? new Date(from).getTime() : -Infinity
      const tt = to ? new Date(to).getTime() : Infinity
      return t >= f && t <= tt
    })
    return filtered
  }
}

export async function postFeedback(payload) {
  try {
    const { data } = await api.post('/feedback', payload)
    return data
  } catch {
    return { ok: true, id: Date.now(), ...payload }
  }
}

export async function postMLAnomalyRequest(payload) {
  try {
    const { data } = await api.post('/ml/anomaly', payload)
    return data
  } catch {
    const nominal = 230
    const pct = 0.1
    const lows = nominal * (1 - pct)
    const highs = nominal * (1 + pct)
    const series = Array.isArray(payload?.telemetry) ? payload.telemetry : []
    const anomalies = series.filter(d => d.voltage < lows || d.voltage > highs).map(d => ({ timestamp: d.timestamp, voltage: d.voltage }))
    return { anomalies }
  }
}