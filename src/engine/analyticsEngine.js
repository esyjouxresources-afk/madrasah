// Analytics Engine — computes all insights from local IndexedDB
import { db, getProfile, getTechniqueStats } from '../db/madrasahDB'
import { TECHNIQUES, TECHNIQUE_META } from './techniqueEngine'
import { SURAHS } from '../data/surahs'

// ── OVERVIEW STATS ─────────────────────────────────────────────────────────
export async function getOverviewStats() {
  const profile  = await getProfile()
  const allAyahs = await db.ayahStatus.toArray()
  const sessions = await db.sessions.toArray()

  const memorised = allAyahs.filter(a => a.status === 'memorised').length
  const inProgress = allAyahs.filter(a => a.status === 'in_progress').length

  // Total unique surahs touched
  const surahsTouched = new Set(allAyahs.map(a => a.surahNumber)).size

  // Fully memorised surahs
  const bySurah = {}
  allAyahs.forEach(a => {
    if (!bySurah[a.surahNumber]) bySurah[a.surahNumber] = []
    bySurah[a.surahNumber].push(a)
  })
  const surahsComplete = Object.entries(bySurah).filter(([num, ayahs]) => {
    const surah = SURAHS.find(s => s.number === Number(num))
    if (!surah) return false
    return ayahs.filter(a => a.status === 'memorised').length >= surah.ayahs
  }).length

  // Total session time (minutes)
  const totalMinutes = sessions.reduce((sum, s) => sum + (s.durationMinutes || 0), 0)

  // Average SRS score across all memorised ayahs
  const avgSrs = allAyahs.length
    ? (allAyahs.reduce((sum, a) => sum + (a.srsScore || 2), 0) / allAyahs.length).toFixed(1)
    : 0

  // Quran completion percentage (6236 total ayahs)
  const TOTAL_AYAHS = 6236
  const completionPct = Math.min(100, ((memorised / TOTAL_AYAHS) * 100).toFixed(1))

  return {
    memorised,
    inProgress,
    surahsTouched,
    surahsComplete,
    totalSessions: sessions.length,
    totalMinutes,
    streak:        profile.streak || 0,
    bestStreak:    profile.bestStreak || 0,
    avgSrs:        Number(avgSrs),
    completionPct: Number(completionPct),
    dailyTarget:   profile.dailyTarget || 3,
  }
}

// ── TECHNIQUE PERFORMANCE ──────────────────────────────────────────────────
export async function getTechniquePerformance() {
  const results = []

  for (const [key, id] of Object.entries(TECHNIQUES)) {
    const stats = await getTechniqueStats(id)
    const meta  = TECHNIQUE_META[id]

    // Get retention rate: % of ayahs with srsScore >= 3 using this technique
    const ayahs = await db.ayahStatus
      .where('techniqueUsed').equals(id)
      .toArray()

    const goodCount = ayahs.filter(a => (a.srsScore || 0) >= 3).length
    const retention = ayahs.length ? Math.round((goodCount / ayahs.length) * 100) : 0

    results.push({
      id,
      name:        meta.name,
      emoji:       meta.emoji,
      totalSessions: stats.totalSessions || 0,
      avgSrsScore:   stats.avgSrsScore   || 0,
      ayahCount:     ayahs.length,
      retention,
      bestFor:     meta.bestFor,
    })
  }

  // Sort by avg SRS score descending
  results.sort((a, b) => b.avgSrsScore - a.avgSrsScore)
  return results
}

// ── 7-DAY ACTIVITY ─────────────────────────────────────────────────────────
export async function getWeeklyActivity() {
  const sessions = await db.sessions.toArray()
  const days = []

  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = d.toDateString()

    const daySessions = sessions.filter(s => new Date(s.date).toDateString() === dateStr)
    const ayahsDone   = daySessions.length
    const avgScore    = daySessions.length
      ? (daySessions.reduce((sum, s) => sum + (s.srsScoreAfter || 2), 0) / daySessions.length).toFixed(1)
      : 0

    days.push({
      date:     d,
      dateStr,
      label:    d.toLocaleDateString('en-MY', { weekday: 'short' }),
      labelBM:  d.toLocaleDateString('ms-MY', { weekday: 'short' }),
      ayahs:    ayahsDone,
      avgScore: Number(avgScore),
      isToday:  i === 0,
    })
  }

  return days
}

// ── SURAH PROGRESS LIST ────────────────────────────────────────────────────
export async function getSurahProgressList() {
  const allAyahs = await db.ayahStatus.toArray()
  const result   = []

  // Group by surah
  const bySurah = {}
  allAyahs.forEach(a => {
    if (!bySurah[a.surahNumber]) bySurah[a.surahNumber] = []
    bySurah[a.surahNumber].push(a)
  })

  for (const [num, ayahs] of Object.entries(bySurah)) {
    const surah = SURAHS.find(s => s.number === Number(num))
    if (!surah) continue

    const memorisedCount = ayahs.filter(a => a.status === 'memorised').length
    const pct = Math.round((memorisedCount / surah.ayahs) * 100)
    const avgSrs = ayahs.length
      ? (ayahs.reduce((sum, a) => sum + (a.srsScore || 2), 0) / ayahs.length).toFixed(1)
      : 0
    const lastRevised = ayahs
      .filter(a => a.lastRevised)
      .sort((a, b) => new Date(b.lastRevised) - new Date(a.lastRevised))[0]?.lastRevised

    result.push({
      number:    surah.number,
      name:      surah.name,
      arabic:    surah.arabic,
      total:     surah.ayahs,
      memorised: memorisedCount,
      pct,
      avgSrs:    Number(avgSrs),
      complete:  memorisedCount >= surah.ayahs,
      lastRevised,
    })
  }

  return result.sort((a, b) => b.pct - a.pct)
}

// ── DOMINANT TECHNIQUE ─────────────────────────────────────────────────────
export async function getDominantTechnique() {
  const perf = await getTechniquePerformance()
  const withData = perf.filter(p => p.totalSessions >= 3)
  if (!withData.length) return null
  return withData[0] // already sorted by avgSrsScore
}

// ── RETENTION INSIGHT ──────────────────────────────────────────────────────
export async function getRetentionInsight() {
  const allAyahs = await db.ayahStatus.where('status').equals('memorised').toArray()
  if (!allAyahs.length) return null

  const today = new Date()
  const strong = allAyahs.filter(a => (a.srsScore || 0) >= 3).length
  const weak   = allAyahs.filter(a => (a.srsScore || 0) <= 2).length

  // Overdue count
  const overdue = allAyahs.filter(a =>
    a.nextRevisionDue && new Date(a.nextRevisionDue) < today
  ).length

  return {
    total:      allAyahs.length,
    strong,
    weak,
    overdue,
    strongPct:  allAyahs.length ? Math.round((strong / allAyahs.length) * 100) : 0,
    weakPct:    allAyahs.length ? Math.round((weak   / allAyahs.length) * 100) : 0,
    overduePct: allAyahs.length ? Math.round((overdue / allAyahs.length) * 100) : 0,
  }
}
