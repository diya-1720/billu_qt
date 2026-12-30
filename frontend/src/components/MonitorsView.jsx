import { useState } from 'react'
import { Pause, Play, Plus, Radio, RefreshCw, Trash2 } from 'lucide-react'

export default function MonitorsView({
  mode,
  monitors,
  sources,
  onAddMonitor,
  onToggleMonitor,
  onDeleteMonitor,
  onNotify,
}) {
  const [target, setTarget] = useState('')
  const [category, setCategory] = useState(
    mode === 'civic' ? 'City Infrastructure' : 'App Release Monitor'
  )
  const [syncing, setSyncing] = useState(false)
  const [lastSynced, setLastSynced] = useState('2 mins ago')

  const handleCreate = (e) => {
    e.preventDefault()
    if (!target.trim()) return
    onAddMonitor({
      id: `mon-${Date.now()}`,
      target: target.trim(),
      category,
      active: true,
      hits24h: 0,
    })
    setTarget('')
  }

  const handleSync = () => {
    setSyncing(true)
    setTimeout(() => {
      setSyncing(false)
      setLastSynced('Just now')
      onNotify('All connected RSS, Reddit, and Review pipelines synced.')
    }, 550)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Monitors &amp; Free Data Pipelines</h1>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            Configure which cities, subreddits, or app store IDs Pulse watches continuously.
          </p>
        </div>

        <button type="button" className="btn btn-secondary" onClick={handleSync} disabled={syncing}>
          <RefreshCw size={14} className={syncing ? 'spin' : ''} />
          {syncing ? 'Syncing Feeds...' : `Sync Now (${lastSynced})`}
        </button>
      </div>

      {/* Add Monitor Form */}
      <form className="card" onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Add New Watchlist Target</div>
        <div className="two-col">
          <input
            type="text"
            className="input"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder={
              mode === 'civic'
                ? 'e.g. r/mumbai + BMC Water RSS'
                : 'e.g. Play Store: com.zepto.app'
            }
          />
          <div style={{ display: 'flex', gap: 10 }}>
            <select
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {mode === 'civic' ? (
                <>
                  <option>City Infrastructure</option>
                  <option>University &amp; EdTech</option>
                  <option>Transit &amp; Mobility</option>
                  <option>Public Healthcare</option>
                </>
              ) : (
                <>
                  <option>App Release Monitor</option>
                  <option>Community Pain-Points</option>
                  <option>Competitor Churn Watch</option>
                  <option>Creator Feedback</option>
                </>
              )}
            </select>
            <button type="submit" className="btn btn-primary">
              <Plus size={15} />
              Add
            </button>
          </div>
        </div>
      </form>

      {/* Active Monitors List */}
      <section className="card">
        <div style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 12 }}>
          Active Watchlists ({monitors.length})
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Target Stream</th>
                <th>Category</th>
                <th>24h Signals</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {monitors.map((m) => (
                <tr key={m.id}>
                  <td style={{ fontWeight: 600 }}>{m.target}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{m.category}</td>
                  <td className="mono">{m.hits24h.toLocaleString()}</td>
                  <td>
                    <span className={`badge ${m.active ? 'success' : 'neutral'}`}>
                      {m.active ? 'Active' : 'Paused'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => onToggleMonitor(m.id)}
                        title={m.active ? 'Pause monitor' : 'Resume monitor'}
                      >
                        {m.active ? <Pause size={13} /> : <Play size={13} />}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => onDeleteMonitor(m.id)}
                        title="Remove monitor"
                      >
                        <Trash2 size={13} color="var(--danger)" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Connected Free Ingestion Sources */}
      <section className="three-col">
        {sources.map((src) => (
          <article key={src.id || src.name} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600, fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Radio size={14} color="var(--success)" />
                {src.name}
              </span>
              <span className="badge success">{src.status}</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {src.type || 'Zero-cost public ingestion feed'}
            </div>
            <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent)', marginTop: 4 }}>
              {src.rate} {src.latency ? `· ${src.latency}` : ''}
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
