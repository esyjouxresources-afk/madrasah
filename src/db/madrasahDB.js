import Dexie from 'dexie'

export const db = new Dexie('MadrasahDB')

db.version(1).stores({
  // Each ayah the user has interacted with
  ayahStatus: '[surahNumber+ayahNumber], surahNumber, status, dateMem, lastRevised, nextRevisionDue, srsScore, revisionCount, techniqueUsed',

  // Each memorisation or revision session
  sessions: '++id, surahNumber, ayahNumber, technique, date, durationMinutes, completionStatus, srsScoreAfter',

  // User profile — single row, key = 'profile'
  userProfile: 'key',

  // Technique performance stats — key = technique name
  techniqueStats: 'technique',

  // Backlog tracker — one row per day missed
  backlog: '++id, date, ayahsMissed',
})

// ── Helpers ────────────────────────────────────────────

export async function getProfile() {
  return (await db.userProfile.get('profile')) || {
    key: 'profile',
    dailyTarget: 3,
    streak: 0,
    lastActiveDate: null,
    totalMem: 0,
    onboarded: false,
    dominantTechnique: null,
    sessionCount: 0,
  }
}

export async function saveProfile(data) {
  await db.userProfile.put({ key: 'profile', ...data })
}

export async function getAyahStatus(surahNumber, ayahNumber) {
  return db.ayahStatus.get([surahNumber, ayahNumber])
}

export async function upsertAyahStatus(record) {
  await db.ayahStatus.put(record)
}

export async function getSurahProgress(surahNumber) {
  const ayahs = await db.ayahStatus.where('surahNumber').equals(surahNumber).toArray()
  return ayahs
}

export async function logSession(session) {
  await db.sessions.add({ ...session, date: new Date().toISOString() })
  // Increment session count in profile
  const profile = await getProfile()
  await saveProfile({ ...profile, sessionCount: (profile.sessionCount || 0) + 1 })
}

export async function getTechniqueStats(technique) {
  return (await db.techniqueStats.get(technique)) || {
    technique,
    totalSessions: 0,
    totalSrsScore: 0,
    avgSrsScore: 0,
  }
}

export async function updateTechniqueStats(technique, srsScore) {
  const stats = await getTechniqueStats(technique)
  const totalSessions = stats.totalSessions + 1
  const totalSrsScore = stats.totalSrsScore + srsScore
  await db.techniqueStats.put({
    technique,
    totalSessions,
    totalSrsScore,
    avgSrsScore: parseFloat((totalSrsScore / totalSessions).toFixed(2)),
  })
}

// Get today's queue of ayahs due for revision
export async function getRevisionQueue() {
  const today = new Date().toDateString()
  const all = await db.ayahStatus
    .where('status').anyOf(['memorised', 'in_progress'])
    .toArray()
  return all.filter(a => {
    if (!a.nextRevisionDue) return false
    return new Date(a.nextRevisionDue) <= new Date()
  })
}

// Count backlog days
export async function getBacklogDays(dailyTarget) {
  const queue = await getRevisionQueue()
  if (!dailyTarget || dailyTarget === 0) return 0
  return Math.floor(queue.length / dailyTarget)
}
