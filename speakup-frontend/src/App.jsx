
import { useEffect, useState, useCallback } from 'react'
import {
  Routes,
  Route,
  Navigate
} from 'react-router-dom'

import Home from './Components/Home'
import Auth from './components/Auth'
import Dashboard from './components/Dashboard'
import api from './api'

export default function App() {

  const [user, setUser] = useState(null)
  const [checkingAuth, setCheckingAuth] = useState(true)

  useEffect(() => {
    let mounted = true

    async function verifyUser() {
      const token = localStorage.getItem('speakupToken')

      if (!token) {
        setCheckingAuth(false)
        return
      }

      try {
        const { data } = await api.get('/dashboard')

        if (mounted) {
          setUser({
            fullName: data.fullName,
            email: data.email
          })
        }
      } catch {
        localStorage.removeItem('speakupToken')
        localStorage.removeItem('speakupName')
        localStorage.removeItem('speakupEmail')

        if (mounted) setUser(null)
      } finally {
        if (mounted) setCheckingAuth(false)
      }
    }

    verifyUser()

    return () => {
      mounted = false
    }
  }, [])

  const handleAuth = useCallback((data) => {
    setUser({
      fullName: data.fullName,
      email: data.email
    })
  }, [])

  const handleLogout = useCallback(() => {
    localStorage.removeItem('speakupToken')
    localStorage.removeItem('speakupName')
    localStorage.removeItem('speakupEmail')
    setUser(null)
  }, [])

  if (checkingAuth) {
    return <div className="loading-screen">Loading SpeakUp...</div>
  }

  return (
    <Routes>

      {/* Public Home Page */}
      <Route
        path="/"
        element={<Home user={user} />}
      />

      {/* Login */}
      <Route
        path="/login"
        element={
          user
            ? <Navigate to="/" replace />
            : <Auth mode="login" onAuth={handleAuth} />
        }
      />

      {/* Register */}
      <Route
        path="/register"
        element={
          user
            ? <Navigate to="/" replace />
            : <Auth mode="register" onAuth={handleAuth} />
        }
      />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          user
            ? <Dashboard
                user={user}
                onLogout={handleLogout}
              />
            : <Navigate to="/login" replace />
        }
      />

      {/* Unknown URL */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  )
}
