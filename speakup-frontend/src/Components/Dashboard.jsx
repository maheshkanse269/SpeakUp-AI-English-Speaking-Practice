
import { useEffect, useState } from 'react'
import {
  Volume2,
  LayoutDashboard,
  Mic,
  BookOpen,
  MessageCircle,
  History,
  LogOut,
  Target,
  Sparkles,
  Send,
  UserRound,
  Settings
} from 'lucide-react'

import api from '../api'

export default function Dashboard({ user, onLogout }) {

  const [activeTab, setActiveTab] = useState('overview')

  const [challenge, setChallenge] = useState(null)
  const [history, setHistory] = useState([])

  const [draft, setDraft] = useState('')
  const [notice, setNotice] = useState('')

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {

    let mounted = true

    async function loadData() {

      try {

        const [challengeResponse, historyResponse] =
          await Promise.all([
            api.get('/challenges/daily'),
            api.get('/transcripts')
          ])

        if (mounted) {
          setChallenge(challengeResponse.data)
          setHistory(historyResponse.data)
        }

      } catch (error) {

        if (error.response?.status === 401) {
          onLogout()
        } else {
          setNotice('Unable to load dashboard information.')
        }

      } finally {

        if (mounted) setLoading(false)

      }

    }

    loadData()

    return () => {
      mounted = false
    }

  }, [onLogout])


  async function savePractice() {

    if (!draft.trim()) {
      setNotice('Please enter your speaking practice.')
      return
    }

    setSaving(true)
    setNotice('')

    try {

      const { data } = await api.post(
        '/transcripts',
        {
          content: draft.trim(),
          topic: challenge?.title || 'Speaking Practice'
        }
      )

      setHistory(prev => [data, ...prev])
      setDraft('')

      setNotice('Practice saved successfully!')

    } catch (error) {

      if (error.response?.status === 401) {
        onLogout()
      } else {
        setNotice('Unable to save practice. Try again.')
      }

    } finally {

      setSaving(false)

    }

  }


  function renderOverview() {

    return (
      <>
        <section className="stats">

          <div className="stat">
            <span className="stat-icon purple">
              <Target />
            </span>

            <div>
              <small>Daily Goal</small>
              <strong>20 min</strong>
              <span>Practice every day</span>
            </div>
          </div>

          <div className="stat">
            <span className="stat-icon orange">
              <Mic />
            </span>

            <div>
              <small>Practice Sessions</small>
              <strong>{history.length}</strong>
              <span>Saved transcripts</span>
            </div>
          </div>

          <div className="stat">
            <span className="stat-icon green">
              <Sparkles />
            </span>

            <div>
              <small>Learning Status</small>
              <strong>Active</strong>
              <span>Keep improving</span>
            </div>
          </div>

        </section>

        {renderPractice()}
        {renderHistory()}

      </>
    )

  }


  function renderPractice() {

    return (
      <section className="content-grid">

        <article className="challenge card">

          <div className="card-top">
            <span className="tag">
              <Target size={14} />
              DAILY CHALLENGE
            </span>

            <span className="duration">2 min</span>
          </div>

          <h3>
            {challenge?.title || 'Daily Speaking Challenge'}
          </h3>

          <p className="prompt">
            {challenge?.prompt ||
              'Introduce yourself and describe your goals.'
            }
          </p>

          <label className="write-label">
            Your Speaking Practice
          </label>

          <textarea
            value={draft}
            onChange={e => setDraft(e.target.value)}
            placeholder="Write your English speaking practice here..."
          />

          {notice && (
            <p className="notice">{notice}</p>
          )}

          <button
            className="primary"
            onClick={savePractice}
            disabled={saving}
          >
            <Send size={16} />
            {saving ? 'Saving...' : 'Save Practice'}
          </button>

        </article>

        <article className="tips card">

          <span className="tag soft">
            <Sparkles size={14} />
            QUICK TIP
          </span>

          <h3>Speak Without Fear!</h3>

          <p>
            Do not worry about mistakes.
            Speak every day and improve gradually.
          </p>

          <div className="tip-rule" />

          <div className="tip-step">
            <span>01</span>
            <div>
              <b>Think in English</b>
              <small>Build simple English sentences.</small>
            </div>
          </div>

          <div className="tip-step">
            <span>02</span>
            <div>
              <b>Speak Out Loud</b>
              <small>Practise speaking daily.</small>
            </div>
          </div>

          <div className="tip-step">
            <span>03</span>
            <div>
              <b>Improve Yourself</b>
              <small>Learn from your mistakes.</small>
            </div>
          </div>

        </article>

      </section>
    )

  }


  function renderHistory() {

    return (
      <section className="history card">

        <div className="history-head">

          <div>
            <span className="eyebrow">YOUR JOURNEY</span>
            <h3>Recent Practice</h3>
          </div>

          <span className="history-count">
            {history.length} Saved
          </span>

        </div>

        {history.length === 0 ? (

          <p className="empty">
            No practice available yet.
            Start your first speaking challenge!
          </p>

        ) : (

          history.slice(0, 10).map(item => (

            <div className="history-row" key={item.id}>

              <span className="history-icon">
                <Mic size={17} />
              </span>

              <div>

                <b>{item.topic || 'Speaking Practice'}</b>

                <small>
                  {item.createdAt
                    ? new Date(item.createdAt).toLocaleString()
                    : ''
                  }
                </small>

                <p>{item.content}</p>

              </div>

            </div>

          ))

        )}

      </section>
    )

  }


  const menu = [
    { id: 'overview', name: 'Overview', icon: LayoutDashboard },
    { id: 'practice', name: 'Speaking Practice', icon: Mic },
    { id: 'history', name: 'Practice History', icon: History },
    { id: 'vocabulary', name: 'Vocabulary', icon: BookOpen },
    { id: 'teacher', name: 'AI Teacher', icon: MessageCircle },
    { id: 'profile', name: 'My Profile', icon: UserRound }
  ]


  return (

    <div className="app-shell">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <span className="brand-icon">
            <Volume2 />
          </span>

          <span>Speak<span>Up</span></span>
        </div>

        <div className="side-label">MAIN MENU</div>

        {menu.map(item => {

          const Icon = item.icon

          return (
            <button
              key={item.id}
              className={`nav-item ${
                activeTab === item.id ? 'active' : ''
              }`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={18} />
              {item.name}

              {['vocabulary', 'teacher'].includes(item.id) && (
                <span className="soon">Soon</span>
              )}
            </button>
          )

        })}

        <div className="side-bottom">

          <div className="user-mini">

            <div className="avatar">
              {(user?.fullName || 'S').charAt(0).toUpperCase()}
            </div>

            <div>
              <b>{user?.fullName || 'Learner'}</b>
              <small>English Learner</small>
            </div>

          </div>

          <button
            className="logout"
            onClick={onLogout}
          >
            <LogOut size={17} />
            Logout
          </button>

        </div>

      </aside>


      {/* MAIN */}

      <main className="main">

        <header className="topbar">

          <div>
            <span className="eyebrow">
              YOUR LEARNING SPACE
            </span>

            <h2>
              {menu.find(item => item.id === activeTab)?.name}
            </h2>
          </div>

          <div className="top-user">
            <span className="online-dot" />
            Welcome, {user?.fullName?.split(' ')[0]}
          </div>

        </header>


        <section className="welcome">

          <div>

            <span className="eyebrow light">
              KEEP LEARNING
            </span>

            <h1>
              Hello, {user?.fullName?.split(' ')[0] || 'Learner'}! 👋
            </h1>

            <p>
              Every day is a new opportunity to improve your English.
            </p>

          </div>

          <div className="welcome-mark">
            <Volume2 size={58} />
          </div>

        </section>


        {loading ? (

          <div className="card">
            Loading your dashboard...
          </div>

        ) : (

          <>

            {notice && activeTab !== 'overview' && (
              <p className="notice">{notice}</p>
            )}

            {activeTab === 'overview' && renderOverview()}

            {activeTab === 'practice' && renderPractice()}

            {activeTab === 'history' && renderHistory()}

            {activeTab === 'vocabulary' && (
              <section className="card">
                <BookOpen size={35} />
                <h3>Vocabulary Learning</h3>
                <p>New vocabulary lessons are coming soon!</p>
              </section>
            )}

            {activeTab === 'teacher' && (
              <section className="card">
                <MessageCircle size={35} />
                <h3>AI English Teacher</h3>
                <p>Interactive AI English lessons are coming soon!</p>
              </section>
            )}

            {activeTab === 'profile' && (
              <section className="card">
                <UserRound size={35} />
                <h3>My Profile</h3>
                <p><b>Name:</b> {user?.fullName}</p>
                <p><b>Email:</b> {user?.email}</p>
              </section>
            )}

          </>

        )}

        <footer>
          © 2026 SpeakUp · Learn a little. Speak a lot.
        </footer>

      </main>

    </div>

  )

}
