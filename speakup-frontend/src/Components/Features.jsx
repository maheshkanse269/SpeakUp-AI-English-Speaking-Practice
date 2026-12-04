
import {
  Mic,
  BookOpen,
  MessageCircle,
  Target,
  TrendingUp,
  Headphones
} from 'lucide-react'

const features = [
  {
    icon: Mic,
    title: 'Speaking Practice',
    description: 'Practise English speaking every day.'
  },
  {
    icon: BookOpen,
    title: 'Vocabulary Learning',
    description: 'Learn new words and improve your vocabulary.'
  },
  {
    icon: MessageCircle,
    title: 'AI English Teacher',
    description: 'Get guidance through interactive AI conversations.'
  },
  {
    icon: Target,
    title: 'Daily Challenges',
    description: 'Complete daily English speaking challenges.'
  },
  {
    icon: TrendingUp,
    title: 'Track Progress',
    description: 'Monitor your learning and practice history.'
  },
  {
    icon: Headphones,
    title: 'Listening Practice',
    description: 'Improve your English listening skills.'
  }
]

export default function Features() {
  return (
    <section className="features-section" id="features">

      <div className="section-title">
        <span>WHAT YOU WILL GET</span>
        <h2>Everything You Need to Improve</h2>
        <p>Learn English step by step with SpeakUp.</p>
      </div>

      <div className="features-grid">

        {features.map((feature, index) => {
          const Icon = feature.icon

          return (
            <article className="feature-card" key={index}>
              <div className="feature-icon">
                <Icon size={26} />
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </article>
          )
        })}

      </div>
    </section>
  )
}
