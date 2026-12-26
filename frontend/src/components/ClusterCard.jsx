import { Flame, Sparkles } from 'lucide-react'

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
        <div>
          <div className="badge-row" style={{ marginBottom: 6 }}>
            <span className={`badge ${cluster.severity}`}>
              <Flame size={12} />
              {cluster.severity.toUpperCase()}
            </span>
            <span className="badge neutral">{cluster.category}</span>
            <span className="badge accent mono">Z = {cluster.zScore}</span>
          </div>
          <h3 className="cluster-title">{cluster.title}</h3>
        </div>
        <div
          className="mono"
          style={{
            color: 'var(--success)',
            fontWeight: 700,
            fontSize: '0.92rem',
            whiteSpace: 'nowrap',
          }}
        >
          +{cluster.velocityPct}%
        </div>
      </div>

      <p className="cluster-summary">{cluster.whyTrending}</p>

      <div className="badge-row">
        <span className="badge neutral">
          <Sparkles size={11} color="var(--purple)" />
          {cluster.discoveryMethod}
        </span>
        <span className="badge neutral">{cluster.mentionCount} mentions</span>
        <span className="badge neutral">{cluster.primaryEmotion}</span>
      </div>
    </article>
  )
}
