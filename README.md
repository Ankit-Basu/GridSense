# ⚡ GridSense Power Supply Dashboard

GridSense is a futuristic, immersive power supply monitoring dashboard designed for visualizing real-time grid telemetry, asset status, and energy analytics. It bridges the gap between physical infrastructure and digital twins using high-fidelity 3D models and interactive data visualization.

## 🌟 Key Features

### 🖥️ Immersive 3D Experience

- **Parallax Hero Section**: Full-screen 3D background layout using `react-three-fiber` and `drei`.
- **Digital Twin Integration**: Live monitoring of physical assets (Substations, Electrical Panels) with real-time 3D visualization.
- **Interactive Models**: Rotate, zoom, and inspect assets like the 'Electrical Panel 01' and 'Grid Facility'.

### 🔐 Robust Authentication

- **Hybrid Auth**: Powered by **Firebase Auth** (Google/Email) and synced with **MongoDB** for persistent user profiles.
- **Secure Handling**: Protected routes ensuring unauthorized users cannot access sensitive telemetry.

### 📧 Automated Notifications

- **Nodemailer Integration**:
  - 📩 **Welcome Emails**: Sent automatically upon new user signup.
  - 🚨 **Security Alerts**: Immediate email notification upon new device login.
- **Professional Templates**: HTML-rich email templates matching the application's tech aesthetic.

### 📊 Real-Time Telemetry

- **Live Terminal**: A 'Unix-style' rolling log terminal displaying simulated grid events (Arc Faults, Voltage Sags, Breaker Trips).
- **Socket.io Updates**: (Planned) Real-time push logic for global grid status updates.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Three.js (@react-three/fiber).
- **Backend**: Node.js, Express.
- **Database**: MongoDB (Atlas) + Firebase Auth.
- **Email**: Nodemailer (SMTP/Gmail).
- **Deployment**: Configured for Vercel/Render (Frontend/Backend).

## 🚀 Getting Started

### 1. Prerequisites

- Node.js (v18+)
- MongoDB Atlas Cluster
- Firebase Project
- Gmail Account (for SMTP)

### 2. Installation

\`\`\`bash

# Clone the repository

git clone https://github.com/Ankit-Basu/GridSense.git
cd GridSense

# Install dependencies

npm install
\`\`\`

### 3. Environment Configuration

Create a `.env` file in the root directory (refer to `.env.example` if available).

\`\`\`env

# Frontend Keys (Vite)

VITE_FIREBASE_API_KEY=your_firebase_key
VITE_NREL_API_KEY=your_nrel_key
VITE_API_URL=http://localhost:5000/api

# Backend Keys

MONGODB_URI=your_mongodb_connection_string

# Email Configuration (Nodemailer)

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
\`\`\`

### 4. Running the App

The project uses a unified start command or separate runners:

\`\`\`bash

# Run both Frontend (Vite) and Backend (Express)

npm run dev
npm run server
\`\`\`

Visit `http://localhost:5173` to verify the application.

## 📧 Email Setup Guide

1. Enable 2-Factor Authentication on your Google Account.
2. Generate an **App Password** (Search "App Passwords" in Google Account Security).
3. Paste the generated password into `EMAIL_PASS` in your `.env`.

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

## 📄 License

MIT License.
