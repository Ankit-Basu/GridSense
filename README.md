# ⚡ GridSense Power Supply Dashboard

GridSense is a futuristic, immersive power supply monitoring dashboard designed for visualizing real-time grid telemetry, asset status, and energy analytics. It bridges the gap between physical infrastructure and digital twins using high-fidelity 3D models, AI-driven forecasting, and interactive data visualization.

## 🌟 Key Features

### 🖥️ Immersive 3D Experience

- **Parallax Hero Section**: Full-screen 3D background layout using `react-three-fiber` and `drei`.
- **Digital Twin Integration**: Live monitoring of physical assets (Substations, Electrical Panels) with real-time 3D visualization.
- **Interactive Models**: Rotate, zoom, and inspect assets like the 'Electrical Panel 01' and 'Grid Facility'.

### 🔮 AI & Machine Learning
- **Anomaly Detection**:
  - Real-time Z-Score analysis to detect power abnormalties (e.g., theft, leakage).
  - Python Flask Microservice (`ML-Server`) integration.
  - Interactive "Simulate Anomaly" tests.
- **Smart Energy Forecast**:
  - **Hybrid AI Model**: ARIMA-LSTM logic simulation for 30-day usage predictions.
  - **Dynamic Recommendations**: AI-generated tips to shift load and save costs (e.g., shift 15% to off-peak).
  - **Tiered Pricing (INR)**: Realistic bill calculation based on Indian electricity slabs (₹).
  - **Confidence Intervals**: Visual uncertainty bounds on forecast graphs.

### 🛠️ Maintenance & Operations
- **QR Code Ticketing**:
  - Scan physical asset QR codes to log maintenance tickets.
  - Geo-tagged ticket submission (Latitude/Longitude).
- **Interactive Map**:
  - View all active tickets on a `React-Leaflet` map.
  - Delete resolved tickets directly from the UI.
- **Reporting System**:
  - **PDF Generation**: Auto-generate professional monthly reports (Black & White corporate style).
  - **Email Dispatch**: Send reports via Nodemailer with attachments.
  - **Management**: View, download, and delete generated reports.

### 🔐 Robust Architecture
- **Hybrid Auth**: Powered by **Firebase Auth** (Google/Email) and synced with **MongoDB** for persistent user profiles.
- **Role-Based Access**: Protected routes ensuring unauthorized users cannot access sensitive telemetry.
- **Automated Alerts**: Email notifications for new logins and generated reports.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Three.js (@react-three/fiber), Recharts, React-Leaflet.
- **Backend (Main)**: Node.js, Express, MongoDB (Keys/Tickets/Users), Nodemailer.
- **Backend (ML)**: Python, Flask, Pandas, Scikit-Learn (Isolation Forest), NumPy.
- **Database**: MongoDB Atlas + Firebase Auth.
- **DevOps**: Vercel/Render ready, Vite Proxy configuration.

## 🚀 Getting Started

### 1. Prerequisites

- Node.js (v18+)
- Python 3.9+ (for ML Server)
- MongoDB Atlas Cluster
- Firebase Project
- Gmail Account (for SMTP)

### 2. Installation

```bash
# Clone the repository
git clone https://github.com/Ankit-Basu/GridSense.git
cd GridSense

# Install Frontend/Backend dependencies
npm install

# Install ML Server dependencies
cd ml-server
pip install -r requirements.txt
cd ..
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
# Frontend Keys (Vite)
VITE_FIREBASE_API_KEY=your_firebase_key
VITE_NREL_API_KEY=your_nrel_key
VITE_API_URL=http://localhost:5000/api

# Backend Keys
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

# Email Configuration (Nodemailer)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587

# Redis (Optional)
# USE_REDIS=true
# REDIS_URL=...
```

### 4. Running the App

The project requires three terminals to run fully:

**Terminal 1: Frontend (Vite)**
```bash
npm run dev
```

**Terminal 2: Main Server (Node)**
```bash
npm run server
```

**Terminal 3: ML Server (Python)**
```bash
cd ml-server
python app.py
```

Visit `http://localhost:5173` to verify the application.

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

## 📄 License

MIT License.
