import { useState } from 'react'
import {
  ArrowRight,
  Check,
  Languages,
  Radar,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import PulseLogo from './PulseLogo'
import { runLocalSignalPipeline } from '../utils/hinglishEngine'

export default function LandingPage({ onEnterConsole }) {
  const [heroMode, setHeroMode] = useState('product')
  const [sampleText, setSampleText] = useState(
    'Update ke baad UPI se paise kat gaye par order confirm nahi hua!'
  )

  const preview = runLocalSignalPipeline(sampleText, heroMode)

  const switchPreset = (nextMode) => {
    setHeroMode(nextMode)
    setSampleText(
      nextMode === 'civic'
        ? 'Subah se sector 14 mein paani nahi aa raha, municipal tanker bhi nahi aaya!'
        : 'Update ke baad UPI se paise kat gaye par order confirm nahi hua!'
    )
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav className="landing-nav">
        <div
          className="landing-container"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}
        >
          <PulseLogo subtitle="Early Trend & Issue Intelligence" />

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onEnterConsole('civic', 'radar')}
            >
              Civic Demo
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onEnterConsole('product', 'radar')}
            >
              Open Live Console
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section with Live Interactive NLP Mini-Sandbox */}
      <section className="landing-container hero-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <span className="badge brand">
              <Sparkles size={12} />
              Zero-Keyword Discovery · Hinglish + English
            </span>
          </div>

          <h1 className="hero-title">
            Catch emerging crises &amp; app bugs{' '}
            <span className="hero-highlight">hours before</span> they blow up.
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', maxWidth: 540 }}>
            Pulse ingests free Reddit, Google News, Play Store, and Bluesky feeds—automatically
            clustering code-mixed Hinglish complaints and flagging statistical Z-score spikes
            before support queues flood.
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 6 }}>
            <button
              type="button"
              className="btn btn-accent"
              onClick={() => onEnterConsole(heroMode, 'radar')}
            >
              <Radar size={16} />
              Launch Interactive Radar
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onEnterConsole(heroMode, 'brief')}
            >
              Preview Executive Report
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 16,
              flexWrap: 'wrap',
              marginTop: 6,
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              fontWeight: 500,
            }}
          >
            <span>✓ Rolling Z-Score Anomaly Engine</span>
            <span>✓ Unsupervised Clustering</span>
            <span>✓ Print-Ready B2B Briefs</span>
          </div>
        </div>

        {/* Interactive Hero Console Card */}
        <div
          className="card"
          style={{ borderColor: 'var(--border-strong)', boxShadow: 'var(--shadow-md)', display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Languages size={15} color="var(--brand)" />
              Try Live Hinglish NLP Engine
            </span>
            <div className="mode-switch">
              <button
                type="button"
                className={`mode-btn ${heroMode === 'civic' ? 'active' : ''}`}
                onClick={() => switchPreset('civic')}
              >
                Civic Issue
              </button>
              <button
                type="button"
                className={`mode-btn ${heroMode === 'product' ? 'active' : ''}`}
                onClick={() => switchPreset('product')}
              >
                App Bug
              </button>
            </div>
          </div>

          <textarea
            className="textarea"
            rows={3}
            value={sampleText}
            onChange={(e) => setSampleText(e.target.value)}
            placeholder="Type any Hinglish or English complaint..."
          />

          <div className="explain-box" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="badge-row">
              <span className="badge accent">{preview.language}</span>
              <span className={`badge ${preview.severity === 'high' ? 'critical' : 'success'}`}>
                {preview.emotion}
              </span>
              <span className="badge neutral mono">Urgency {preview.urgencyScore}/100</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <strong>Normalized:</strong>{' '}
              <span className="mono" style={{ color: 'var(--purple)', fontWeight: 600 }}>
                {preview.normalizedText || '—'}
              </span>
            </div>
            <div style={{ fontSize: '0.8rem' }}>
              <strong>Auto-Clustered To:</strong> {preview.predictedCluster}
            </div>
          </div>
        </div>
      </section>

      {/* Why Pulse Wins Comparison */}
      <section className="landing-container" style={{ padding: '0 24px 40px' }}>
        <div className="two-col">
          <div className="card">
            <span className="badge neutral">Traditional Tools (Brandwatch / Generic Sentiment)</span>
            <h2 style={{ fontSize: '1.08rem', marginTop: 10, marginBottom: 10 }}>
              Reactive, English-Only &amp; $800+/mo
            </h2>
            <ul style={{ paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.86rem', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <li>Only tracks keywords you manually remember to type</li>
              <li>Misreads Hinglish complaints like &ldquo;paise kat gaye&rdquo; as neutral</li>
              <li>Dumps vanity pie charts without telling teams what to fix first</li>
            </ul>
          </div>

          <div className="card" style={{ borderColor: 'var(--brand)', borderLeftWidth: 4 }}>
            <span className="badge brand">
              <Zap size={12} /> Pulse Intelligence
            </span>
            <h2 style={{ fontSize: '1.08rem', marginTop: 10, marginBottom: 10 }}>
              Proactive Early-Warning Radar Built for India
            </h2>
            <ul style={{ paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.86rem', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <li>Zero-keyword unsupervised clustering discovers unknown issues automatically</li>
              <li>Hinglish normalization + multilingual semantic alignment</li>
              <li>Frequency × Urgency Matrix + 1-click Executive PDF/CSV briefs</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Transparent Commercial Pricing */}
      <section className="landing-container" style={{ padding: '8px 24px 64px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 800 }}>Built to Use, Demo &amp; Sell</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: 6 }}>
            One core ML engine packaged for hackathons, startups, and civic bodies.
          </p>
        </div>

        <div className="three-col">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontWeight: 700 }}>Community / Student</div>
            <div className="mono" style={{ fontSize: '1.65rem', fontWeight: 700 }}>₹0 / mo</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', flex: 1 }}>
              <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}><Check size={15} color="var(--success)" /> 3 Free RSS &amp; Reddit monitors</div>
              <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}><Check size={15} color="var(--success)" /> Hinglish NLP sandbox</div>
              <div style={{ display: 'flex', gap: 6 }}><Check size={15} color="var(--success)" /> CSV export</div>
            </div>
            <button type="button" className="btn btn-secondary" onClick={() => onEnterConsole('civic', 'radar')}>
              Launch Free Demo
            </button>
          </div>

          <div className="card" style={{ borderColor: 'var(--brand)', boxShadow: 'var(--shadow-md)', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 700 }}>Startup &amp; App Pro</span>
              <span className="badge brand">Most Sellable</span>
            </div>
            <div className="mono" style={{ fontSize: '1.65rem', fontWeight: 700 }}>₹1,999 / mo</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', flex: 1 }}>
              <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}><Check size={15} color="var(--success)" /> Play Store + Reddit + YouTube tracking</div>
              <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}><Check size={15} color="var(--success)" /> Instant Slack / Telegram spike alerts</div>
              <div style={{ display: 'flex', gap: 6 }}><Check size={15} color="var(--success)" /> Branded Executive PDF reports</div>
            </div>
            <button type="button" className="btn btn-accent" onClick={() => onEnterConsole('product', 'radar')}>
              Preview SaaS Mode
            </button>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={16} color="var(--accent)" /> Civic / Campus Pilot
            </div>
            <div className="mono" style={{ fontSize: '1.65rem', fontWeight: 700 }}>Custom</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', flex: 1 }}>
              <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}><Check size={15} color="var(--success)" /> Ward &amp; campus grievance feeds</div>
              <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}><Check size={15} color="var(--success)" /> Dedicated FastAPI deployment</div>
              <div style={{ display: 'flex', gap: 6 }}><Check size={15} color="var(--success)" /> Custom regional slang lexicon</div>
            </div>
            <button type="button" className="btn btn-secondary" onClick={() => onEnterConsole('civic', 'brief')}>
              View Civic Brief
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
