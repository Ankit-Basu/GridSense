import { format } from 'date-fns'
import './layout.css'

export default function LegacyLayout({ title, children }) {
  const today = format(new Date(), 'MMMM, do yyyy')
  return (
    <div className="legacy-shell">
      <aside className="legacy-sidebar">
        <div className="legacy-brand">FUSION SMART <span className="beta">BETA</span></div>
        <nav className="legacy-nav">
          <a className="active" href="/">Dashboard</a>
          <a href="/">Cost</a>
          <a href="/">Appliances</a>
          <a href="/">Usage-by-rooms</a>
          <a href="/">Emissions</a>
        </nav>
      </aside>
      <main className="legacy-main">
        <header className="legacy-header">
          <h1>Energy Dashboard</h1>
          <div className="legacy-date">{today}</div>
        </header>
        <section className="legacy-content">
          <h2 className="legacy-section-title">{title}</h2>
          {children}
        </section>
      </main>
    </div>
  )
}