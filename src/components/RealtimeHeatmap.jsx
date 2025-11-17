import React, { useEffect, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.heat';
import { getPositions } from '../services/api';
import { onTelemetry } from '../services/socket';

export default function RealtimeHeatmap() {
  const [positions, setPositions] = useState([]);
  const [telemetry, setTelemetry] = useState([]);
  const heatLayerRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    getPositions().then(setPositions).catch(() => setPositions([]));
  }, []);

  useEffect(() => {
    const off = onTelemetry((p) => {
      setTelemetry((prev) => {
        const next = [...prev, [p.lat, p.lon, 0.5]];
        return next.slice(-500);
      });
    });
    return () => off && off();
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (!heatLayerRef.current) {
      heatLayerRef.current = L.heatLayer([], { radius: 20, blur: 15, maxZoom: 12 }).addTo(map);
    }
    heatLayerRef.current.setLatLngs(telemetry);
  }, [telemetry]);

  const center = positions[0] ? [positions[0].lat, positions[0].lon] : [20.5937, 78.9629];

  return (
    <div style={{ height: 360 }}>
      <MapContainer center={center} zoom={5} style={{ height: '100%', width: '100%', borderRadius: 12 }} whenCreated={(map) => (mapRef.current = map)}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {positions.map((p) => (
          <CircleMarker key={p.id} center={[p.lat, p.lon]} radius={8} pathOptions={{ color: p.health > 0.85 ? '#20e3b2' : p.health > 0.7 ? '#f59e0b' : '#ef4444' }}>
            <Popup>
              <div style={{ minWidth: 160 }}>
                <div style={{ fontWeight: 700 }}>{p.name}</div>
                <div>Health: {Math.round(p.health * 100)}%</div>
                <div>Complaints: {p.complaints}</div>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}