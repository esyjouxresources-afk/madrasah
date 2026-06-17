// Technique Engine — decides which of the 3 techniques to use per ayah
// Runs after 10 sessions to personalise based on user performance

export const TECHNIQUES = {
  LINK_2020: '20_20',
  DISTRIB_6446: '6446',
  CHUNK_3X3: '3x3',
}

export const TECHNIQUE_META = {
  [TECHNIQUES.LINK_2020]: {
    id: TECHNIQUES.LINK_2020,
    name: '20/20 Link Method',
    emoji: '🔁',
    description: 'Read 20x then recall 20x. Link consecutive ayahs.',
    bestFor: 'Short ayahs (≤10 words)',
    estimatedMinPerAyah: 4,
  },
  [TECHNIQUES.DISTRIB_6446]: {
    id: TECHNIQUES.DISTRIB_6446,
    name: '6-4-4-6 Strategy',
    emoji: '🕌',
    description: 'Spread across prayer times. 6 at Fajr, 4 at Asr, 4 at Maghrib, revise 6 at night.',
    bestFor: 'Daily routine builders',
    estimatedMinPerAyah: 3,
  },
  [TECHNIQUES.CHUNK_3X3]: {
    id: TECHNIQUES.CHUNK_3X3,
    name: '3×3 Micro-Chunking',
    emoji: '🧩',
    description: 'Break each ayah into 3-4 word chunks. Repeat 3x each, building cumulatively.',
    bestFor: 'Long or complex ayahs (>20 words)',
    estimatedMinPerAyah: 7,
  },
}

// Count words in Arabic text (split by spaces)
function countWords(text) {
  if (!text) return 10 // default if no text
  return text.trim().split(/\s+/).length
}

// Rule-based assignment (first 10 sessions or no profile)
function ruleBasedTechnique(wordCount, hasPrayerNotifs = false) {
  if (wordCount <= 10) return TECHNIQUES.LINK_2020
  if (wordCount > 20)  return TECHNIQUES.CHUNK_3X3
  // 11–20 words
  if (hasPrayerNotifs) return TECHNIQUES.DISTRIB_6446
  return TECHNIQUES.LINK_2020
}

// After 10 sessions — use personal performance data
function personalisedTechnique(wordCount, techniqueStats, hasPrayerNotifs = false) {
  const fallback = ruleBasedTechnique(wordCount, hasPrayerNotifs)

  if (!techniqueStats || Object.keys(techniqueStats).length < 2) {
    return fallback
  }

  // Find technique with highest avg SRS score
  let best = null
  let bestScore = 0

  Object.entries(techniqueStats).forEach(([technique, stats]) => {
    if (stats.totalSessions >= 3 && stats.avgSrsScore > bestScore) {
      bestScore = stats.avgSrsScore
      best = technique
    }
  })

  // Only override if personal data is clearly better (score > 3.0)
  if (best && bestScore > 3.0) {
    // Still respect word count extremes
    if (wordCount <= 5)  return TECHNIQUES.LINK_2020
    if (wordCount > 30)  return TECHNIQUES.CHUNK_3X3
    return best
  }

  return fallback
}

/**
 * Main export — decide technique for a given ayah
 * @param {string} ayahText - Arabic text of the ayah
 * @param {object} techniqueStats - { '20_20': {...}, '6446': {...}, '3x3': {...} }
 * @param {number} sessionCount - total user sessions so far
 * @param {boolean} hasPrayerNotifs - user has prayer notifications enabled
 * @returns {string} technique id
 */
export function decideTechnique(ayahText, techniqueStats = {}, sessionCount = 0, hasPrayerNotifs = false) {
  const wordCount = countWords(ayahText)

  if (sessionCount < 10) {
    return ruleBasedTechnique(wordCount, hasPrayerNotifs)
  }

  return personalisedTechnique(wordCount, techniqueStats, hasPrayerNotifs)
}

// SRS scoring — maps user rating to days until next revision
export const SRS_GAPS = {
  1: 1,   // Struggled  → 1 day
  2: 3,   // Okay       → 3 days
  3: 7,   // Good       → 7 days
  4: 14,  // Excellent  → 14 days
}

export const SRS_LABELS = {
  1: { label: 'Struggled', emoji: '😓', color: 'text-red-400' },
  2: { label: 'Okay',      emoji: '😐', color: 'text-yellow-400' },
  3: { label: 'Good',      emoji: '😊', color: 'text-green-400' },
  4: { label: 'Excellent', emoji: '⭐', color: 'text-gold' },
}

export function getNextRevisionDate(srsScore) {
  const days = SRS_GAPS[srsScore] || 3
  const next = new Date()
  next.setDate(next.getDate() + days)
  return next.toISOString()
}

// Initial SRS score by technique (20/20 = stronger start)
export function getInitialSrsScore(technique) {
  const map = {
    [TECHNIQUES.LINK_2020]:    3,   // Good
    [TECHNIQUES.DISTRIB_6446]: 3,   // Good
    [TECHNIQUES.CHUNK_3X3]:    2,   // Okay (complex ayah, revisit sooner)
  }
  return map[technique] || 2
}
