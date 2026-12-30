import { useCallback, useEffect, useMemo, useState } from 'react'
import { AlertTriangle, Layers, Radio, RotateCcw, Search, X } from 'lucide-react'
import LandingPage from './components/LandingPage'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import CommandPalette from './components/CommandPalette'
import KpiCards from './components/KpiCards'
import ClusterCard from './components/ClusterCard'
import ClusterDetailPanel from './components/ClusterDetailPanel'
import OpportunityMatrix from './components/OpportunityMatrix'
import MonitorsView from './components/MonitorsView'
import AlertsView from './components/AlertsView'
import AiLabView from './components/AiLabView'
import ExecutiveBriefView from './components/ExecutiveBriefView'
import { fetchPulseDashboard, USE_MOCK_API } from './services/api'

function RadarSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="kpi-grid">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="skeleton" style={{ height: 108 }} />
        ))}
      </div>
      <div className="radar-split">
        <div className="skeleton" style={{ height: 360 }} />
        <div className="skeleton" style={{ height: 360 }} />
      </div>
    </div>
  )
}

export default function App() {
  const [surface, setSurface] = useState('landing') // 'landing' | 'console'
  const [activeTab, setActiveTab] = useState('radar') // 'radar' | 'monitors' | 'alerts' | 'lab' | 'brief'
  const [mode, setMode] = useState('civic') // 'civic' | 'product'

  const [data, setData] = useState(null)
  const [selectedClusterId, setSelectedClusterId] = useState(null)
  const [severityFilter, setSeverityFilter] = useState('all')
  const [sortBy, setSortBy] = useState('zScore')
  const [timeframe, setTimeframe] = useState('24h')
  const [searchQuery, setSearchQuery] = useState('')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [cmdOpen, setCmdOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message) => {
    const id = Date.now()
    setToast({ id, message })
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr))
    }, 4200)
  }, [])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')

    fetchPulseDashboard(mode)
      .then((res) => {
        if (!active) return
        setData(res)
        setSelectedClusterId(res.clusters[0]?.id ?? null)
      })
      .catch((err) => {
        if (!active) return
        setError(err.message || 'Failed to load Pulse data')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [mode])

  const filteredClusters = useMemo(() => {
    if (!data) return []
    const q = searchQuery.trim().toLowerCase()
    const list = data.clusters.filter((c) => {
      const matchesSeverity = severityFilter === 'all' || c.severity === severityFilter
      const matchesSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.whyTrending.toLowerCase().includes(q) ||
        (c.locationTag || '').toLowerCase().includes(q) ||
        c.keywords.some((kw) => kw.toLowerCase().includes(q))
      return matchesSeverity && matchesSearch
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'velocityPct') return b.velocityPct - a.velocityPct
      if (sortBy === 'mentionCount') return b.mentionCount - a.mentionCount
      return b.zScore - a.zScore
    })
  }, [data, severityFilter, searchQuery, sortBy])

  const selectedCluster =
    filteredClusters.find((c) => c.id === selectedClusterId) ||
    filteredClusters[0] ||
    null

  const handleSimulateSpike = useCallback(() => {
    setData((prev) => {
      if (!prev || !prev.clusters.length) return prev
      const targetIdx = 0
      const target = prev.clusters[targetIdx]
      const nextZ = Number((target.zScore + 0.6).toFixed(1))
      const nextVel = target.velocityPct + 65
      const newPost = {
        id: `sim-${Date.now()}`,
        source: mode === 'civic' ? 'Bluesky Live Stream' : 'Google Play Live (1★)',
        language: 'Hinglish',
        time: 'Just now',
        emotion: 'Urgency',
        text:
          mode === 'civic'
            ? 'Abhi abhi sector 14 aur east block mein paani ki problem aur badh gayi hai, turant action lo!'
            : 'Naye update ke baad abhi bhi UPI checkout par paise kat rahe hain, order stuck ho gaya!',
      }

      const updatedClusters = prev.clusters.map((c, idx) =>
        idx === targetIdx
          ? {
              ...c,
              severity: 'critical',
              zScore: nextZ,
              velocityPct: nextVel,
              mentionCount: c.mentionCount + 28,
              posts: [newPost, ...c.posts],
            }
          : c
      )

      const newLog = {
        id: `inc-sim-${Date.now()}`,
        time: 'Just now',
        clusterId: target.id,
        title: `${target.title} (Live Surge)`,
        zScore: nextZ,
        severity: 'critical',
        status: 'New',
        channel: 'Telegram + Slack',
      }

      showToast(`Live Spike Detected: ${target.title} jumped to Z=${nextZ}σ (+${nextVel}%)`)
      return {
        ...prev,
        clusters: updatedClusters,
        incidentLogs: [newLog, ...(prev.incidentLogs || [])],
      }
    })
  }, [mode, showToast])

  // Global keyboard shortcuts: Ctrl+K / Cmd+K and J/K/Arrow cluster triage
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (surface === 'console') setCmdOpen((v) => !v)
        return
      }
      if (e.key === 'Escape') {
        setCmdOpen(false)
        setMobileMenuOpen(false)
        return
      }

      if (surface !== 'console' || activeTab !== 'radar' || cmdOpen) return
      const tag = document.activeElement?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return

      if (['j', 'arrowdown', 'k', 'arrowup'].includes(e.key.toLowerCase()) && filteredClusters.length > 0) {
        e.preventDefault()
        const currIdx = filteredClusters.findIndex((c) => c.id === selectedCluster?.id)
        const dir = e.key.toLowerCase() === 'j' || e.key.toLowerCase() === 'arrowdown' ? 1 : -1
        const nextIdx = (currIdx + dir + filteredClusters.length) % filteredClusters.length
        setSelectedClusterId(filteredClusters[nextIdx].id)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [surface, activeTab, cmdOpen, filteredClusters, selectedCluster])

  const openAlertCount = useMemo(
    () => (data?.incidentLogs || []).filter((l) => l.status !== 'Resolved').length,
    [data]
  )

  const topSpike = data?.clusters?.[0]

  if (surface === 'landing') {
    return (
      <LandingPage
        onEnterConsole={(chosenMode, chosenTab) => {
          setMode(chosenMode)
          setActiveTab(chosenTab || 'radar')
          setSurface('console')
        }}
      />
    )
  }

  return (
    <div className="workspace-layout">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onBackHome={() => setSurface('landing')}
        openAlertCount={openAlertCount}
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="workspace-main">
        <Topbar
          activeTab={activeTab}
          mode={mode}
          onModeChange={(nextMode) => {
            setMode(nextMode)
            setSeverityFilter('all')
            setSearchQuery('')
          }}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenCmd={() => setCmdOpen(true)}
          onSimulateSpike={handleSimulateSpike}
          useMockApi={USE_MOCK_API}
        />

        <main className="content-body">
          {loading && <RadarSkeleton />}

          {error && (
            <div className="card" style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}>
              {error}
            </div>
          )}

          {!loading && data && activeTab === 'radar' && (
            <>
              {topSpike && topSpike.zScore >= 3.0 && (
                <div className="anomaly-banner">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.84rem' }}>
                    <AlertTriangle size={17} color="var(--danger)" style={{ flexShrink: 0 }} />
                    <span>
                      <strong>Active Critical Spike:</strong> {topSpike.title}{' '}
                      <span className="mono" style={{ color: 'var(--accent)' }}>
                        (Z={topSpike.zScore}σ · +{topSpike.velocityPct}%)
                      </span>
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSelectedClusterId(topSpike.id)}
                  >
                    Inspect Evidence
                  </button>
                </div>
              )}

              <KpiCards kpis={data.kpis} />

              <div className="radar-split">
                {/* Left Pane: Triage Queue */}
                <section>
                  <div className="toolbar-row">
                    <h2 style={{ fontSize: '0.98rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Layers size={17} color="var(--accent)" />
                      Emerging Issue Clusters ({filteredClusters.length})
                    </h2>

                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                      <div className="mode-switch">
                        {['6h', '24h', '7d'].map((tf) => (
                          <button
                            key={tf}
                            type="button"
                            className={`mode-btn ${timeframe === tf ? 'active' : ''}`}
                            style={{ padding: '4px 8px', fontSize: '0.72rem' }}
                            onClick={() => setTimeframe(tf)}
                          >
                            {tf}
                          </button>
                        ))}
                      </div>

                      <select
                        className="select"
                        style={{ width: 'auto', padding: '5px 10px', fontSize: '0.76rem' }}
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        aria-label="Sort clusters"
                      >
                        <option value="zScore">Sort: Z-Score</option>
                        <option value="velocityPct">Sort: Velocity %</option>
                        <option value="mentionCount">Sort: Mentions</option>
                      </select>
                    </div>
                  </div>

                  <div className="toolbar-row">
                    <div className="filter-pills">
                      {['all', 'critical', 'elevated', 'emerging'].map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          className={`pill-btn ${severityFilter === lvl ? 'active' : ''}`}
                          onClick={() => setSeverityFilter(lvl)}
                        >
                          {lvl.toUpperCase()}
                        </button>
                      ))}
                    </div>

                    <div style={{ position: 'relative', flex: '1 1 180px', maxWidth: 250 }}>
                      <Search
                        size={14}
                        color="var(--text-muted)"
                        style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }}
                      />
                      <input
                        type="text"
                        className="input"
                        style={{ paddingLeft: 30, paddingTop: 6, paddingBottom: 6, fontSize: '0.8rem' }}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search clusters or Hinglish..."
                      />
                    </div>
                  </div>

                  <div className="cluster-list">
                    {filteredClusters.length === 0 ? (
                      <div className="card" style={{ textAlign: 'center', padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                          No clusters match your active filters.
                        </p>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => {
                            setSeverityFilter('all')
                            setSearchQuery('')
                          }}
                        >
                          <RotateCcw size={13} />
                          Reset Filters
                        </button>
                      </div>
                    ) : (
                      filteredClusters.map((cluster) => (
                        <ClusterCard
                          key={cluster.id}
                          cluster={cluster}
                          isSelected={selectedCluster?.id === cluster.id}
                          onSelect={setSelectedClusterId}
                        />
                      ))
                    )}
                  </div>
                </section>

                {/* Right Pane: Forensic Evidence */}
                <ClusterDetailPanel cluster={selectedCluster} />
              </div>

              <div className="two-col">
                <OpportunityMatrix
                  clusters={filteredClusters}
                  selectedId={selectedCluster?.id}
                  onSelect={setSelectedClusterId}
                />

                {/* Compact Live Ingestion Heartbeat Card */}
                <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <h2 style={{ fontSize: '0.98rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Radio size={17} color="var(--success)" />
                      Live Ingestion Heartbeat
                    </h2>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setActiveTab('monitors')}
                    >
                      Manage →
                    </button>
                  </div>
                  <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Free public data streams powering zero-keyword discovery ({timeframe} window).
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {data.sources.map((src) => (
                      <div
                        key={src.id || src.name}
                        className="explain-box"
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}
                      >
                        <div>
                          <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>{src.name}</div>
                          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                            {src.type || 'Streaming connector'}
                          </div>
                        </div>
                        <span className="badge success mono">
                          {src.status} · {src.rate}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}

          {!loading && data && activeTab === 'monitors' && (
            <MonitorsView
              mode={mode}
              monitors={data.monitors || []}
              sources={data.sources || []}
              onAddMonitor={(newMon) => {
                setData((prev) => ({
                  ...prev,
                  monitors: [newMon, ...(prev.monitors || [])],
                }))
                showToast(`Watchlist added: ${newMon.target}`)
              }}
              onToggleMonitor={(id) =>
                setData((prev) => ({
                  ...prev,
                  monitors: prev.monitors.map((m) =>
                    m.id === id ? { ...m, active: !m.active } : m
                  ),
                }))
              }
              onDeleteMonitor={(id) =>
                setData((prev) => ({
                  ...prev,
                  monitors: prev.monitors.filter((m) => m.id !== id),
                }))
              }
              onNotify={showToast}
            />
          )}

          {!loading && data && activeTab === 'alerts' && (
            <AlertsView
              logs={data.incidentLogs || []}
              clusters={data.clusters || []}
              onUpdateLogStatus={(id, nextStatus) =>
                setData((prev) => ({
                  ...prev,
                  incidentLogs: prev.incidentLogs.map((l) =>
                    l.id === id ? { ...l, status: nextStatus } : l
                  ),
                }))
              }
              onInspectCluster={(clusterId) => {
                setSelectedClusterId(clusterId)
                setActiveTab('radar')
              }}
            />
          )}

          {!loading && data && activeTab === 'lab' && <AiLabView mode={mode} />}

          {!loading && data && activeTab === 'brief' && (
            <ExecutiveBriefView
              mode={mode}
              modeLabel={data.modeLabel}
              kpis={data.kpis}
              clusters={data.clusters}
            />
          )}
        </main>
      </div>

      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        clusters={data?.clusters || []}
        onNavigateTab={setActiveTab}
        onSwitchMode={setMode}
        onSelectCluster={setSelectedClusterId}
        onSimulateSpike={handleSimulateSpike}
      />

      {toast && (
        <div className="toast-banner" role="status">
          <AlertTriangle size={16} color="#f59e0b" style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: '0.82rem', flex: 1 }}>{toast.message}</div>
          <button
            type="button"
            className="btn btn-sm"
            style={{ padding: 2, background: 'transparent', color: '#e4e4e7' }}
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
          >
            <X size={13} />
          </button>
        </div>
      )}
    </div>
  )
}
