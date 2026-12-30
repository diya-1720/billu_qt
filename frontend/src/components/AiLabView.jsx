import { useState } from 'react'
import { ArrowRight, FlaskConical, Send } from 'lucide-react'
import { analyzeManualSignal } from '../services/api'

const PRESETS = [
  {
    label: 'Water Crisis (Hinglish)',
    text: 'Subah se sector 14 mein paani nahi aa raha, jo aa raha hai wo bilkul ganda hai!',
  },
  {
    label: 'UPI Bug (Hinglish)',
    text: 'Update ke baad UPI se paise kat gaye par order confirm nahi hua, refund do!',
  },
  {
    label: 'Exam Portal 502 (Hinglish)',
    text: 'Kal exam hai aur portal abhi tak 502 error de raha hai, admit card download nahi ho raha',
  },
  {
    label: 'Traffic Bottleneck (English)',
    text: 'Heavy waterlogging at Silk Board underpass causing 45 minute feeder bus delay',
  },
]

export default function AiLabView({ mode }) {
  const [text, setText] = useState(PRESETS[0].text)
  const [result, setResult] = useState(null)
  const [running, setRunning] = useState(false)

  const runPipeline = async (input = text) => {
    if (!input.trim()) return
    setRunning(true)
    try {
      const res = await analyzeManualSignal(input, mode)
      setResult(res)
    } finally {
      setRunning(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
          Hinglish NLP &amp; Signal Explainability Lab
        </h1>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
          Inspect every transformation inside the Pulse pipeline—from noisy Hinglish text to cluster routing.
        </p>
      </div>

      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 600, fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: 7 }}>
            <FlaskConical size={16} color="var(--purple)" />
            Test Signal Input
          </span>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                className="pill-btn"
                onClick={() => {
                  setText(p.text)
                  runPipeline(p.text)
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <textarea
          className="textarea"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste any Hinglish or English social post, tweet, or app review..."
        />

        <div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => runPipeline(text)}
            disabled={running}
          >
            <Send size={14} />
            {running ? 'Running Pipeline...' : 'Run 4-Stage Pipeline'}
          </button>
        </div>
      </section>

      {result && (
        <section className="two-col">
          {/* Stage 1 & 2 */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="badge accent">Stage 1 &amp; 2 · Language &amp; Hinglish Normalization</div>
            <div className="explain-box">
              <div className="explain-label">Detected Language</div>
              <div className="explain-val">{result.language}</div>
            </div>

            <div className="explain-box">
              <div className="explain-label">Hinglish Word Mappings Found</div>
              <div className="badge-row" style={{ marginTop: 8 }}>
                {result.hinglishReplacements?.length > 0 ? (
                  result.hinglishReplacements.map((pair, idx) => (
                    <span key={`${pair.from}-${idx}`} className="badge emerging mono">
                      {pair.from} <ArrowRight size={11} /> {pair.to}
                    </span>
                  ))
                ) : (
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    No Hinglish slang substitutions required
                  </span>
                )}
              </div>
            </div>

            <div className="explain-box">
              <div className="explain-label">Cleaned Semantic String</div>
              <div className="mono" style={{ fontSize: '0.82rem', marginTop: 6, color: 'var(--purple)', fontWeight: 600 }}>
                {result.normalizedText}
              </div>
            </div>
          </div>

          {/* Stage 3 & 4 */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="badge emerging">Stage 3 &amp; 4 · Urgency Scoring &amp; Cluster Routing</div>

            <div className="explain-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span className="explain-label">Urgency Score</span>
                <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                  {result.urgencyScore} / 100
                </span>
              </div>
              <div style={{ height: 8, background: 'var(--bg-elevated)', borderRadius: 999, overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${result.urgencyScore}%`,
                    height: '100%',
                    background:
                      result.urgencyScore >= 65
                        ? 'var(--danger)'
                        : result.urgencyScore >= 40
                        ? 'var(--warning)'
                        : 'var(--success)',
                  }}
                />
              </div>
            </div>

            <div className="explain-box">
              <div className="explain-label">Emotion &amp; Severity</div>
              <div className="explain-val" style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 6 }}>
                <span className={`badge ${result.severity === 'high' ? 'critical' : 'success'}`}>
                  {result.emotion}
                </span>
                <span className="badge neutral mono">Impact: {result.simulatedZDelta}</span>
              </div>
            </div>

            <div className="explain-box">
              <div className="explain-label">Assigned Issue Cluster</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, marginTop: 6 }}>
                {result.predictedCluster}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: 6 }}>
                {result.note}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
