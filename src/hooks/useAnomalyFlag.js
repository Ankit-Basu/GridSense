import { useMemo } from 'react'

export function useAnomalyFlag(value, nominal = 230, pct = 0.1) {
  const range = useMemo(() => [nominal * (1 - pct), nominal * (1 + pct)], [nominal, pct])
  return value < range[0] || value > range[1]
}

export function detectAnomalies(data, key = 'voltage', nominal = 230, pct = 0.1) {
  const low = nominal * (1 - pct)
  const high = nominal * (1 + pct)
  return data.map((d, i) => ({ i, ts: d.timestamp, v: d[key], isAnomaly: d[key] < low || d[key] > high }))
}