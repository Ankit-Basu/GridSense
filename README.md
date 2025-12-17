<div align="center">

  <img src="./pictures/gridsense_logo.png" alt="GridSense Logo" width="120px" />
  
  <br />

# ⚡ G R I D S E N S E

### _Next-Gen Smart Energy Digital Twin_

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Threejs](https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white)
![NodeJS](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-008CDD?style=for-the-badge&logo=stripe&logoColor=white)

  <br />
  <br />

  <img src="./pictures/landing page.png" alt="GridSense Hero" width="100%" style="border-radius: 10px; box-shadow: 0 20px 50px rgba(0,0,0,0.5);">

  <br />
  <br />

  <p align="center">
    <a href="#-features">Features</a> •
    <a href="#-folder-structure">Folder Structure</a> •
    <a href="#-tech-stack">Technology</a> •
    <a href="#-installation">Installation</a>
  </p>

</div>

---

## 🌌 Overview

**GridSense** is a comprehensive **Smart Grid Digital Twin** designed to bridge the gap between physical infrastructure and digital intelligence. It combines immersive **3D visualization**, **AI-driven forecasting**, and **real-time monitoring** into a single, cohesive dashboard.

---

## 🔮 Immersive Digital Twin

At the heart of GridSense is the **X-Ray Digital Twin**. Using WebGL, we render high-fidelity models of electrical assets, allowing operators to inspect internal components and monitor status in real-time.

<div align="center">
  <img src="./pictures/digital_twin.png" width="100%" style="border-radius: 10px;" alt="3D Digital Twin X-Ray" />
</div>

---

## 🧠 Intelligent Dashboard

A glassmorphism-inspired command center that aggregates data from IoT sensors, providing actionable insights at a glance.

|                 **Command Center**                  |               **Heatmap Analysis**                |
| :-------------------------------------------------: | :-----------------------------------------------: |
| <img src="./pictures/dashboard.png" width="100%" /> | <img src="./pictures/heatmap.png" width="100%" /> |
|            _Real-time status monitoring_            |          _Energy density visualization_           |

---

## 💰 AI Financial Intelligence

GridSense doesn't just track usage; it predicts costs. Our **Python Microservice** uses predictive modeling to forecast future energy expenses with confidence intervals.

|               **Cost Analysis**                |                   **AI Forecasting**                    |
| :--------------------------------------------: | :-----------------------------------------------------: |
| <img src="./pictures/cost.png" width="100%" /> | <img src="./pictures/cost_forecast.png" width="100%" /> |
|        _Expense breakdown by category_         |          _Predictive modeling with confidence_          |

---

## 🛡️ Field Operations & Security

Built for the real world. Field engineers can use the **QR Field Scanner** to access asset data on-site, while the **Anomaly Detection System** protects the grid from cyber-physical threats.

<div align="center">
  <img src="./pictures/anomaly_detection.png" width="80%" alt="Anomaly Detection" />
  <br /><br />
</div>

|                    **QR Field Scanner**                    |                    **Maintenance Map**                    |
| :--------------------------------------------------------: | :-------------------------------------------------------: |
| <img src="./pictures/qr_field_scanner.png" width="100%" /> | <img src="./pictures/Maintenance Map.png" width="100%" /> |

---

## 📂 Folder Structure

A robust **Microservices Architecture** combining a React Frontend, Node.js API Gateway, and Python AI Engine.

```bash
gridsense/
├── ml-server/                  # 🧠 Python AI Microservice
│   ├── app.py                  # Flask REST API (Forecast/Anomaly)
│   ├── generate_mock_data.py   # Synthetic Data Generator
│   └── requirements.txt        # Python Dependencies
├── server/                     # 🌐 Node.js Backend
│   ├── models/                 # MongoDB Mongoose Schemas
│   ├── routes/                 # Express API Routes
│   └── index.js                # Server Entry Point
├── src/                        # ⚛️ React Frontend
│   ├── components/
│   │   ├── 3D/                 # Three.js/Fiber Models & Scenes
│   │   ├── Dashboard/          # Data Visualization Widgets
│   │   └── Layout/             # Glassmorphism UI Shell
│   ├── context/                # Authentication State (Firebase)
│   ├── pages/                  # Application Routes
│   └── services/               # API Connectors (Axios)
└── pictures/                   # Project Assets & Media
```

---

## 🛠️ Installation

```bash
# 1. Clone the repository
git clone https://github.com/ankit-basu/gridsense.git

# 2. Install Frontend & Backend Dependencies
npm install

# 3. Install Python AI Dependencies
cd ml-server
pip install -r requirements.txt

# 4. Start the Development Ecosystem
npm run dev
```

---

<div align="center">
  
  <br />
  
  ## 👨‍💻 Creator
  
  This project was architected, designed, and developed by:
  
  # **Ankit Basu**
  *Full Stack Developer | AI Engineer | 3D Visualization Specialist*
  
  <br />
  
  © 2025 Made by Ankit Basu. All Rights Reserved.

</div>
