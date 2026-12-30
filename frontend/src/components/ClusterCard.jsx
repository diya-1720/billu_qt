import { Flame, MapPin, Sparkles } from 'lucide-react'

function InlineSparkline({ series = [], severity }) {
  if (series.length < 2) return null
  const w = 68
  const h = 24
  const counts = series.filter((d) => !d.forecast).map((d) => d.count)
  if (counts.length < 2) return null
  const max = Math.max(...counts, 1)
  const min = Math.min(...counts, 0)
  const span = Math.max(max - min, 1)

  const path = counts
    .map((val, i) => {
      const x = (i / (counts.length - 1)) * w
      const y = h - 3 - ((val - min) / span) * (h - 6)
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')

  const color =
    severity === 'critical'
      ? '#c81e1e'
      : severity === 'elevated'
      ? '#b45309'
      : '#4338ca'

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export default function ClusterCard({ cluster, isSelected, onSelect }) {
  return (
    <article
      className={`cluster-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(cluster.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(cluster.id)
        }
      }}
    >
      <div className="cluster-top">
        <div style={{ minWidth: 0 }}>
          <div className="badge-row" style={{ marginBottom: 6 }}>
            <span className={`badge ${cluster.severity}`}>
              <Flame size={11} />
              {cluster.severity.toUpperCase()}
            </span>
            <span className="badge neutral">{cluster.category}</span>
            <span className="badge accent mono">Z = {cluster.zScore}</span>
          </div>
          <h3 className="cluster-title">{cluster.title}</h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
          <span className="mono" style={{ color: 'var(--success)', fontWeight: 700, fontSize: '0.88rem' }}>
            +{cluster.velocityPct}%
          </span>
          <InlineSparkline series={cluster.hourlySeries} severity={cluster.severity} />
        </div>
      </div>

      <p className="cluster-summary">{cluster.whyTrending}</p>

      <div className="badge-row">
        {cluster.locationTag && (
          <span className="badge neutral">
            <MapPin size={11} color="var(--accent)" />
            {cluster.locationTag}
          </span>
        )}
        <span className="badge neutral">
          <Sparkles size={11} color="var(--purple)" />
          {cluster.mentionCount} mentions
        </span>
        <span className="badge neutral">{cluster.primaryEmotion}</span>
      </div>
    </article>
  )
}
