import React, { useEffect, useRef } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, LineChart, Line, ResponsiveContainer, CartesianGrid, Tooltip } from 'recharts';
import dashboardData from '../mocks/dashboard.json';
const RealtimeHeatmap = React.lazy(() => import('./RealtimeHeatmap.jsx'));
const AIInsightsPanel = React.lazy(() => import('./AIInsightsPanel.jsx'));
import ErrorBoundary from './ErrorBoundary.jsx';

// Custom dark-themed tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        border: '1px solid rgba(255,255,255,0.2)',
        borderRadius: '8px',
        padding: '10px 14px',
        color: 'white',
        fontSize: '12px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
        backdropFilter: 'blur(8px)',
        position: 'relative',
        zIndex: 1000,
        pointerEvents: 'none'
      }}>
        <p style={{ margin: 0, fontWeight: '600', marginBottom: '4px' }}>{label}</p>
        {payload.map((entry, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', margin: '2px 0' }}>
            <div style={{
              width: '8px',
              height: '8px',
              backgroundColor: entry.color,
              borderRadius: '50%',
              marginRight: '6px'
            }}></div>
            <span style={{ color: entry.color, fontWeight: '500' }}>
              {entry.name}: {entry.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Custom pie chart tooltip
const CustomPieTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div style={{
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        border: '1px solid rgba(255,255,255,0.2)',
        borderRadius: '8px',
        padding: '10px 14px',
        color: 'white',
        fontSize: '12px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
        backdropFilter: 'blur(8px)',
        position: 'relative',
        zIndex: 1000,
        pointerEvents: 'none'
      }}>
        <p style={{ margin: 0, fontWeight: '600', marginBottom: '2px' }}>{data.name}</p>
        <p style={{ margin: 0, fontSize: '14px', fontWeight: '700' }}>₹{data.value}</p>
      </div>
    );
  }
  return null;
};

// Cost Predicted Donut Chart
const CostPredictedChart = () => {
  const data = [
    { name: 'Electricity', value: dashboardData.costPredicted.electricity },
    { name: 'Gas', value: dashboardData.costPredicted.gas }
  ];
  const COLORS = ['#10b981', '#f59e0b'];
  
  return (
    <div style={{ position: 'relative', height: '160px', width: '100%' }}>
      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie
            data={data}
            cx="45%"
            cy="50%"
            innerRadius={45}
            outerRadius={65}
            paddingAngle={3}
            dataKey="value"
            startAngle={90}
            endAngle={450}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke={COLORS[index % COLORS.length]} strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip content={<CustomPieTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <div style={{ 
        position: 'absolute', 
        top: '50%', 
        left: '45%', 
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        color: 'white'
      }}>
        <div style={{ fontSize: '11px', opacity: 0.7, marginBottom: '2px' }}>Total</div>
        <div style={{ fontSize: '26px', fontWeight: '700', letterSpacing: '-0.5px' }}>₹{dashboardData.costPredicted.total}</div>
      </div>
      <div style={{ 
        position: 'absolute', 
        right: '15px', 
        top: '50%', 
        transform: 'translateY(-50%)',
        color: 'white'
      }}>
        {data.map((entry, index) => (
          <div key={entry.name} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
            <div style={{ 
              width: '10px', 
              height: '10px', 
              backgroundColor: COLORS[index], 
              marginRight: '10px',
              borderRadius: '50%',
              boxShadow: `0 0 8px ${COLORS[index]}40`
            }}></div>
            <span style={{ fontSize: '12px', fontWeight: '500' }}>{entry.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Change in Cost Bar Chart
const ChangeInCostChart = ({ selectedPeriod }) => {
  let data = [];
  if (selectedPeriod === 'TODAY') {
    const prev = dashboardData.changeInCost.yesterday;
    const curr = dashboardData.changeInCost.today;
    data = [
      { name: 'Yesterday', value: Math.round(prev), label: `₹${Math.round(prev)}` },
      { name: 'Today', value: Math.round(curr), label: `₹${Math.round(curr)}` }
    ];
  } else if (selectedPeriod === 'MONTH') {
    const curr = dashboardData.costPredicted.total;
    const prev = Math.round(curr * 1.12);
    data = [
      { name: 'Last Month', value: Math.round(prev), label: `₹${Math.round(prev)}` },
      { name: 'This Month', value: Math.round(curr), label: `₹${Math.round(curr)}` }
    ];
  } else {
    const month = dashboardData.costPredicted.total;
    const curr = Math.round(month * 12);
    const prev = Math.round(curr * 1.05);
    data = [
      { name: 'Last Year', value: prev, label: `₹${prev}` },
      { name: 'This Year', value: curr, label: `₹${curr}` }
    ];
  }
  
  return (
    <div style={{ height: '160px', position: 'relative' }}>
      <div style={{ 
        position: 'absolute', 
        top: '2px', 
        left: '24px',
        color: 'white',
        fontSize: '13px',
        fontWeight: '600',
        backgroundColor: 'rgba(0,0,0,0.3)',
        padding: '2px 6px',
        borderRadius: '4px',
        zIndex: 10
      }}>
        {data[0].label}
      </div>
      <div style={{ 
        position: 'absolute', 
        top: '2px', 
        right: '24px',
        color: 'white',
        fontSize: '13px',
        fontWeight: '600',
        backgroundColor: 'rgba(0,0,0,0.3)',
        padding: '2px 6px',
        borderRadius: '4px',
        zIndex: 10
      }}>
        {data[1].label}
      </div>
      <ResponsiveContainer width="100%" height={160}>
          <BarChart data={data} margin={{ top: 30, right: 10, left: 10, bottom: 30 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.15)" />
          <XAxis 
            dataKey="name" 
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'rgba(255,255,255,0.8)', fontSize: '12px' }}
          />
          <YAxis hide />
          <Bar 
            dataKey="value" 
            fill="#0d9488" 
            radius={[4, 4, 0, 0]}
          />
          <Tooltip 
            content={<CustomTooltip />} 
            position={{ y: -10 }}
          />
        </BarChart>
      </ResponsiveContainer>
      <div style={{ 
        position: 'absolute', 
        bottom: '2px', 
        right: '16px',
        color: '#ec4899',
        textAlign: 'right',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.3)',
        padding: '4px 8px',
        borderRadius: '6px',
        zIndex: 10
      }}>
        <div style={{ 
          width: 0,
          height: 0,
          borderLeft: '5px solid transparent',
          borderRight: '5px solid transparent',
          borderBottom: '8px solid #ec4899',
          marginRight: '6px'
        }}></div>
        <div>
          <div style={{ fontSize: '18px', fontWeight: '700', lineHeight: '1' }}>5.42%</div>
          <div style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.5px', opacity: 0.8, lineHeight: '1' }}>INCREASE</div>
        </div>
      </div>
    </div>
  );
};

// Usage Estimate Line Chart
const UsageEstimateChart = () => {
  const data = [
    { name: '0h', value: 8 },
    { name: '4h', value: 9 },
    { name: '8h', value: 11 },
    { name: '12h', value: 12.3 },
    { name: '16h', value: 13.5 },
    { name: '20h', value: 15.1 },
    { name: '24h', value: 15.1 }
  ];
  
  return (
    <div style={{ height: '160px', position: 'relative' }}>
      <div style={{ 
        position: 'absolute', 
        top: '8px', 
        left: '16px',
        color: 'white',
        fontSize: '10px',
        backgroundColor: 'rgba(0,0,0,0.3)',
        padding: '4px 8px',
        borderRadius: '6px',
        zIndex: 10
      }}>
        Till Now: {dashboardData.usageEstimate.tillNow} kWh
      </div>
      <div style={{ 
        position: 'absolute', 
        top: '8px', 
        right: '16px',
        color: 'white',
        fontSize: '10px',
        backgroundColor: 'rgba(0,0,0,0.3)',
        padding: '4px 8px',
        borderRadius: '6px',
        zIndex: 10
      }}>
        Predicted: {dashboardData.usageEstimate.predicted} kWh
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={data} margin={{ top: 30, right: 10, left: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis 
            dataKey="name" 
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: '10px' }}
          />
          <YAxis 
            domain={[0, 16]}
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: '10px' }}
            tickFormatter={(value) => `${value} kWh`}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#ef4444" 
            strokeWidth={3}
            dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#ef4444', strokeWidth: 2, fill: '#ef4444' }}
          />
          <Tooltip content={<CustomTooltip />} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

// Active Appliances
const ActiveAppliances = () => {
  const applianceData = [
    { name: 'Heating & AC', usage: 1.4, unit: 'kWh', color: '#a855f7' },
    { name: 'EV Charge', usage: 0.9, unit: 'kWh', color: '#a855f7' },
    { name: 'Plug Loads', usage: 0.8, unit: 'kWh', color: '#a855f7' },
    { name: 'Refrigeration', usage: 0.7, unit: 'kWh', color: '#a855f7' },
    { name: 'Lighting', usage: 0.4, unit: 'kWh', color: '#a855f7' },
    { name: 'Others', usage: 0.2, unit: 'kWh', color: '#a855f7' }
  ];
  
  const maxUsage = Math.max(...applianceData.map(item => item.usage));
  
  return (
    <div style={{ padding: '16px' }}>
      {applianceData.map((appliance, index) => (
        <div key={index} style={{ 
          marginBottom: '16px',
          color: 'white'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: '6px'
          }}>
            <span style={{ fontSize: '13px', fontWeight: '500' }}>{appliance.name}</span>
            <span style={{ fontSize: '12px', fontWeight: '600' }}>
              {appliance.usage} {appliance.unit}
            </span>
          </div>
          <div style={{
            height: '6px',
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: '3px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              width: `${(appliance.usage / maxUsage) * 100}%`,
              backgroundColor: appliance.color,
              borderRadius: '3px',
              transition: 'width 0.3s ease'
            }}></div>
          </div>
        </div>
      ))}
      <div style={{ 
        marginTop: '20px',
        color: 'rgba(255,255,255,0.7)',
        fontSize: '11px',
        textAlign: 'right',
        fontStyle: 'italic'
      }}>
        Top 3 appliances make up 70.3% of the net usage.
      </div>
    </div>
  );
};

// Energy Intensity
const EnergyIntensity = () => {
  const value = 1.6;
  const maxValue = 3.0;
  const percentage = (value / maxValue) * 100;
  
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column',
      justifyContent: 'center', 
      alignItems: 'center',
      height: '180px',
      color: 'white',
      padding: '20px'
    }}>
      <div style={{ 
        position: 'relative',
        width: '120px',
        height: '120px',
        marginBottom: '16px'
      }}>
        <svg width="120" height="120" viewBox="0 0 120 120">
          {/* Background arc - simple design */}
          <path
            d="M 20 90 A 50 50 0 0 1 100 90"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Progress arc - fill portion */}
          <path
            d="M 20 90 A 50 50 0 0 1 100 90"
            fill="none"
            stroke="#0d9488"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${percentage * 1.57} 157`}
            transform="rotate(-180 60 60)"
          />
          {/* Green accent tick at the start */}
          <circle
            cx="20"
            cy="90"
            r="3"
            fill="#10b981"
          />
        </svg>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          marginTop: '20px'
        }}>
          <div style={{ 
            fontSize: '36px', 
            fontWeight: '700',
            color: 'white',
            lineHeight: '1'
          }}>
            {value}
          </div>
        </div>
      </div>
      <div style={{ fontSize: '14px', opacity: 0.7, letterSpacing: '0.5px' }}>
        kWh/Sqft
      </div>
    </div>
  );
};

// Carbon Footprint
const CarbonFootprint = () => {
  return (
    <div style={{ 
      padding: '16px',
      color: 'white',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ marginBottom: '16px', flex: '1' }}>
        <div style={{ 
          fontSize: '11px', 
          opacity: 0.7, 
          marginBottom: '4px',
          letterSpacing: '1px',
          textTransform: 'uppercase',
          fontWeight: '600'
        }}>Emission</div>
        <div style={{ 
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '4px',
          fontSize: '10px',
          opacity: 0.8
        }}>
          <span>Till Date</span>
          <span>Predicted</span>
        </div>
        <div style={{ 
          height: '6px',
          backgroundColor: 'rgba(255,255,255,0.15)',
          borderRadius: '3px',
          overflow: 'hidden',
          marginBottom: '4px'
        }}>
          <div style={{ 
            height: '100%',
            width: '18.6%', // 1.1 / 5.9 * 100
            backgroundColor: '#ef4444',
            borderRadius: '3px'
          }}></div>
        </div>
        <div style={{ 
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '11px',
          fontWeight: '500'
        }}>
          <span>1.1 Kg of CO2</span>
          <span>5.9 Kg of CO2</span>
        </div>
      </div>
      
      <div style={{ flex: '1' }}>
        <div style={{ 
          fontSize: '11px', 
          opacity: 0.7, 
          marginBottom: '4px',
          letterSpacing: '1px',
          textTransform: 'uppercase',
          fontWeight: '600'
        }}>Green Energy Generated</div>
        <div style={{ 
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '4px',
          fontSize: '10px',
          opacity: 0.8
        }}>
          <span>Current</span>
          <span>Goal</span>
        </div>
        <div style={{ 
          height: '6px',
          backgroundColor: 'rgba(255,255,255,0.15)',
          borderRadius: '3px',
          overflow: 'hidden',
          marginBottom: '4px'
        }}>
          <div style={{ 
            height: '100%',
            width: '45.6%', // 0.73 / 1.6 * 100
            backgroundColor: '#10b981',
            borderRadius: '3px'
          }}></div>
        </div>
        <div style={{ 
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '11px',
          fontWeight: '500'
        }}>
          <span>0.73 kWh</span>
          <span>1.6 kWh</span>
        </div>
      </div>
    </div>
  );
};

// Main Dashboard Component
const DashboardContent = () => {
  const [selectedPeriod, setSelectedPeriod] = React.useState('MONTH');
  
  // Mock data filtering based on selected period
  const getFilteredData = () => {
    const baseData = { ...dashboardData };
    
    if (selectedPeriod === 'TODAY') {
      // Simulate today's data with higher values
      baseData.costPredicted = { electricity: 45, gas: 25, total: 70 };
      baseData.usageEstimate = { tillNow: 12.5, predicted: 18.2 };
    } else if (selectedPeriod === 'YEAR') {
      // Simulate yearly data with lower daily averages
      baseData.costPredicted = { electricity: 850, gas: 450, total: 1300 };
      baseData.usageEstimate = { tillNow: 2850, predicted: 3200 };
    }
    // MONTH uses the original data
    
    return baseData;
  };
  
  const filteredData = getFilteredData();
  
  // Update the mock data reference for child components
  const originalData = dashboardData;
  Object.assign(dashboardData, filteredData);
  
  const cards = [
    { title: 'COST PREDICTED', component: <CostPredictedChart />, height: '240px', accent: '#00c853' },
    { title: 'CHANGE IN COST', component: <ChangeInCostChart selectedPeriod={selectedPeriod} />, height: '240px', accent: '#00c853' },
    { title: 'USAGE ESTIMATE', component: <UsageEstimateChart />, height: '240px', accent: '#e6526d' },
    { title: 'ACTIVE APPLIANCES', component: <ActiveAppliances />, height: '240px', accent: '#ffd600' },
    { title: 'ENERGY INTENSITY', component: <EnergyIntensity />, height: '240px', accent: '#00c853' },
    { title: 'CARBON FOOTPRINT', component: <CarbonFootprint />, height: '240px', accent: '#ff6b6b' }
  ];

  return (
    <div style={{ padding: '32px', backgroundColor: '#0f172a', minHeight: '100vh' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px', marginBottom: '24px' }}>
        <React.Suspense fallback={<div className="glass-light" style={{ padding: 16, borderRadius: 12 }}></div>}>
          <ErrorBoundary fallback={<div className="glass-light" style={{ padding: 16, borderRadius: 12 }}></div>}>
            <AIInsightsPanel />
          </ErrorBoundary>
        </React.Suspense>
      </div>
      {/* Time Range Selector */}
      <div style={{ marginBottom: '28px', display: 'flex', alignItems: 'center' }}>
        <div style={{ 
          display: 'flex', 
          gap: '4px', 
          backgroundColor: 'rgba(30, 58, 95, 0.3)', 
          padding: '4px', 
          borderRadius: '24px',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          {['TODAY', 'MONTH', 'YEAR'].map((period) => (
            <button
              key={period}
              style={{
                backgroundColor: period === selectedPeriod ? 'rgba(42, 74, 107, 0.8)' : 'transparent',
                color: period === selectedPeriod ? 'white' : 'rgba(255,255,255,0.6)',
                border: 'none',
                padding: '8px 20px',
                borderRadius: '20px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: period === selectedPeriod ? '600' : '500',
                transition: 'all 0.2s ease',
                letterSpacing: '0.5px'
              }}
              onClick={() => setSelectedPeriod(period)}
              onMouseEnter={(e) => {
                if (period !== selectedPeriod) {
                  e.target.style.backgroundColor = 'rgba(42, 74, 107, 0.4)';
                  e.target.style.color = 'rgba(255,255,255,0.8)';
                }
              }}
              onMouseLeave={(e) => {
                if (period !== selectedPeriod) {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = 'rgba(255,255,255,0.6)';
                }
              }}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '20px',
        marginBottom: '32px'
      }}>
        {cards.map((card, index) => (
          <div key={index} style={{
            backgroundColor: 'rgba(30, 58, 95, 0.4)',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
            height: card.height,
            border: '1px solid rgba(255,255,255,0.05)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            position: 'relative',
            overflow: 'hidden',
            backdropFilter: 'blur(4px)'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 24px rgba(0,0,0,0.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 16px rgba(0,0,0,0.2)';
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '3px',
              backgroundColor: card.accent,
              opacity: 0.8
            }}></div>
            <h3 style={{
              color: 'rgba(255,255,255,0.8)',
              fontSize: '12px',
              textTransform: 'uppercase',
              margin: '0 0 16px 0',
              letterSpacing: '1px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center'
            }}>
              <span style={{
                width: '6px',
                height: '6px',
                backgroundColor: card.accent,
                borderRadius: '50%',
                marginRight: '8px'
              }}></span>
              {card.title}
            </h3>
            {card.component}
          </div>
        ))}
      </div>

      {/* Energy Tip */}
      <div style={{
        backgroundColor: 'rgba(30, 58, 95, 0.3)',
        borderRadius: '12px',
        padding: '20px',
        color: 'white',
        fontSize: '14px',
        border: '1px solid rgba(255,255,255,0.1)',
        backdropFilter: 'blur(4px)'
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start' }}>
          <span style={{ 
            fontWeight: '600',
            color: '#00c853',
            marginRight: '12px',
            fontSize: '16px'
          }}>💡</span>
          <div>
            <span style={{ fontWeight: '600', color: 'rgba(255,255,255,0.9)' }}>Energy Tip:</span>
            <span style={{ marginLeft: '8px', opacity: 0.8 }}>
              On warm days, setting a programmable thermostat to a higher setting when you are not at home can help reduce your energy costs by approximately 10 percent.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardContent;