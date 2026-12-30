import { Download, Printer } from 'lucide-react'

function escapeCsv(val) {
  const str = String(val ?? '').replace(/"/g, '""')
  return `"${str}"`
}

export default function ExecutiveBriefView({ mode, modeLabel, kpis, clusters }) {
  const handleDownloadCsv = () => {
    const header = [
      'Title',
      'Category',
      'Severity',
      'Z-Score',
      'Velocity %',
      'Mentions',
      'Frequency Score',
      'Urgency Score',
      'Forecast',
      'Recommended Action',
    ]
    const rows = clusters.map((c) => [
      escapeCsv(c.title),
      escapeCsv(c.category),
      escapeCsv(c.severity),
      c.zScore,
      c.velocityPct,
      c.mentionCount,
      c.frequencyScore,
      c.urgencyScore,
      escapeCsv(c.forecastNext6h),
      escapeCsv(c.recommendedAction || ''),
    ])

    const csvContent = [header.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `pulse-${mode}-brief.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div
        className="no-print"
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}
      >
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Executive Intelligence Brief</h1>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            Print-ready report formatted for founders, product managers, and civic stakeholders.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary" onClick={handleDownloadCsv}>
            <Download size={14} />
            Download CSV
          </button>
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            <Printer size={14} />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Paper-White Consulting Report */}
      <article className="brief-paper">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #e2e8f0', paddingBottom: 16, marginBottom: 20, gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#0284c7' }}>
              Pulse Intelligence Report
            </div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, marginTop: 4 }}>{modeLabel}</h2>
          </div>
          <div className="mono brief-muted" style={{ fontSize: '0.78rem' }}>
            Generated: {new Date().toLocaleDateString()}
          </div>
        </div>

        <div className="kpi-grid" style={{ marginBottom: 22 }}>
          {kpis.map((k) => (
            <div key={k.id} className="brief-box">
              <div className="brief-muted" style={{ fontSize: '0.74rem', fontWeight: 600 }}>
                {k.label}
              </div>
              <div className="mono" style={{ fontSize: '1.4rem', fontWeight: 700, marginTop: 4 }}>
                {k.value}
              </div>
              <div className="brief-muted" style={{ fontSize: '0.72rem', marginTop: 2 }}>
                {k.meta}
              </div>
            </div>
          ))}
        </div>

        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 10 }}>
          Prioritized Issue Clusters &amp; Action Plan
        </h3>

        <div className="table-wrap" style={{ marginBottom: 22 }}>
          <table className="data-table" style={{ color: '#0f172a' }}>
            <thead>
              <tr>
                <th style={{ color: '#475569', borderColor: '#cbd5e1' }}>Issue</th>
                <th style={{ color: '#475569', borderColor: '#cbd5e1' }}>Severity</th>
                <th style={{ color: '#475569', borderColor: '#cbd5e1' }}>Z-Score</th>
                <th style={{ color: '#475569', borderColor: '#cbd5e1' }}>Velocity</th>
                <th style={{ color: '#475569', borderColor: '#cbd5e1' }}>Recommended Action</th>
              </tr>
            </thead>
            <tbody>
              {clusters.map((c) => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 600, borderColor: '#e2e8f0' }}>{c.title}</td>
                  <td style={{ borderColor: '#e2e8f0', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 700 }}>
                    {c.severity}
                  </td>
                  <td className="mono" style={{ borderColor: '#e2e8f0' }}>{c.zScore} σ</td>
                  <td className="mono" style={{ borderColor: '#e2e8f0' }}>+{c.velocityPct}%</td>
                  <td className="brief-muted" style={{ borderColor: '#e2e8f0' }}>
                    {c.recommendedAction || c.whyTrending}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 10 }}>
          Representative Multilingual Evidence
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {clusters.slice(0, 3).map((c) =>
            c.posts[0] ? (
              <div key={c.id} className="brief-box">
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', marginBottom: 4 }}>
                  {c.title} · {c.posts[0].source} ({c.posts[0].language})
                </div>
                <div style={{ fontSize: '0.85rem', color: '#0f172a' }}>
                  &ldquo;{c.posts[0].text}&rdquo;
                </div>
              </div>
            ) : null
          )}
        </div>
      </article>
    </div>
  )
}
