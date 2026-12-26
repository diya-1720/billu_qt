import { Crosshair } from 'lucide-react'

/**
 * Frequency × Urgency Matrix:
 * This is a key differentiator for both hackathon judges AND paying B2B customers,
 * separating high-urgency spikes from low-priority chatter.
 */
export default function OpportunityMatrix({ clusters, selectedId, onSelect }) {
  const width = 460
  const height = 240
  const pad = 34

  const getX = (freq) => pad + (freq / 100) * (width - pad * 2)
  const getY = (urg) => height - pad - (urg / 100) * (height - pad * 2)

  return (
    <section className="card">
      <div className="section-header">
        <h2 className="section-title">
          <Crosshair size={18} color="var(--accent)" />
          Frequency × Urgency Prioritization Matrix
        </h2>
      </div>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
        Top-right quadrant indicates widespread + high-anger issues requiring immediate action. Click any bubble to inspect.
      </p>

      <div className="chart-box">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          style={{ width: '100%', height: 'auto', display: 'block' }}
        >
          {/* Quadrant divider lines */}
          <line
            x1={width / 2}
            y1={pad / 2}
            x2={width / 2}
            y2={height - pad}
            stroke="var(--border)"
            strokeDasharray="4 4"
          />
          <line
            x1={pad}
            y1={height / 2}
            x2={width - pad / 2}
            y2={height / 2}
            stroke="var(--border)"
            strokeDasharray="4 4"
          />

          {/* Top-right hotspot label */}
          <text
            x={width - pad - 4}
            y={pad}
            textAnchor="end"
            fill="var(--danger)"
            fontSize="10"
            fontWeight="600"
          >
            ACT NOW (High Freq + High Urgency)
          </text>

          {/* Axis labels */}
          <text
            x={width / 2}
            y={height - 8}
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="10"
          >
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
            const color =
              c.severity === 'critical'
                ? '#f43f5e'
                : c.severity === 'elevated'
                ? '#f59e0b'
                : '#a78bfa'

            return (
              <g
                key={c.id}
                style={{ cursor: 'pointer' }}
                onClick={() => onSelect(c.id)}
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 15 : 11}
                  fill={color}
                  fillOpacity={isSelected ? 0.35 : 0.22}
                  stroke={color}
                  strokeWidth={isSelected ? 2.5 : 1.5}
                />
                <text
                  x={cx}
                  y={cy - 16}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="10"
                  fontWeight="600"
                >
                  {c.title.slice(0, 22)}...
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </section>
  )
}
