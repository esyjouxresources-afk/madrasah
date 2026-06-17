// Muraja'ah Engine — Sabak Para + Manzil + Backlog
// Implements the traditional 3-layer revision system

import { db, getProfile, saveProfile } from '../db/madrasahDB'
import { SURAHS } from '../data/surahs'

// ── MANZIL DEFINITIONS ─────────────────────────────────────────────────────
// Quran divided into 7 Manzils (traditional weekly cycle)
// Each manzil covers specific Surahs
export const MANZILS = [
  { id: 1, label: 'Manzil 1', surahs: [1, 2, 3, 4],           juzRange: '1–4'   },
  { id: 2, label: 'Manzil 2', surahs: [5, 6, 7],              juzRange: '5–7'   },
  { id: 3, label: 'Manzil 3', surahs: [8, 9, 10, 11, 12, 13, 14, 15, 16], juzRange: '8–14' },
  { id: 4, label: 'Manzil 4', surahs: [17, 18, 19, 20, 21, 22, 23, 24, 25], juzRange: '15–18' },
  { id: 5, label: 'Manzil 5', surahs: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36], juzRange: '19–22' },
  { id: 6, label: 'Manzil 6', surahs: [37, 38, 39, 40, 41, 42, 43, 44, 45, 46], juzRange: '23–25' },
  { id: 7, label: 'Manzil 7', surahs: [47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114], juzRange: '26–30' },
]

// Get today's Manzil (rotates day 0–6 based on day of week)
export function getTodayManzil() {
  const day = new Date().getDay() // 0=Sun, 6=Sat
  return MANZILS[day % 7]
}

// ── LAYER DEFINITIONS ──────────────────────────────────────────────────────
export const LAYERS = {
  SABAK:       'sabak',       // new lesson today
  SABAK_PARA:  'sabak_para',  // last 20–40 pages (recent memory)
  MANZIL:      'manzil',      // full Quran cycle (weekly)
  OVERDUE:     'overdue',     // missed revisions
}

// ── BUILD TODAY'S QUEUE ────────────────────────────────────────────────────
export async function buildTodayQueue() {
  const today    = new Date()
  const todayStr = today.toDateString()

  // All memorised ayahs
  const allAyahs = await db.ayahStatus
    .where('status').equals('memorised')
    .toArray()

  if (!allAyahs.length) return { sabakPara: [], manzil: [], overdue: [], total: 0 }

  // Sort by date memorised (most recent first)
  allAyahs.sort((a, b) => new Date(b.dateMem) - new Date(a.dateMem))

  // ── SABAK PARA ──
  // Last 40 ayahs memorised (recent memory layer)
  // Flag overdue if not revised in 3+ days
  const recentAyahs = allAyahs.slice(0, 40)
  const sabakPara = recentAyahs.filter(a => {
    if (!a.lastRevised) return true
    const daysSince = Math.floor((today - new Date(a.lastRevised)) / 86400000)
    return daysSince >= 1 // due daily
  })

  // ── MANZIL ──
  // Only ayahs from today's Manzil surahs that are fully memorised
  const todayManzil   = getTodayManzil()
  const manzilSurahs  = new Set(todayManzil.surahs)
  const manzilAyahs   = allAyahs.filter(a => {
    if (!manzilSurahs.has(a.surahNumber)) return false
    // Due if lastRevised > 6 days ago (weekly cycle) or never revised as manzil
    if (!a.lastRevised) return true
    const daysSince = Math.floor((today - new Date(a.lastRevised)) / 86400000)
    return daysSince >= 6
  })

  // ── OVERDUE ──
  // Any ayah whose nextRevisionDue has passed (SRS-based)
  const overdue = allAyahs.filter(a => {
    if (!a.nextRevisionDue) return false
    return new Date(a.nextRevisionDue) < today
  }).sort((a, b) => new Date(a.nextRevisionDue) - new Date(b.nextRevisionDue))

  return {
    sabakPara: sabakPara.slice(0, 20), // cap at 20 to avoid overwhelming
    manzil:    manzilAyahs,
    overdue:   overdue.slice(0, 15),   // cap at 15
    todayManzil,
    total:     sabakPara.length + manzilAyahs.length + overdue.length,
  }
}

// ── MARK AYAH AS REVISED ───────────────────────────────────────────────────
export async function markRevised(surahNumber, ayahNumber, srsScore) {
  const existing = await db.ayahStatus.get([surahNumber, ayahNumber])
  if (!existing) return

  const gaps = { 1: 1, 2: 3, 3: 7, 4: 14 }
  const nextDue = new Date()
  nextDue.setDate(nextDue.getDate() + (gaps[srsScore] || 3))

  await db.ayahStatus.put({
    ...existing,
    lastRevised:      new Date().toISOString(),
    nextRevisionDue:  nextDue.toISOString(),
    srsScore,
    revisionCount:    (existing.revisionCount || 0) + 1,
  })
}

// ── BACKLOG MANAGEMENT ─────────────────────────────────────────────────────
export async function getBacklogStatus() {
  const profile = await getProfile()
  const queue   = await buildTodayQueue()
  const total   = queue.total
  const days    = profile.dailyTarget ? Math.floor(total / profile.dailyTarget) : 0
  return {
    totalDue:    total,
    backlogDays: days,
    isCritical:  days > 7,
    breakdown: {
      sabakPara: queue.sabakPara.length,
      manzil:    queue.manzil.length,
      overdue:   queue.overdue.length,
    }
  }
}

// Reset backlog — clears all revision dates so user starts fresh
export async function resetBacklog() {
  const allAyahs = await db.ayahStatus.toArray()
  const resetDate = new Date()
  resetDate.setDate(resetDate.getDate() + 1) // all due tomorrow

  for (const a of allAyahs) {
    await db.ayahStatus.put({
      ...a,
      nextRevisionDue: resetDate.toISOString(),
      lastRevised:     new Date().toISOString(),
    })
  }

  const profile = await getProfile()
  await saveProfile({ ...profile, streak: 0, totalMem: 0 })
}

// ── HELPERS ────────────────────────────────────────────────────────────────
export function getSurahName(surahNumber) {
  return SURAHS.find(s => s.number === surahNumber)?.name || `Surah ${surahNumber}`
}

export function getSurahArabic(surahNumber) {
  return SURAHS.find(s => s.number === surahNumber)?.arabic || ''
}

// Group ayahs by surah for display
export function groupBySurah(ayahs) {
  const map = {}
  ayahs.forEach(a => {
    if (!map[a.surahNumber]) map[a.surahNumber] = []
    map[a.surahNumber].push(a)
  })
  return Object.entries(map).map(([surahNumber, items]) => ({
    surahNumber: Number(surahNumber),
    name:        getSurahName(Number(surahNumber)),
    arabic:      getSurahArabic(Number(surahNumber)),
    ayahs:       items.sort((a, b) => a.ayahNumber - b.ayahNumber),
  }))
}

// Estimate revision time in minutes
export function estimateRevisionTime(ayahCount) {
  const mins = Math.ceil(ayahCount * 1.5)
  if (mins < 60) return `~${mins} min`
  return `~${Math.ceil(mins / 60)} hr`
}
