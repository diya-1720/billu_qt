import { useState } from 'react'
import { Send, Terminal } from 'lucide-react'
import { analyzeManualSignal } from '../services/api'

export default function SignalSimulator({ mode, sources }) {
  const [text, setText] = useState(
    mode === 'civic'
      ? 'Subah se sector 14 mein paani nahi aa raha, municipal helpline bhi band hai!'
      : 'App v4.2.1 update ke baad UPI se paise kat gaye par order confirm nahi hua'
  )
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleAnalyze(e) {
    e.preventDefault()
    if (!text.trim()) return
    setLoading(true)
    try {
      const res = await analyzeManualSignal(text, mode)
      setResult(res)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <div className="section-header" style={{ marginBottom: 6 }}>
          <h2 className="section-title">
            <Terminal size={18} color="var(--purple)" />
            Manual Signal Sandbox (Test Hinglish / English)
          </h2>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Paste any social post or review below to preview how Pulse detects language, urgency, and cluster routing.
        </p>
      </div>

      <form className="sim-form" onSubmit={handleAnalyze}>
        <textarea
          className="sim-textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type an English or Hinglish post..."
        />
        <button type="submit" className="primary-btn" disabled={loading}>
          <Send size={15} />
          {loading ? 'Analyzing Signal...' : 'Run Pulse Classifier'}
        </button>
      </form>

      {result && (
        <div className="explain-box" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div className="badge-row">
            <span className="badge accent">{result.language}</span>
            <span className={`badge ${result.severity === 'high' ? 'critical' : 'success'}`}>
              {result.emotion}
            </span>
          </div>
          <div style={{ fontSize: '0.84rem' }}>
            <strong>Assigned Cluster:</strong> {result.predictedCluster}
          </div>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
            {result.note}
          </div>
        </div>
      )}

      {/* Active Data Sources Status */}
      <div>
        <div
          style={{
            fontSize: '0.78rem',
            fontWeight: 600,
            color: 'var(--text-secondary)',
            marginBottom: 8,
          }}
        >
          Connected Free Data Pipelines
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {sources.map((src) => (
            <div
              key={src.name}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '0.78rem',
                background: 'var(--bg-app)',
                padding: '7px 10px',
                borderRadius: 6,
                border: '1px solid var(--border)',
              }}
            >
              <span>{src.name}</span>
              <span className="mono" style={{ color: 'var(--success)' }}>
                {src.status} · {src.rate}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
