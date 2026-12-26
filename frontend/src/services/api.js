import { MOCK_PULSE_DATA } from '../data/mockPulseData'

/**
 * Toggle this to `false` once Krishna's FastAPI backend is running on localhost:8000!
 * Because both mock and real API return the exact same JSON structure,
 * your frontend components won't break when connecting to real ML models.
 */
export const USE_MOCK_API = true
const API_BASE_URL = 'http://localhost:8000/api'

export async function fetchPulseDashboard(mode = 'civic') {
  if (USE_MOCK_API) {
    // Simulate a realistic network delay so loading states work properly
    await new Promise((resolve) => setTimeout(resolve, 180))
    return MOCK_PULSE_DATA[mode] || MOCK_PULSE_DATA.civic
  }

  const res = await fetch(`${API_BASE_URL}/dashboard?mode=${encodeURIComponent(mode)}`)
  if (!res.ok) {
    throw new Error(`Backend error: ${res.status}`)
  }
  return res.json()
}

/**
 * Manual Signal Analyzer (great for testing Hinglish/English classification live!).
 * When USE_MOCK_API is true, uses a transparent rule-based preview so you can
 * test the UI immediately before plugging in Krishna's NLP model.
 */
export async function analyzeManualSignal(text, mode = 'civic') {
  if (!USE_MOCK_API) {
    const res = await fetch(`${API_BASE_URL}/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, mode }),
    })
    if (!res.ok) throw new Error(`Analyze failed: ${res.status}`)
    return res.json()
  }

  const lower = text.toLowerCase()
  const hinglishHints = ['nahi', 'hai', 'kya', 'paani', 'paise', 'bhai', 'karo', 'ho raha', 'ganda', 'band']
  const isHinglish = hinglishHints.some((word) => lower.includes(word))

  const urgentHints = ['crash', 'failed', 'paani', '502', 'down', 'kat gaye', 'stuck', 'urgent', 'jam', 'error']
  const isUrgent = urgentHints.some((word) => lower.includes(word))

  let predictedCluster = mode === 'civic' ? 'General Civic Chatter' : 'General Product Feedback'
  if (lower.includes('water') || lower.includes('paani')) {
    predictedCluster = 'East Zone Water Supply Disruption & Contamination'
  } else if (lower.includes('exam') || lower.includes('admit') || lower.includes('502')) {
    predictedCluster = 'University Semester Portal Crash & Hall Ticket Errors'
  } else if (lower.includes('upi') || lower.includes('paise') || lower.includes('payment')) {
    predictedCluster = 'UPI Auto-Pay Failing After App v4.2.1 Update'
  } else if (lower.includes('fee') || lower.includes('charge')) {
    predictedCluster = 'Hidden Platform Fee Causing Cart Abandonment'
  }

  return {
    language: isHinglish ? 'Hinglish (Code-Mixed)' : 'English',
    emotion: isUrgent ? 'Urgency / Frustration' : 'Neutral / Informational',
    severity: isUrgent ? 'high' : 'low',
    predictedCluster,
    note: 'Preview heuristic (switch USE_MOCK_API = false to use Krishna’s ML model)',
  }
}
