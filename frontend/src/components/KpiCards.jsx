import { AlertTriangle, Cpu, Languages, TrendingUp } from 'lucide-react'

const ICONS = {
  spikes: AlertTriangle,
  signals: Cpu,
  velocity: TrendingUp,
  hinglish: Languages,
}

function MiniSpark({ values = [], color = '#38bdf8' }) {
  if (values.length < 2) return null
  const w = 64
  const h = 24
  const max = Math.max(...values, 1)
  const min = Math.min(...values, 0)
  const range = Math.max(max - min, 1)

  const path = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w
      const y = h - 3 - ((v - min) / range) * (h - 6)
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export default function KpiCards({ kpis }) {
  return (
    <section className="kpi-grid" aria-label="Key Metrics">
      {kpis.map((item) => {
        const Icon = ICONS[item.id] || TrendingUp
        const sparkColor =
          item.id === 'spikes'
            ? '#f43f5e'
            : item.id === 'hinglish'
            ? '#a78bfa'
            : '#38bdf8'
        return (
          <article key={item.id} className="card kpi-card">
            <div className="kpi-header">
              <span>{item.label}</span>
              <Icon size={15} color={sparkColor} />
            </div>
            <div className="kpi-bottom">
              <div className="kpi-value mono">{item.value}</div>
              <MiniSpark values={item.trend || []} color={sparkColor} />
            </div>
            <div className="kpi-meta">{item.meta}</div>
          </article>
        )
      })}
    </section>
  )
}
