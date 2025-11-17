# Power Supply Dashboard

A modern energy monitoring dashboard built with React, Vite, and legacy UI integration.

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_SOCKET_URL=ws://localhost:3001
```

If these variables are not set, the app will automatically fall back to mock data for demonstration purposes.

## Available Scripts

- `npm run dev` - Start the development server (Vite)
- `npm run build` - Build for production
- `npm run preview` - Preview the production build

## Features

- **Legacy UI Integration**: Seamlessly integrated legacy dashboard components with modern React
- **Real-time Charts**: Interactive charts using Recharts with proper sizing and responsive design
- **Mock Data Fallback**: Automatic fallback to mock data when backend is unavailable
- **Responsive Design**: Mobile-friendly layout with adaptive grid system
- **Energy Monitoring**: Cost tracking, usage estimates, appliance monitoring, and carbon footprint

## Project Structure

```
src/
├── components/          # React components
│   ├── DashboardContent.jsx  # Main dashboard with charts
│   └── TelemetryChart.jsx    # Reusable chart component
├── pages/               # Page components
├── services/            # API services with fallback
├── ui/legacy/           # Legacy UI components and styles
├── mocks/               # Mock data files
└── main.jsx            # Entry point
```

## Legacy UI Components

The project includes legacy UI components that have been safely integrated:
- `src/ui/legacy/Layout.jsx` - Main layout component with sidebar
- `src/ui/legacy/app.css` - Legacy application styles
- `src/ui/legacy/layout.css` - Layout-specific styles

## Chart Sizing Fix

The Recharts "width(-1)/height(-1)" error has been resolved by:
- Ensuring parent containers have proper pixel heights
- Dispatching resize events after component mount
- Using ResponsiveContainer with proper minWidth/minHeight props

## API Endpoints

When backend is available, the following endpoints are expected:
- `GET /api/positions` - Get position data
- `GET /api/dashboard` - Get dashboard summary data
- `GET /api/telemetry` - Get telemetry/time-series data

## Development

The development server runs on `http://localhost:5173/` by default.

To test with backend:
1. Set `REACT_APP_API_URL` in your `.env` file
2. Ensure your backend server is running
3. Restart the dev server

To test with mock data:
1. Simply run `npm run dev` without setting API variables
2. The app will automatically use mock data from `src/mocks/`
