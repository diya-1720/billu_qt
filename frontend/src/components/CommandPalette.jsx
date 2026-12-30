import { useEffect, useMemo, useState } from 'react'
import { CornerDownLeft, Search, Sparkles, X } from 'lucide-react'

export default function CommandPalette({
  isOpen,
  onClose,
  clusters,
  onNavigateTab,
  onSwitchMode,
  onSelectCluster,
  onSimulateSpike,
}) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!isOpen) setQuery('')
  }, [isOpen])

  const actions = useMemo(() => {
    const base = [
      { id: 'tab-radar', group: 'Navigation', label: 'Go to Live Radar', run: () => onNavigateTab('radar') },
      { id: 'tab-monitors', group: 'Navigation', label: 'Go to Monitors & Sources', run: () => onNavigateTab('monitors') },
      { id: 'tab-alerts', group: 'Navigation', label: 'Go to Spike Alerts & Log', run: () => onNavigateTab('alerts') },
      { id: 'tab-lab', group: 'Navigation', label: 'Go to Hinglish AI Lab', run: () => onNavigateTab('lab') },
      { id: 'tab-brief', group: 'Navigation', label: 'Go to Executive Brief (Print / CSV)', run: () => onNavigateTab('brief') },
      { id: 'mode-civic', group: 'Modes', label: 'Switch to Civic & Public Radar', run: () => onSwitchMode('civic') },
      { id: 'mode-product', group: 'Modes', label: 'Switch to SaaS & App Pain-Points', run: () => onSwitchMode('product') },
      { id: 'sim-spike', group: 'Demo Action', label: 'Simulate Live Spike Surge', run: onSimulateSpike },
    ]

    const clusterActions = clusters.map((c) => ({
      id: `cl-${c.id}`,
      group: 'Inspect Cluster',
      label: `${c.title} (Z=${c.zScore})`,
      run: () => {
        onNavigateTab('radar')
        onSelectCluster(c.id)
      },
    }))

    const all = [...base, ...clusterActions]
    const q = query.trim().toLowerCase()
    return q ? all.filter((a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)) : all
  }, [clusters, query, onNavigateTab, onSwitchMode, onSelectCluster, onSimulateSpike])

  if (!isOpen) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Command Palette">
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
          <Search size={16} color="var(--brand)" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, cluster, or action..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--text-primary)',
              fontSize: '0.92rem',
            }}
          />
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close">
            <X size={14} />
          </button>
        </div>

        <div style={{ maxHeight: 340, overflowY: 'auto', padding: 8, display: 'flex', flexDirection: 'column', gap: 3 }}>
          {actions.length === 0 ? (
            <div style={{ padding: 20, textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.84rem' }}>
              No matching command.
            </div>
          ) : (
            actions.map((item) => (
              <button
                key={item.id}
                type="button"
                className="cmd-item"
                onClick={() => {
                  item.run()
                  onClose()
                }}
              >
                <span className="nav-item-left">
                  <Sparkles size={13} color="var(--brand)" />
                  <span>{item.label}</span>
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {item.group}
                  <CornerDownLeft size={12} />
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
