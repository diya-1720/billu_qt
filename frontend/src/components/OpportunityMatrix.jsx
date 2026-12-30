import { Crosshair } from 'lucide-react'

export default function OpportunityMatrix({ clusters, selectedId, onSelect }) {
  const width = 480
  const height = 250
  const pad = 36

  const getX = (freq) => pad + (freq / 100) * (width - pad * 2)
  const getY = (urg) => height - pad - (urg / 100) * (height - pad * 2)

  return (
    <section className="card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
        <h2 style={{ fontSize: '0.98rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Crosshair size={17} color="var(--accent)" />
          Frequency × Urgency Prioritization Matrix
        </h2>
      </div>
      <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
        Bubble size reflects growth velocity. Click any bubble to inspect that cluster.
      </p>

      <div className="chart-box">
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Highlight top-right ACT NOW quadrant */}
          <rect
            x={width / 2}
            y={pad / 2}
            width={width / 2 - pad / 2}
            height={height / 2 - pad / 2}
            fill="rgba(200, 30, 30, 0.06)"
            rx="6"
          />

          {/* Quadrant lines */}
          <line x1={width / 2} y1={pad / 2} x2={width / 2} y2={height - pad} stroke="var(--border-strong)" strokeDasharray="4 4" />
          <line x1={pad} y1={height / 2} x2={width - pad / 2} y2={height / 2} stroke="var(--border-strong)" strokeDasharray="4 4" />

          {/* 4 Quadrant Labels */}
          <text x={pad + 6} y={pad} fill="#4338ca" fontSize="9.5" fontWeight="700">
            ⚡ EARLY WARNING
          </text>
          <text x={width - pad / 2 - 6} y={pad} textAnchor="end" fill="#c81e1e" fontSize="9.5" fontWeight="700">
            🔥 ACT NOW
          </text>
          <text x={pad + 6} y={height - pad - 6} fill="#71717a" fontSize="9" fontWeight="600">
            LOW PRIORITY
          </text>
          <text x={width - pad / 2 - 6} y={height - pad - 6} textAnchor="end" fill="#b45309" fontSize="9" fontWeight="600">
            CHRONIC NOISE
          </text>

          {/* Axes */}
          <text x={width / 2} y={height - 8} textAnchor="middle" fill="var(--text-muted)" fontSize="10">
            Mention Frequency Score →
          </text>
          <text
            x={12}
            y={height / 2}
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="10"
            transform={`rotate(-90 12 ${height / 2})`}
          >
            Urgency / Severity →
          </text>

          {clusters.map((c) => {
            const cx = getX(c.frequencyScore)
            const cy = getY(c.urgencyScore)
            const isSelected = c.id === selectedId
            const radius = Math.min(18, Math.max(9, Math.round(c.velocityPct / 30) + 7))
            const color =
              c.severity === 'critical'
                ? '#c81e1e'
                : c.severity === 'elevated'
                ? '#b45309'
                : '#4338ca'

            const anchor = cx > width - 110 ? 'end' : cx < 110 ? 'start' : 'middle'

            return (
              <g key={c.id} style={{ cursor: 'pointer' }} onClick={() => onSelect(c.id)}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? radius + 3 : radius}
                  fill={color}
                  fillOpacity={isSelected ? 0.36 : 0.22}
                  stroke={color}
                  strokeWidth={isSelected ? 2.4 : 1.5}
                />
                <text
                  x={cx}
                  y={cy - radius - 5}
                  textAnchor={anchor}
                  fill="var(--text-primary)"
                  fontSize="9.5"
                  fontWeight="600"
                >
                  {c.title.slice(0, 20)}...
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </section>
  )
}
