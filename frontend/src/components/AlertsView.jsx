import { useState } from 'react'
import { ArrowUpRight, BellRing, SlidersHorizontal } from 'lucide-react'

const STATUS_ORDER = ['New', 'Investigating', 'Resolved']

export default function AlertsView({
  logs,
  clusters,
  onUpdateLogStatus,
  onInspectCluster,
}) {
  const [threshold, setThreshold] = useState(2.5)
  const [channels, setChannels] = useState({
    telegram: true,
    slack: true,
    email: false,
  })

  const qualifyingClusters = clusters.filter((c) => c.zScore >= threshold)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Spike Alerts &amp; Incident Triage</h1>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
          Tune Z-score alert sensitivity and manage incidents from detection to resolution.
        </p>
      </div>

      {/* Rule Configuration */}
      <div className="two-col">
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 600, fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: 7 }}>
              <SlidersHorizontal size={15} color="var(--accent)" />
              Anomaly Trigger Threshold
            </span>
            <span className="badge accent mono">Z ≥ {threshold.toFixed(1)} σ</span>
          </div>

          <input
            type="range"
            min="2.0"
            max="4.5"
            step="0.1"
            value={threshold}
            onChange={(e) => setThreshold(parseFloat(e.target.value))}
            style={{ accentColor: 'var(--accent)', width: '100%' }}
          />

          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            At <strong className="mono">{threshold.toFixed(1)}σ</strong>,{' '}
            <strong style={{ color: 'var(--text-primary)' }}>{qualifyingClusters.length}</strong> of{' '}
            {clusters.length} current clusters trigger instant escalation.
          </div>
        </section>

        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontWeight: 600, fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: 7 }}>
            <BellRing size={15} color="var(--purple)" />
            Alert Delivery Channels
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {[
              { key: 'telegram', label: 'Telegram Bot' },
              { key: 'slack', label: 'Slack Webhook' },
              { key: 'email', label: 'Daily Email Digest' },
            ].map((ch) => (
              <button
                key={ch.key}
                type="button"
                className={`pill-btn ${channels[ch.key] ? 'active' : ''}`}
                onClick={() =>
                  setChannels((prev) => ({ ...prev, [ch.key]: !prev[ch.key] }))
                }
              >
                {channels[ch.key] ? '✓ ' : ''}
                {ch.label}
              </button>
            ))}
          </div>

          <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
            Active notifications send Z-score, top Hinglish evidence post, and 1-click brief link.
          </div>
        </section>
      </div>

      {/* Incident Log Table */}
      <section className="card">
        <div style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 12 }}>
          Chronological Spike Log
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Detected At</th>
                <th>Issue Cluster</th>
                <th>Z-Score</th>
                <th>Channel</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {log.time}
                  </td>
                  <td style={{ fontWeight: 600 }}>{log.title}</td>
                  <td>
                    <span className={`badge ${log.severity} mono`}>{log.zScore} σ</span>
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>{log.channel}</td>
                  <td>
                    <select
                      className="select"
                      style={{ width: 'auto', padding: '4px 8px', fontSize: '0.78rem' }}
                      value={log.status}
                      onChange={(e) => onUpdateLogStatus(log.id, e.target.value)}
                    >
                      {STATUS_ORDER.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onInspectCluster(log.clusterId)}
                    >
                      Inspect
                      <ArrowUpRight size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
