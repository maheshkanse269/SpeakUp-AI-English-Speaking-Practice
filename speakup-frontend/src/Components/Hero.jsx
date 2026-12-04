
import { Link } from 'react-router-dom'
import { ArrowRight, Mic, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">

        <span className="hero-label">
          ✨ YOUR ENGLISH LEARNING PARTNER
        </span>

        <h1>
          Speak English
          <br />
          with <span>Confidence.</span>
        </h1>

        <p>
          Improve your English speaking skills with daily
          practice, vocabulary learning and AI-powered
          guidance. Your journey to fluent English starts here!
        </p>

        <div className="hero-buttons">
          <Link to="/register" className="hero-primary">
            Start Learning <ArrowRight size={18} />
          </Link>

          <Link to="/login" className="hero-secondary">
            Login
          </Link>
        </div>

        <div className="hero-points">
          <span><Mic size={16} /> Speaking Practice</span>
          <span><Sparkles size={16} /> AI Learning</span>
        </div>

      </div>

      <div className="hero-visual">
        <div className="hero-circle">
          <Mic size={65} />
        </div>

        <div className="floating-card card-one">
          <span>🎯</span>
          <div>
            <b>Daily Practice</b>
            <small>Improve every day</small>
          </div>
        </div>

        <div className="floating-card card-two">
          <span>💬</span>
          <div>
            <b>Speak with confidence</b>
            <small>Your voice matters!</small>
          </div>
        </div>
      </div>
    </section>
  )
}
