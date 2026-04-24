import { useState } from 'react'
import './App.css'

const API = 'http://localhost:3004'

function LandingPage({ data }) {
  const { name, tagline, description, badge, color, emoji, features, testimonials, pricing, cta, footer } = data

  return (
    <div className="landing" style={{ '--brand': color }}>

      {/* NAV */}
      <nav className="lp-nav">
        <div className="lp-logo">{emoji} {name}</div>
        <div className="lp-nav-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <button className="lp-btn-outline">Log in</button>
          <button className="lp-btn-primary">{cta}</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="lp-hero">
        <span className="lp-badge">{badge}</span>
        <h1>{tagline}</h1>
        <p>{description}</p>
        <div className="lp-hero-btns">
          <button className="lp-btn-primary lp-btn-lg">{cta} →</button>
          <button className="lp-btn-ghost">Watch demo</button>
        </div>
        <div className="lp-hero-mockup">
          <div className="mockup-bar"><span /><span /><span /></div>
          <div className="mockup-body">
            <div className="mockup-line w80" />
            <div className="mockup-line w60" />
            <div className="mockup-line w90" />
            <div className="mockup-line w40" />
            <div className="mockup-card">
              <div className="mockup-line w70" />
              <div className="mockup-line w50" />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="lp-section" id="features">
        <div className="lp-section-label">Features</div>
        <h2>Everything you need</h2>
        <div className="lp-features">
          {features.map((f, i) => (
            <div className="lp-feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="lp-section lp-section-alt">
        <div className="lp-section-label">Testimonials</div>
        <h2>Loved by teams everywhere</h2>
        <div className="lp-testimonials">
          {testimonials.map((t, i) => (
            <div className="lp-testimonial" key={i}>
              <p>"{t.text}"</p>
              <div className="lp-testimonial-author">
                <span className="testimonial-avatar">{t.avatar}</span>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="lp-section" id="pricing">
        <div className="lp-section-label">Pricing</div>
        <h2>Simple, transparent pricing</h2>
        <div className="lp-pricing">
          {pricing.map((p, i) => (
            <div className={`lp-plan ${p.highlight ? 'lp-plan-highlight' : ''}`} key={i}>
              {p.highlight && <div className="popular-badge">Most Popular</div>}
              <div className="plan-name">{p.plan}</div>
              <div className="plan-price">{p.price}<span>{p.period}</span></div>
              <ul>
                {p.features.map((f, j) => <li key={j}>✓ {f}</li>)}
              </ul>
              <button className={p.highlight ? 'lp-btn-primary' : 'lp-btn-outline'}>{p.cta}</button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="lp-cta-banner">
        <h2>Ready to get started?</h2>
        <p>{footer}</p>
        <button className="lp-btn-primary lp-btn-lg">{cta} →</button>
      </section>

      {/* FOOTER */}
      <footer className="lp-footer">
        <span>{emoji} {name}</span>
        <span>© 2025 {name}. All rights reserved.</span>
      </footer>
    </div>
  )
}

export default function App() {
  const [idea, setIdea] = useState('')
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  async function generate(val) {
    const input = val || idea
    if (!input.trim()) return
    setLoading(true)
    setError('')
    setData(null)
    try {
      const res = await fetch(`${API}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea: input }),
      })
      const json = await res.json()
      if (json.error) throw new Error(json.error)
      setData(json)
    } catch (e) {
      setError('Generation failed. Is the backend running?')
    }
    setLoading(false)
  }

  const examples = [
    'Uber but for dog walkers',
    'AI that writes your performance review',
    'Tinder for finding a co-founder',
    'Netflix but for online courses',
  ]

  return (
    <div className="app">
      {/* TOP BAR */}
      <div className="top-bar">
        <div className="top-brand">🚀 StartupGen</div>
        <div className="top-controls">
          <input
            className="idea-input"
            placeholder="Describe your startup idea..."
            value={idea}
            onChange={e => setIdea(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && generate()}
            disabled={loading}
          />
          <button className="gen-btn" onClick={() => generate()} disabled={loading || !idea.trim()}>
            {loading ? 'Generating...' : '✨ Generate'}
          </button>
          {data && (
            <button className="regen-btn" onClick={() => generate()} disabled={loading}>
              ↺ Regenerate
            </button>
          )}
        </div>
      </div>

      {/* MAIN */}
      {!data && !loading && (
        <div className="empty-state">
          <div className="empty-icon">🚀</div>
          <h2>Fake Startup Landing Page Generator</h2>
          <p>Type any startup idea and get a full, real-looking landing page in seconds.</p>
          <div className="examples">
            {examples.map((ex, i) => (
              <button key={i} className="example-chip" onClick={() => { setIdea(ex); generate(ex) }}>
                {ex}
              </button>
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div className="loading-state">
          <div className="spinner" />
          <p>Building your startup empire...</p>
        </div>
      )}

      {error && <div className="error">{error}</div>}

      {data && <LandingPage data={data} />}
    </div>
  )
}
