import { format } from 'date-fns'
import { Link, useLocation } from 'react-router-dom'
import './Layout.css'

export default function Layout({ title, children }) {
  const today = format(new Date(), 'MMMM, do yyyy')
  const location = useLocation()
  
  const isActive = (path) => {
    return location.pathname === path
  }
  
  return (
    <div className="layout-shell">
      <aside className="layout-sidebar">
        <div className="layout-brand">GridSense</div>
        <nav className="layout-nav">
          <Link to="/dashboard" className={isActive('/dashboard') ? 'active' : ''}>
            <span className="nav-icon">⊞</span>
            Dashboard
          </Link>
          <Link to="/cost" className={isActive('/cost') ? 'active' : ''}>
            <span className="nav-icon">📄</span>
            Cost
          </Link>
          <Link to="/appliances" className={isActive('/appliances') ? 'active' : ''}>
            <span className="nav-icon">💡</span>
            Appliances
          </Link>
          <Link to="/usage-by-rooms" className={isActive('/usage-by-rooms') ? 'active' : ''}>
            <span className="nav-icon">🏠</span>
            Usage by Rooms
          </Link>
          <Link to="/emissions" className={isActive('/emissions') ? 'active' : ''}>
            <span className="nav-icon">☁️</span>
            Emissions
          </Link>
          <Link to="/heatmap" className={isActive('/heatmap') ? 'active' : ''}>
            <span className="nav-icon">🗺️</span>
            Heatmap
          </Link>
          <Link to="/reports" className={isActive('/reports') ? 'active' : ''}>
            <span className="nav-icon">⬇️</span>
            Reports
          </Link>
        </nav>
      </aside>
      <main className="layout-main">
        <header className="layout-header" style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          borderBottom: '1px solid rgba(255,255,255,0.1)'
        }}>
          <h1 style={{
            color: 'white',
            fontSize: '28px',
            fontWeight: '600',
            margin: '0',
            letterSpacing: '-0.5px'
          }}>{title}</h1>
          <div className="layout-date" style={{
            color: 'rgba(255,255,255,0.7)',
            fontSize: '14px'
          }}>{today}</div>
        </header>
        <section className="layout-content" style={{
          backgroundColor: '#0f172a'
        }}>
          {children}
        </section>
      </main>
    </div>
  )
}