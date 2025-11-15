// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Import legacy styles (if present)
import './ui/legacy/app.css'
import './ui/legacy/layout.css'

// Leaflet css (if using maps)
import 'leaflet/dist/leaflet.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><App/></React.StrictMode>
)
