/**
 * Shared client-side Hinglish & Urgency NLP helper.
 * Mirrors backend/pipelines/hinglish_cleaner.py so both "NLP X-Ray"
 * and "Hinglish AI Lab" stay 100% consistent with Krishna's Python pipeline.
 */

export const HINGLISH_LEXICON = {
  paani: 'water',
  pani: 'water',
  paise: 'money',
  paisa: 'money',
  nahi: 'not',
  nhi: 'not',
  band: 'down/closed',
  ganda: 'dirty',
  kharab: 'broken',
  kat: 'deducted',
  gaye: 'gone',
  kal: 'tomorrow',
  aaj: 'today',
  subah: 'morning',
  raat: 'night',
  bhai: 'bro',
  yaar: 'friend',
  mein: 'in',
  se: 'from',
  aa: 'coming',
  raha: 'is',
  rahi: 'is',
  ho: 'happening',
  karo: 'do',
  bahut: 'very',
  bilkul: 'completely',
  lag: 'delay',
  jam: 'traffic-jam',
  khade: 'stuck',
  chal: 'working',
}

export const URGENT_TOKENS = new Set([
  '502',
  'crash',
  'crashing',
  'failed',
  'failing',
  'water',
  'dirty',
  'stuck',
  'down',
  'urgent',
  'refund',
  'deducted',
  'broken',
  'outage',
  'timeout',
  'error',
  'uninstall',
  'uninstalling',
  'traffic-jam',
  'jam',
  'contamination',
  'delay',
])

const FILLER_WORDS = new Set(['bhai', 'yaar', 'bro', 'hi', 'ke', 'ki', 'ka', 'hai', 'hain', 'aur', 'par', 'pe', 'se', 'mein'])

/**
 * Splits text into annotated segments for the "NLP X-Ray" highlighter.
 */
export function tokenizeWithXRay(text) {
  const parts = text.split(/(\s+)/)
  return parts.map((part, idx) => {
    if (/^\s+$/.test(part)) {
      return { id: idx, raw: part, type: 'space' }
    }
    const clean = part.toLowerCase().replace(/[^a-z0-9]/g, '')
    const normalized = HINGLISH_LEXICON[clean]
    const isUrgent = URGENT_TOKENS.has(clean) || (normalized && URGENT_TOKENS.has(normalized))

    if (normalized) {
      return {
        id: idx,
        raw: part,
        clean,
        normalized,
        type: isUrgent ? 'hinglish-urgent' : 'hinglish',
      }
    }
    if (isUrgent) {
      return {
        id: idx,
        raw: part,
        clean,
        type: 'urgent',
      }
    }
    return { id: idx, raw: part, clean, type: 'normal' }
  })
}

/**
 * Runs a transparent 4-stage preview pipeline matching backend/app/main.py.
 */
export function runLocalSignalPipeline(text, mode = 'civic') {
  const annotated = tokenizeWithXRay(text)
  const wordTokens = annotated.filter((t) => t.type !== 'space' && t.clean)

  const hinglishHits = wordTokens.filter(
    (t) => t.type === 'hinglish' || t.type === 'hinglish-urgent'
  )
  const urgentHits = wordTokens.filter(
    (t) => t.type === 'urgent' || t.type === 'hinglish-urgent'
  )

  const normalizedWords = wordTokens
    .map((t) => t.normalized || t.clean)
    .filter((w) => w && !FILLER_WORDS.has(w))

  const normalizedText = normalizedWords.join(' ')
  const isHinglish = hinglishHits.length > 0
  const urgencyScore = Math.min(98, 22 + urgentHits.length * 24 + (text.includes('!') ? 8 : 0))
  const severity = urgencyScore >= 65 ? 'high' : urgencyScore >= 40 ? 'medium' : 'low'

  let predictedCluster =
    mode === 'civic' ? 'General Civic Chatter' : 'General Product Feedback'
  if (/water|paani|tanker|tap/.test(normalizedText)) {
    predictedCluster = 'East Zone Water Supply Disruption & Contamination'
  } else if (/exam|admit|502|portal|hall/.test(normalizedText)) {
    predictedCluster = 'University Semester Portal Crash & Hall Ticket Errors'
  } else if (/metro|traffic|jam|bus|underpass|road/.test(normalizedText)) {
    predictedCluster = 'Expressway Waterlogging & Metro Feeder Delay'
  } else if (/upi|money|deducted|payment|checkout|order/.test(normalizedText)) {
    predictedCluster = 'UPI Auto-Pay Failing After App v4.2.1 Update'
  } else if (/fee|charge|delivery|price|uninstall/.test(normalizedText)) {
    predictedCluster = 'Hidden Platform Fee Causing Cart Abandonment'
  } else if (/gst|invoice|pdf|bill|export/.test(normalizedText)) {
    predictedCluster = 'Feature Request: Offline Bill Export & GST PDF'
  }

  return {
    rawText: text,
    normalizedText: normalizedText || text.toLowerCase(),
    language: isHinglish ? 'Hinglish (Code-Mixed)' : 'English',
    hinglishReplacements: hinglishHits.map((t) => ({
      from: t.clean,
      to: t.normalized,
    })),
    urgentTokens: [...new Set(urgentHits.map((t) => t.clean))],
    urgencyScore,
    emotion:
      urgencyScore >= 70
        ? 'Anger / High Urgency'
        : urgencyScore >= 45
        ? 'Frustration / Concern'
        : 'Neutral / Informational',
    severity,
    predictedCluster,
    simulatedZDelta: severity === 'high' ? '+0.35 σ' : '+0.08 σ',
    note: 'Preview pipeline active (toggle USE_MOCK_API = false for live FastAPI ML)',
  }
}
