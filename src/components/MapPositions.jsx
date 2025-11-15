import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import { Link } from 'react-router-dom'
import { getPositions } from '../services/api.js'

export default function MapPositions({ positions = [] }) {
  const [ready, setReady] = useState(typeof window !== 'undefined')
  const [autoPositions, setAutoPositions] = useState([])
  useEffect(() => {
    try {
      L.Icon.Default.mergeOptions({ iconRetinaUrl: markerIcon2x, iconUrl: markerIcon, shadowUrl: markerShadow })
      setReady(true)
    } catch {
      setReady(false)
    }
  }, [])
  useEffect(() => {
    if (!positions || positions.length === 0) {
      getPositions().then(d => setAutoPositions(Array.isArray(d) ? d : (d?.positions || [])))
    }
  }, [positions])
  const sourcePositions = positions && positions.length ? positions : autoPositions
  if (!Array.isArray(sourcePositions) || sourcePositions.length === 0 || !ready) {
    return <div style={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #ddd' }}>No positions or map unavailable</div>
  }
  const first = sourcePositions[0]
  const center = [first?.location?.lat ?? 20, first?.location?.lng ?? 0]
  return (
    <MapContainer center={center} zoom={4} style={{ height: 300, width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {sourcePositions.filter(p => p?.location?.lat && p?.location?.lng).map(p => (
        <Marker key={p.id} position={[p.location.lat, p.location.lng]}>
          <Popup>
            <div>
              <div>{p.name}</div>
              <div>Status: {p.status}</div>
              <Link to={`/positions/${p.id}`}>Open</Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}