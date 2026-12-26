import { Activity, Building2, Radio, Search, ShoppingBag } from 'lucide-react'

export default function Navbar({
  mode,
  onModeChange,
  searchQuery,
  onSearchChange,
  useMockApi,
}) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <div className="brand-icon">
            <Activity size={20} />
          </div>
          <div>
            <div className="brand-title">Pulse</div>
            <div className="brand-subtitle">
              Early Trend &amp; Public Issue Intelligence
            </div>
          </div>
        </div>

        <div className="nav-controls">
          {/* Domain Mode Switcher: Hackathon Civic Mode vs Sellable SaaS Product Mode */}
          <div className="mode-switch" role="tablist" aria-label="Intelligence Mode">
            <button
              type="button"
              className={`mode-btn ${mode === 'civic' ? 'active' : ''}`}
              onClick={() => onModeChange('civic')}
            >
              <Building2 size={15} />
              Civic &amp; Public Radar
            </button>
            <button
              type="button"
              className={`mode-btn ${mode === 'product' ? 'active' : ''}`}
              onClick={() => onModeChange('product')}
            >
              <ShoppingBag size={15} />
              SaaS &amp; App Pain-Points
            </button>
          </div>

          <div className="search-box">
            <Search size={15} color="var(--text-muted)" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filter issues, keywords, Hinglish..."
              aria-label="Filter discovered clusters"
            />
          </div>

          <div className="status-pill" title="Toggle USE_MOCK_API in src/services/api.js">
            <span className="status-dot" />
            <Radio size={13} />
            {useMockApi ? 'Mock Contract Ready' : 'Live FastAPI'}
          </div>
        </div>
      </div>
    </header>
  )
}
