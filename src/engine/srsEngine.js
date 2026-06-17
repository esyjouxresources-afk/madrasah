// SRS Engine — Spaced Repetition for Quran memorisation
import { upsertAyahStatus, logSession, updateTechniqueStats, getProfile, saveProfile } from '../db/madrasahDB'
import { getNextRevisionDate, getInitialSrsScore } from './techniqueEngine'

// Called after user rates an ayah at end of session
export async function recordAyahResult({ surahNumber, ayahNumber, technique, srsScore, durationMinutes, isNew }) {
  const now = new Date().toISOString()

  // Upsert ayah status in DB
  await upsertAyahStatus({
    surahNumber,
    ayahNumber,
    status: 'memorised',
    dateMem: isNew ? now : undefined,
    lastRevised: now,
    nextRevisionDue: getNextRevisionDate(srsScore),
    srsScore,
    revisionCount: isNew ? 1 : undefined, // will increment in upsert
    techniqueUsed: technique,
  })

  // Log session
  await logSession({
    surahNumber,
    ayahNumber,
    technique,
    durationMinutes: durationMinutes || 0,
    completionStatus: 'done',
    srsScoreAfter: srsScore,
  })

  // Update technique performance stats
  await updateTechniqueStats(technique, srsScore)
}

// Update streak after a session
export async function updateStreak() {
  const profile = await getProfile()
  const today   = new Date().toDateString()

  if (profile.lastActiveDate === today) return // already updated today

  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const wasYesterday = profile.lastActiveDate === yesterday.toDateString()

  const newStreak    = wasYesterday ? (profile.streak || 0) + 1 : 1
  const bestStreak   = Math.max(newStreak, profile.bestStreak || 0)
  const totalMem     = (profile.totalMem || 0) + 1

  await saveProfile({
    ...profile,
    streak:        newStreak,
    bestStreak,
    totalMem,
    lastActiveDate: today,
  })

  return newStreak
}
