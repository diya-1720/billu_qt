import {
  ArrowLeft,
  BellRing,
  FileSpreadsheet,
  FlaskConical,
  Radar,
  Radio,
  X,
} from 'lucide-react'
import PulseLogo from './PulseLogo'

const INTELLIGENCE_ITEMS = [
  { id: 'radar', label: 'Live Radar', icon: Radar },
  { id: 'alerts', label: 'Spike Alerts', icon: BellRing },
  { id: 'brief', label: 'Executive Brief', icon: FileSpreadsheet },
]

const SYSTEM_ITEMS = [
  { id: 'monitors', label: 'Monitors & Sources', icon: Radio },
  { id: 'lab', label: 'Hinglish AI Lab', icon: FlaskConical },
]

export default function Sidebar({
  activeTab,
  onSelectTab,
  onBackHome,
  openAlertCount,
  isOpenMobile,
  onCloseMobile,
}) {
  const renderNavGroup = (items) =>
    items.map((item) => {
      const Icon = item.icon
      const isActive = activeTab === item.id
      return (
        <button
          key={item.id}
          type="button"
          className={`nav-item ${isActive ? 'active' : ''}`}
          onClick={() => {
            onSelectTab(item.id)
            onCloseMobile()
          }}
        >
          <span className="nav-item-left">
            <Icon size={16} />
            <span>{item.label}</span>
          </span>
          {item.id === 'alerts' && openAlertCount > 0 && (
            <span className="badge critical mono">{openAlertCount}</span>
          )}
        </button>
      )
    })

  return (
    <>
      {isOpenMobile && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${isOpenMobile ? 'open' : ''}`} aria-label="Primary Sidebar">
        <div>
          <div className="sidebar-brand">
            <div
              className="brand-lockup"
              onClick={onBackHome}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onBackHome()}
            >
              <PulseLogo inverted subtitle="Issue Radar" />
            </div>

            <button
              type="button"
              className="mobile-menu-btn"
              style={{ background: '#20242b', borderColor: '#323842', color: '#f6f5f1' }}
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
            >
              <X size={16} />
            </button>
          </div>

          <div className="sidebar-section-label">Intelligence</div>
          <nav className="nav-list">{renderNavGroup(INTELLIGENCE_ITEMS)}</nav>

          <div className="sidebar-section-label">Pipeline &amp; Lab</div>
          <nav className="nav-list">{renderNavGroup(SYSTEM_ITEMS)}</nav>
        </div>

        <div className="sidebar-footer">
          <div style={{ fontSize: '0.72rem', color: '#9ca3af', padding: '0 4px', lineHeight: 1.5 }}>
            Triage keys: <strong style={{ color: '#f6f5f1' }}>J / K</strong> · Jump:{' '}
            <strong style={{ color: '#f6f5f1' }}>Ctrl+K</strong>
          </div>
          <button type="button" className="sidebar-back-btn" onClick={onBackHome}>
            <ArrowLeft size={14} />
            Back to Overview
          </button>
        </div>
      </aside>
    </>
  )
}
