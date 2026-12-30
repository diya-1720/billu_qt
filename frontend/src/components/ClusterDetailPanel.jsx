import { useState } from 'react'
import {
  BrainCircuit,
  Check,
  Copy,
  Eye,
  MessageSquareQuote,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react'
import { tokenizeWithXRay } from '../utils/hinglishEngine'

function InteractiveVelocityChart({ series }) {
  const [hoverIdx, setHoverIdx] = useState(null)

  const width = 520
  const height = 185
  const padX = 34
  const padY = 24

  const maxVal = Math.max(
    ...series.map((d) => Math.max(d.count, d.baseline)),
    10
  )

  const getX = (index) =>
    padX + (index / Math.max(series.length - 1, 1)) * (width - padX * 2)
  const getY = (val) =>
    height - padY - (val / maxVal) * (height - padY * 2)

  const actualPoints = series.filter((d) => !d.forecast)
  const forecastStartIdx = Math.max(actualPoints.length - 1, 0)
  const forecastPoints = series.slice(forecastStartIdx)

  const toPath = (pts, startOffset = 0, key = 'count') =>
    pts
      .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i + startOffset)} ${getY(d[key])}`)
      .join(' ')

  const baselinePath = toPath(series, 0, 'baseline')
  const actualPath = toPath(actualPoints, 0, 'count')
  const forecastPath = toPath(forecastPoints, forecastStartIdx, 'count')

  const hovered = hoverIdx !== null ? series[hoverIdx] : null

  return (
    <div className="chart-box">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 8,
          gap: 8,
          flexWrap: 'wrap',
          fontSize: '0.76rem',
          color: 'var(--text-secondary)',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <TrendingUp size={14} color="var(--accent)" />
          Hourly Mention Velocity vs. Baseline
        </span>
        {hovered ? (
          <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.74rem' }}>
            {hovered.hour} · Actual: {hovered.count} · Baseline: {hovered.baseline} · Z={hovered.z ?? '—'}σ
          </span>
        ) : (
          <span className="mono" style={{ fontSize: '0.71rem' }}>
            Hover chart to inspect · Solid: Actual · Dashed: Forecast
          </span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', height: 'auto', display: 'block' }}
        onMouseLeave={() => setHoverIdx(null)}
      >
        {[0.25, 0.5, 0.75, 1].map((step) => {
          const y = height - padY - step * (height - padY * 2)
          return (
            <line
              key={step}
              x1={padX}
              y1={y}
              x2={width - padX}
              y2={y}
              stroke="var(--border)"
              strokeDasharray="3 3"
            />
          )
        })}

        <path d={baselinePath} fill="none" stroke="#9ca3af" strokeWidth="1.8" strokeDasharray="4 4" />
        <path d={actualPath} fill="none" stroke="#0d7a6f" strokeWidth="2.6" strokeLinecap="round" />

        {forecastPoints.length > 1 && (
          <path d={forecastPath} fill="none" stroke="#4338ca" strokeWidth="2.4" strokeDasharray="5 4" />
        )}

        {/* Vertical Crosshair on Hover */}
        {hoverIdx !== null && (
          <line
            x1={getX(hoverIdx)}
            y1={padY / 2}
            x2={getX(hoverIdx)}
            y2={height - padY}
            stroke="rgba(13, 122, 111, 0.45)"
            strokeWidth="1.3"
          />
        )}

        {series.map((d, i) => {
          const cx = getX(i)
          const cy = getY(d.count)
          const isHovered = hoverIdx === i
          return (
            <g key={d.hour} onMouseEnter={() => setHoverIdx(i)} style={{ cursor: 'crosshair' }}>
              {/* Invisible wide hit target for easy hover on touch/desktop */}
              <rect
                x={cx - 18}
                y={0}
                width={36}
                height={height}
                fill="transparent"
              />
              {d.onset && (
                <>
                  <circle cx={cx} cy={cy} r={9} fill="rgba(200, 30, 30, 0.14)" stroke="#c81e1e" strokeWidth="1.5" />
                  <text x={cx} y={Math.max(12, cy - 13)} textAnchor="middle" fill="#c81e1e" fontSize="8.5" fontWeight="700">
                    ONSET
                  </text>
                </>
              )}
              <circle
                cx={cx}
                cy={cy}
                r={isHovered ? 6 : d.forecast ? 3.5 : 4.2}
                fill={d.forecast ? '#4338ca' : '#0d7a6f'}
              />
              <text
                x={cx}
                y={height - 5}
                textAnchor="middle"
                fill={isHovered ? '#14171a' : '#6b7280'}
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {d.hour}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

function XRayText({ text, enabled }) {
  if (!enabled) return <>{text}</>
  const segments = tokenizeWithXRay(text)
  return (
    <>
      {segments.map((seg) => {
        if (seg.type === 'hinglish' || seg.type === 'hinglish-urgent') {
          return (
            <span
              key={seg.id}
              className={seg.type === 'hinglish-urgent' ? 'xray-urgent' : 'xray-hinglish'}
              title={`Normalized: ${seg.normalized}`}
            >
              {seg.raw}
            </span>
          )
        }
        if (seg.type === 'urgent') {
          return (
            <span key={seg.id} className="xray-urgent">
              {seg.raw}
            </span>
          )
        }
        return <span key={seg.id}>{seg.raw}</span>
      })}
    </>
  )
}

export default function ClusterDetailPanel({ cluster }) {
  const [xrayMode, setXrayMode] = useState(true)
  const [copied, setCopied] = useState(false)

  if (!cluster) {
    return (
      <div className="card">
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          Select an issue cluster on the left to inspect its statistical breakdown and evidence posts.
        </p>
      </div>
    )
  }

  const handleCopy = async () => {
    const summary = `[Pulse Alert] ${cluster.title} (${cluster.severity.toUpperCase()}, Z=${cluster.zScore}σ, +${cluster.velocityPct}%)\nWhy: ${cluster.whyTrending}\nAction: ${cluster.recommendedAction || 'Investigate immediately'}`
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard may be blocked in non-HTTPS contexts; ignore silently
    }
  }

  return (
    <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 15 }} aria-label="Cluster Inspector">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
        <div>
          <div className="badge-row" style={{ marginBottom: 8 }}>
            <span className={`badge ${cluster.severity}`}>
              {cluster.severity.toUpperCase()} PRIORITY
            </span>
            <span className="badge emerging">{cluster.forecastNext6h}</span>
            {cluster.onsetHour && (
              <span className="badge neutral mono">Onset {cluster.onsetHour}</span>
            )}
          </div>
          <h2 style={{ fontSize: '1.12rem', fontWeight: 700 }}>{cluster.title}</h2>
        </div>

        <button type="button" className="btn btn-ghost btn-sm" onClick={handleCopy}>
          {copied ? <Check size={13} color="var(--success)" /> : <Copy size={13} />}
          {copied ? 'Copied!' : 'Copy Brief'}
        </button>
      </div>

      <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
        {cluster.whyTrending}
      </p>

      {cluster.recommendedAction && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 8,
            padding: '10px 12px',
            borderRadius: 8,
            background: 'rgba(56, 189, 248, 0.08)',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            fontSize: '0.81rem',
          }}
        >
          <ShieldAlert size={15} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            <strong>Recommended Action:</strong> {cluster.recommendedAction}
          </span>
        </div>
      )}

      {/* Model Explainability Strip */}
      <div className="explain-grid">
        <div className="explain-box">
          <div className="explain-label">Anomaly Z-Score</div>
          <div className="explain-val mono" style={{ color: 'var(--accent)' }}>
            {cluster.zScore} σ
          </div>
        </div>
        <div className="explain-box">
          <div className="explain-label">Dominant Emotion</div>
          <div className="explain-val">{cluster.primaryEmotion}</div>
        </div>
        <div className="explain-box">
          <div className="explain-label">Mentions / Velocity</div>
          <div className="explain-val mono" style={{ color: 'var(--success)' }}>
            {cluster.mentionCount} (+{cluster.velocityPct}%)
          </div>
        </div>
      </div>

      <InteractiveVelocityChart series={cluster.hourlySeries} />

      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.8rem',
            fontWeight: 600,
            marginBottom: 8,
            color: 'var(--text-secondary)',
          }}
        >
          <BrainCircuit size={15} color="var(--purple)" />
          Top Auto-Extracted Cluster Terms
        </div>
        <div className="badge-row">
          {cluster.keywords.map((kw) => (
            <span key={kw} className="badge neutral mono">
              #{kw}
            </span>
          ))}
        </div>
      </div>

      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            flexWrap: 'wrap',
            marginBottom: 10,
          }}
        >
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.8rem',
              fontWeight: 600,
              color: 'var(--text-secondary)',
            }}
          >
            <MessageSquareQuote size={15} color="var(--accent)" />
            Evidence Signals
          </span>

          <button
            type="button"
            className={`pill-btn ${xrayMode ? 'active' : ''}`}
            onClick={() => setXrayMode((v) => !v)}
            title="Highlight Hinglish & urgency tokens detected by Pulse NLP"
          >
            <Eye size={11} style={{ marginRight: 4, verticalAlign: '-1px' }} />
            NLP X-Ray: {xrayMode ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="post-list">
          {cluster.posts.map((post) => (
            <article key={post.id} className="post-item">
              <div className="post-meta">
                <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {post.source} · {post.language}
                </span>
                <span>
                  {post.emotion} · {post.time}
                </span>
              </div>
              <p style={{ fontSize: '0.84rem', lineHeight: 1.55 }}>
                <XRayText text={post.text} enabled={xrayMode} />
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
