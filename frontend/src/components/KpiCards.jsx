import { AlertTriangle, Cpu, Languages, TrendingUp } from 'lucide-react'

const ICONS = {
  spikes: AlertTriangle,
  signals: Cpu,
  velocity: TrendingUp,
  hinglish: Languages,
}

export default function KpiCards({ kpis }) {
  return (
    <section className="kpi-grid" aria-label="Key Metrics">
      {kpis.map((item) => {
        const Icon = ICONS[item.id] || TrendingUp
        return (
          <article key={item.id} className="card kpi-card">
            <div className="kpi-header">
              <span>{item.label}</span>
              <Icon size={16} color="var(--accent)" />
            </div>
            <div className="kpi-value mono">{item.value}</div>
            <div className="kpi-meta">{item.meta}</div>
          </article>
        )
      })}
    </section>
  )
}
