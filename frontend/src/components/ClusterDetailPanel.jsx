import { BrainCircuit, MessageSquareQuote, TrendingUp } from 'lucide-react'

function VelocitySparkChart({ series }) {
  const width = 520
  const height = 165
  const padX = 32
  const padY = 20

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

  return (
    <div className="chart-box">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 8,
          fontSize: '0.76rem',
          color: 'var(--text-secondary)',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <TrendingUp size={14} color="var(--accent)" />
          Hourly Mention Velocity vs. Baseline
        </span>
        <span className="mono" style={{ fontSize: '0.72rem' }}>
          Solid: Actual · Dashed: Forecast · Gray: Baseline
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        {/* Horizontal grid lines */}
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

        {/* Baseline */}
        <path
          d={baselinePath}
          fill="none"
          stroke="#64748b"
          strokeWidth="1.8"
          strokeDasharray="4 4"
        />

        {/* Actual volume */}
        <path
          d={actualPath}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Short-term forecast */}
        {forecastPoints.length > 1 && (
          <path
            d={forecastPath}
            fill="none"
            stroke="#a78bfa"
            strokeWidth="2.4"
            strokeDasharray="5 4"
          />
        )}

        {/* Data points & time labels */}
        {series.map((d, i) => (
          <g key={d.hour}>
            <circle
              cx={getX(i)}
              cy={getY(d.count)}
              r={d.forecast ? 3.5 : 4}
              fill={d.forecast ? '#a78bfa' : '#38bdf8'}
            />
            <text
              x={getX(i)}
              y={height - 4}
              textAnchor="middle"
              fill="#64748b"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              {d.hour}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

export default function ClusterDetailPanel({ cluster }) {
  if (!cluster) {
    return (
      <div className="card">
        <p style={{ color: 'var(--text-secondary)' }}>
          Select an issue cluster on the left to inspect its data science breakdown and evidence posts.
        </p>
      </div>
    )
  }

  return (
    <section className="card detail-stack" aria-label="Selected Cluster Inspector">
      <div>
        <div className="badge-row" style={{ marginBottom: 8 }}>
          <span className={`badge ${cluster.severity}`}>
            {cluster.severity.toUpperCase()} PRIORITY
          </span>
          <span className="badge purple">{cluster.forecastNext6h}</span>
        </div>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{cluster.title}</h2>
        <p style={{ marginTop: 6, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
          {cluster.whyTrending}
        </p>
      </div>

      {/* Model Explainability Strip (defends your DS work to judges!) */}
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
          <div className="explain-label">6h Forecast</div>
          <div className="explain-val" style={{ color: 'var(--purple)' }}>
            {cluster.forecastNext6h}
          </div>
        </div>
      </div>

      <VelocitySparkChart series={cluster.hourlySeries} />

      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.82rem',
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
            gap: 6,
            fontSize: '0.82rem',
            fontWeight: 600,
            marginBottom: 10,
            color: 'var(--text-secondary)',
          }}
        >
          <MessageSquareQuote size={15} color="var(--accent)" />
          Evidence Signals (Raw Multilingual / Hinglish Posts)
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
              <p className="post-text">{post.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
