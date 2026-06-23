import { NavLink, useNavigate } from 'react-router-dom'
import { Film, LayoutDashboard, LogOut } from 'lucide-react'
import { useStore } from '../store/useStore'

function AppShell({ title, eyebrow, children }) {
  const resetApp = useStore((state) => state.resetApp)
  const navigate = useNavigate()

  const handleReset = () => {
    resetApp()
    navigate('/')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
        </div>
        <nav className="topbar__nav" aria-label="Main navigation">
          <NavLink to="/dashboard" className="icon-link" title="Dashboard">
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/movies" className="icon-link" title="Movies">
            <Film size={18} />
            <span>Movies</span>
          </NavLink>
          <button type="button" className="icon-button" onClick={handleReset} title="Reset app">
            <LogOut size={18} />
          </button>
        </nav>
      </header>
      {children}
    </div>
  )
}

export default AppShell
