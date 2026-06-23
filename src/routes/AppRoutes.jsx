import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Categories from '../pages/Categories'
import Dashboard from '../pages/Dashboard'
import Movies from '../pages/Movies'
import Register from '../pages/Register'
import { useStore } from '../store/useStore'

function RequireRegistration({ children }) {
  const user = useStore((state) => state.user)
  return user?.email ? children : <Navigate to="/" replace />
}

function RequireOnboarding({ children }) {
  const user = useStore((state) => state.user)
  const categories = useStore((state) => state.categories)

  if (!user?.email) return <Navigate to="/" replace />
  if (categories.length < 3) return <Navigate to="/categories" replace />
  return children
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route
          path="/categories"
          element={
            <RequireRegistration>
              <Categories />
            </RequireRegistration>
          }
        />
        <Route
          path="/dashboard"
          element={
            <RequireOnboarding>
              <Dashboard />
            </RequireOnboarding>
          }
        />
        <Route
          path="/movies"
          element={
            <RequireOnboarding>
              <Movies />
            </RequireOnboarding>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
