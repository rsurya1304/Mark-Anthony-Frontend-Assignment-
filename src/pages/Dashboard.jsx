import { Link } from 'react-router-dom'
import { ArrowRight, Film } from 'lucide-react'
import AppShell from '../components/AppShell'
import NewsWidget from '../components/NewsWidget'
import NotesWidget from '../components/NotesWidget'
import TimerWidget from '../components/TimerWidget'
import UserProfile from '../components/UserProfile'
import WeatherWidget from '../components/WeatherWidget'

function Dashboard() {
  return (
    <AppShell title="Super Dashboard" eyebrow="Personal command center">
      <main className="dashboard-grid">
        <UserProfile />
        <WeatherWidget />
        <NewsWidget />
        <TimerWidget />
        <NotesWidget />
        <section className="widget discovery-widget">
          <div>
            <p className="widget-label">Entertainment</p>
            <h2>Fresh picks from your selected categories</h2>
            <p>
              Browse movie cards grouped by interest and open the modal to inspect rating,
              runtime, plot, and cast.
            </p>
          </div>
          <Link to="/movies" className="primary-action">
            <Film size={18} />
            Discover movies
            <ArrowRight size={18} />
          </Link>
        </section>
      </main>
    </AppShell>
  )
}

export default Dashboard
