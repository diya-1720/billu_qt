import { Building2, Menu, Radio, Search, ShoppingBag, Zap } from 'lucide-react'

const TAB_TITLES = {
  radar: 'Live Radar',
  monitors: 'Monitors & Sources',
  alerts: 'Spike Alerts',
  lab: 'Hinglish AI Lab',
  brief: 'Executive Brief',
}

export default function Topbar({
  activeTab,
  mode,
  onModeChange,
  onOpenMobileMenu,
  onOpenCmd,
  onSimulateSpike,
  useMockApi,
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>

        <span className="topbar-page-title">{TAB_TITLES[activeTab] || 'Pulse'}</span>

        <div className="mode-switch" role="tablist" aria-label="Domain Mode">
          <button
            type="button"
            className={`mode-btn ${mode === 'civic' ? 'active' : ''}`}
            onClick={() => onModeChange('civic')}
          >
            <Building2 size={14} />
            Civic Radar
          </button>
          <button
            type="button"
            className={`mode-btn ${mode === 'product' ? 'active' : ''}`}
            onClick={() => onModeChange('product')}
          >
            <ShoppingBag size={14} />
            SaaS Pain-Points
          </button>
        </div>
      </div>

      <div className="topbar-right">
        <button type="button" className="cmd-trigger" onClick={onOpenCmd}>
          <Search size={14} />
          <span>Quick Jump</span>
          <span className="kbd">Ctrl K</span>
        </button>

        <button
          type="button"
          className="btn btn-accent btn-sm"
          onClick={onSimulateSpike}
          title="Inject live Hinglish signals to demo Z-score spike escalation"
        >
          <Zap size={13} />
          Simulate Spike
        </button>

        <div className="status-pill" title="Toggle USE_MOCK_API in src/services/api.js">
          <span className="status-dot" />
          <Radio size={12} />
          {useMockApi ? 'Mock API' : 'Live FastAPI'}
        </div>
      </div>
    </header>
  )
}
