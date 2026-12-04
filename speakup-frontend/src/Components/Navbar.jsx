
import { Link } from 'react-router-dom'
import { Volume2, LogIn, UserPlus } from 'lucide-react'

export default function Navbar({ user }) {
  return (
    <nav className="home-navbar">
      <Link to="/" className="brand">
        <span className="brand-icon"><Volume2 /></span>
        <span>Speak<span>Up</span></span>
      </Link>

      <div className="nav-links">
        <a href="#features">Features</a>
        <a href="#about">About</a>
      </div>

      <div className="nav-actions">
        <Link to="/login" className="nav-login">
          <LogIn size={16} /> Login
        </Link>

        <Link to="/register" className="nav-register">
          <UserPlus size={16} /> Register
        </Link>

        {user && (
          <Link to="/dashboard" className="nav-dashboard">
            Dashboard
          </Link>
        )}
      </div>
    </nav>
  )
}
