
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Volume2, Mail, Lock, User, ArrowRight } from 'lucide-react'
import api from '../api'

export default function Auth({ mode, onAuth }) {
  const navigate = useNavigate()
  const register = mode === 'register'

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: ''
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { data } = await api.post(
        `/auth/${mode}`,
        {
          ...form,
          email: form.email.trim().toLowerCase()
        }
      )

      localStorage.setItem('speakupToken', data.token)
      localStorage.setItem('speakupName', data.fullName)
      localStorage.setItem('speakupEmail', data.email)

      onAuth(data)
      navigate('/dashboard')

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to process your request. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-wrap">

      <section className="auth-card">

        <Link to="/" className="brand">
          <span className="brand-icon">
            <Volume2 />
          </span>
          <span>Speak<span>Up</span></span>
        </Link>

        <p className="eyebrow">
          YOUR ENGLISH, YOUR CONFIDENCE
        </p>

        <h1>
          {register ? 'Create Account' : 'Welcome Back!'}
        </h1>

        <p className="muted">
          {register
            ? 'Start your English learning journey today.'
            : 'Continue your journey towards fluent English.'
          }
        </p>

        <form onSubmit={handleSubmit}>

          {register && (
            <label>
              Full Name

              <div className="auth-input">
                <User size={18} />

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                />
              </div>
            </label>
          )}

          <label>
            Email Address

            <div className="auth-input">
              <Mail size={18} />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>
          </label>

          <label>
            Password

            <div className="auth-input">
              <Lock size={18} />

              <input
                type="password"
                name="password"
                placeholder="Minimum 8 characters"
                value={form.password}
                onChange={handleChange}
                minLength={8}
                required
                autoComplete={
                  register ? 'new-password' : 'current-password'
                }
              />
            </div>
          </label>

          {error && (
            <div className="error">
              {error}
            </div>
          )}

          <button
            className="primary full"
            type="submit"
            disabled={loading}
          >
            {loading
              ? 'Please wait...'
              : register
                ? 'Create Account'
                : 'Login'
            }

            <ArrowRight size={17} />
          </button>

        </form>

        <p className="switch">
          {register
            ? 'Already have an account?'
            : "Don't have an account?"
          }

          {' '}

          <Link to={register ? '/login' : '/register'}>
            {register ? 'Login' : 'Register'}
          </Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

        <div className="auth-note">
          ✨ Small steps every day. Speak with confidence.
        </div>

      </section>

      <aside className="auth-art">

        <div className="art-orb orb-one" />
        <div className="art-orb orb-two" />

        <div className="art-copy">

          <span className="eyebrow">
            LEARN · PRACTICE · GROW
          </span>

          <h2>
            Your voice has
            <br />
            the power to
            <br />
            <em>change your world.</em>
          </h2>

          <p>
            SpeakUp helps you improve English through
            speaking, vocabulary and daily practice.
          </p>

        </div>

      </aside>

    </main>
  )
}
