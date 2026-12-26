import { useEffect, useMemo, useState } from 'react'
import { Layers } from 'lucide-react'
import Navbar from './components/Navbar'
import KpiCards from './components/KpiCards'
import ClusterCard from './components/ClusterCard'
import ClusterDetailPanel from './components/ClusterDetailPanel'
import OpportunityMatrix from './components/OpportunityMatrix'
import SignalSimulator from './components/SignalSimulator'
import { fetchPulseDashboard, USE_MOCK_API } from './services/api'

export default function App() {
  const [mode, setMode] = useState('civic')
  const [data, setData] = useState(null)
  const [selectedClusterId, setSelectedClusterId] = useState(null)
  const [severityFilter, setSeverityFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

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
    return data.clusters.filter((cluster) => {
      const matchesSeverity =
        severityFilter === 'all' || cluster.severity === severityFilter
      const q = searchQuery.trim().toLowerCase()
      const matchesSearch =
        !q ||
        cluster.title.toLowerCase().includes(q) ||
        cluster.whyTrending.toLowerCase().includes(q) ||
        cluster.keywords.some((kw) => kw.toLowerCase().includes(q))
      return matchesSeverity && matchesSearch
    })
  }, [data, severityFilter, searchQuery])

  const selectedCluster =
    filteredClusters.find((c) => c.id === selectedClusterId) ||
    filteredClusters[0] ||
    null

  return (
    <div className="app-shell">
      <Navbar
        mode={mode}
        onModeChange={(nextMode) => {
          setMode(nextMode)
          setSeverityFilter('all')
          setSearchQuery('')
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        useMockApi={USE_MOCK_API}
      />

      <main className="main-container">
        {loading && (
          <div className="card" style={{ color: 'var(--text-secondary)' }}>
            Loading Pulse Intelligence Radar...
          </div>
        )}

        {error && (
          <div className="card" style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}>
            {error}
          </div>
        )}

        {!loading && data && (
          <>
            <KpiCards kpis={data.kpis} />

            <div className="dashboard-grid">
              {/* Left Column: Discovered Clusters */}
              <section>
                <div className="section-header">
                  <h2 className="section-title">
                    <Layers size={18} color="var(--accent)" />
                    Emerging Issue Clusters
                  </h2>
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
                </div>

                <div className="cluster-list">
                  {filteredClusters.length === 0 ? (
                    <div className="card" style={{ color: 'var(--text-secondary)' }}>
                      No clusters match your current filter.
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

              {/* Right Column: Deep Inspector */}
              <ClusterDetailPanel cluster={selectedCluster} />
            </div>

            <div className="bottom-grid">
              <OpportunityMatrix
                clusters={filteredClusters}
                selectedId={selectedCluster?.id}
                onSelect={setSelectedClusterId}
              />
              <SignalSimulator mode={mode} sources={data.sources} />
            </div>
          </>
        )}
      </main>
    </div>
  )
}
