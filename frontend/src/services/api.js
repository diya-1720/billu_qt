import { MOCK_PULSE_DATA } from '../data/mockPulseData'
import { runLocalSignalPipeline } from '../utils/hinglishEngine'

/**
 * Toggle this to `false` once Krishna's FastAPI backend is running on localhost:8000.
 * Both mock and real API return the exact same core structure.
 */
export const USE_MOCK_API = true
const API_BASE_URL = 'http://localhost:8000/api'

export async function fetchPulseDashboard(mode = 'civic') {
  if (USE_MOCK_API) {
    await new Promise((resolve) => setTimeout(resolve, 260))
    return structuredClone(MOCK_PULSE_DATA[mode] || MOCK_PULSE_DATA.civic)
  }

  const res = await fetch(`${API_BASE_URL}/dashboard?mode=${encodeURIComponent(mode)}`)
  if (!res.ok) {
    throw new Error(`Backend error: ${res.status}`)
  }
  const json = await res.json()
  const fallback = MOCK_PULSE_DATA[mode] || MOCK_PULSE_DATA.civic
  return {
    ...fallback,
    ...json,
    monitors: json.monitors || fallback.monitors,
    incidentLogs: json.incidentLogs || fallback.incidentLogs,
  }
}

export async function analyzeManualSignal(text, mode = 'civic') {
  if (!USE_MOCK_API) {
    const res = await fetch(`${API_BASE_URL}/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, mode }),
    })
    if (!res.ok) throw new Error(`Analyze failed: ${res.status}`)
    const backendRes = await res.json()
    const localPreview = runLocalSignalPipeline(text, mode)
    return {
      ...localPreview,
      ...backendRes,
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 140))
  return runLocalSignalPipeline(text, mode)
}
