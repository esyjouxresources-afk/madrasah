import { useState, useEffect } from 'react'
import {
  getOverviewStats, getTechniquePerformance,
  getWeeklyActivity, getSurahProgressList,
  getDominantTechnique, getRetentionInsight
} from '../engine/analyticsEngine'
import { useLang } from '../context/LangContext'
import LangToggle from '../components/LangToggle'

// ── Mini bar chart — 7-day activity ────────────────────────────────────────
function WeekChart({ days, lang }) {
  const max = Math.max(...days.map(d => d.ayahs), 1)
  return (
    <div className="flex items-end gap-1.5 h-16">
      {days.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full flex flex-col justify-end" style={{ height: 48 }}>
            <div
              className={`w-full rounded-t-sm transition-all ${
                d.isToday ? 'bg-gold' : d.ayahs > 0 ? 'bg-forest-light' : 'bg-white/10'
              }`}
              style={{ height: `${Math.max(4, (d.ayahs / max) * 48)}px` }}
            />
          </div>
          <span className={`text-xs ${d.isToday ? 'text-gold font-semibold' : 'text-muted'}`}>
            {lang === 'bm' ? d.labelBM : d.label}
          </span>
          {d.ayahs > 0 && (
            <span className="text-gold text-xs font-bold">{d.ayahs}</span>
          )}
        </div>
      ))}
    </div>
  )
}

// ── Technique card ──────────────────────────────────────────────────────────
function TechniqueCard({ tech, isDominant, lang }) {
  const scoreColor = tech.avgSrsScore >= 3.5 ? 'text-gold' :
                     tech.avgSrsScore >= 2.5 ? 'text-green-400' :
                     tech.avgSrsScore >= 1.5 ? 'text-yellow-400' : 'text-red-400'

  const LABELS = {
    en: { sessions: 'sessions', ayahs: 'ayahs', retention: 'retention', dominant: 'Your best technique', score: 'Avg score' },
    bm: { sessions: 'sesi', ayahs: 'ayat', retention: 'pengekalan', dominant: 'Teknik terbaik anda', score: 'Purata skor' },
  }
  const L = LABELS[lang]

  return (
    <div className={`rounded-2xl border p-4 ${isDominant ? 'border-gold/50 bg-gold/5' : 'border-white/10 bg-forest/30'}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">{tech.emoji}</span>
          <div>
            <p className={`font-semibold text-sm ${isDominant ? 'text-gold' : 'text-white'}`}>{tech.name}</p>
            {isDominant && <p className="text-gold text-xs">{L.dominant}</p>}
          </div>
        </div>
        <div className="text-right">
          <p className={`text-2xl font-bold ${scoreColor}`}>{tech.avgSrsScore.toFixed(1)}</p>
          <p className="text-muted text-xs">{L.score}</p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { val: tech.totalSessions, label: L.sessions },
          { val: tech.ayahCount,     label: L.ayahs    },
          { val: `${tech.retention}%`, label: L.retention },
        ].map(s => (
          <div key={s.label} className="bg-forest-dark/40 rounded-lg p-2 text-center">
            <p className="text-white text-base font-bold">{s.val}</p>
            <p className="text-muted text-xs">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Retention bar */}
      <div className="mt-3">
        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              tech.retention >= 70 ? 'bg-gold' : tech.retention >= 40 ? 'bg-yellow-400' : 'bg-red-400'
            }`}
            style={{ width: `${tech.retention}%` }}
          />
        </div>
      </div>
    </div>
  )
}

// ── Surah progress row ──────────────────────────────────────────────────────
function SurahRow({ surah, lang }) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-white/5">
      <div className="w-8 h-8 rounded-full bg-forest flex items-center justify-center flex-shrink-0">
        <span className="text-gold text-xs font-bold">{surah.number}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <p className="text-white text-sm font-medium truncate">{surah.name}</p>
          <span className="text-muted text-xs ml-2 flex-shrink-0">
            {surah.memorised}/{surah.total}
          </span>
        </div>
        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${surah.complete ? 'bg-gold' : 'bg-forest-light'}`}
            style={{ width: `${surah.pct}%` }}
          />
        </div>
      </div>
      <div className="text-right flex-shrink-0 min-w-[40px]">
        {surah.complete
          ? <span className="text-gold text-sm">✅</span>
          : <span className="text-muted text-xs">{surah.pct}%</span>
        }
      </div>
    </div>
  )
}

// ── Main Analytics Screen ───────────────────────────────────────────────────
export function AnalyticsScreen({ onBack }) {
  const { lang } = useLang()
  const [loading, setLoading] = useState(true)
  const [overview, setOverview]     = useState(null)
  const [techniques, setTechniques] = useState([])
  const [weekDays, setWeekDays]     = useState([])
  const [surahs, setSurahs]         = useState([])
  const [dominant, setDominant]     = useState(null)
  const [retention, setRetention]   = useState(null)
  const [showAllSurahs, setShowAll] = useState(false)

  useEffect(() => {
    async function load() {
      setLoading(true)
      const [ov, tech, week, surahList, dom, ret] = await Promise.all([
        getOverviewStats(),
        getTechniquePerformance(),
        getWeeklyActivity(),
        getSurahProgressList(),
        getDominantTechnique(),
        getRetentionInsight(),
      ])
      setOverview(ov)
      setTechniques(tech)
      setWeekDays(week)
      setSurahs(surahList)
      setDominant(dom)
      setRetention(ret)
      setLoading(false)
    }
    load()
  }, [])

  const LABELS = {
    en: {
      title:          'My Progress',
      subtitle:       'Analytics',
      loading:        'Crunching your data…',
      empty:          'No data yet',
      emptySub:       'Complete your first memorisation session to see your analytics.',

      // Overview
      overviewTitle:  'Overview',
      memorised:      'Memorised',
      streak:         'Streak',
      bestStreak:     'Best streak',
      sessions:       'Sessions',
      completion:     'Completion',
      surahs:         'Surahs done',
      totalTime:      'Study time',
      ayahs:          'ayahs',
      days:           'days',
      mins:           'min',

      // Weekly
      weekTitle:      '7-Day Activity',
      weekSub:        'Ayahs memorised per day',
      noActivity:     'No activity this week yet',

      // Retention
      retentionTitle: 'Retention Health',
      strong:         'Strong',
      weak:           'Weak',
      overdue:        'Overdue',
      strongSub:      'SRS score ≥ 3 — well retained',
      weakSub:        'SRS score ≤ 2 — needs more revision',
      overdueSub:     'Past revision due date',

      // Techniques
      techTitle:      'Technique Performance',
      noTech:         'No technique data yet — complete 3+ sessions per technique',

      // Surahs
      surahTitle:     'Surah Progress',
      showAll:        'Show all',
      showLess:       'Show less',
      noSurahs:       'No surahs started yet',

      // Quran progress
      quranTitle:     'Quran Journey',
      quranSub:       (pct) => `${pct}% of the full Quran memorised`,
      of6236:         'of 6,236 ayahs',
    },
    bm: {
      title:          'Kemajuan Saya',
      subtitle:       'Analitik',
      loading:        'Menganalisis data anda…',
      empty:          'Tiada data lagi',
      emptySub:       'Selesaikan sesi hafazan pertama anda untuk melihat analitik anda.',

      overviewTitle:  'Gambaran Keseluruhan',
      memorised:      'Dihafaz',
      streak:         'Rentetan',
      bestStreak:     'Terbaik',
      sessions:       'Sesi',
      completion:     'Siapan',
      surahs:         'Surah siap',
      totalTime:      'Masa belajar',
      ayahs:          'ayat',
      days:           'hari',
      mins:           'min',

      weekTitle:      'Aktiviti 7 Hari',
      weekSub:        'Ayah dihafaz setiap hari',
      noActivity:     'Tiada aktiviti minggu ini lagi',

      retentionTitle: 'Kesihatan Ingatan',
      strong:         'Kuat',
      weak:           'Lemah',
      overdue:        'Tertunggak',
      strongSub:      'Skor SRS ≥ 3 — ingatan kuat',
      weakSub:        'Skor SRS ≤ 2 — perlukan ulang kaji',
      overdueSub:     'Lepas tarikh ulang kaji',

      techTitle:      'Prestasi Teknik',
      noTech:         'Tiada data teknik lagi — selesaikan 3+ sesi setiap teknik',

      surahTitle:     'Kemajuan Surah',
      showAll:        'Tunjuk semua',
      showLess:       'Tunjuk kurang',
      noSurahs:       'Belum ada surah yang dimulakan',

      quranTitle:     'Perjalanan Quran',
      quranSub:       (pct) => `${pct}% daripada Al-Quran penuh dihafaz`,
      of6236:         'daripada 6,236 ayah',
    },
  }
  const L = LABELS[lang]

  const isEmpty = !loading && (!overview || overview.memorised === 0)

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-forest px-5 pt-12 pb-5">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="text-muted text-2xl leading-none">‹</button>
          <div className="flex-1">
            <p className="text-gold text-xs font-semibold tracking-widest uppercase">{L.subtitle}</p>
            <h1 className="text-white text-2xl font-bold">{L.title}</h1>
          </div>
          <LangToggle />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scroll-thin px-5 pt-4 pb-24">

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-muted text-sm">{L.loading}</p>
          </div>
        )}

        {/* Empty state */}
        {isEmpty && (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <p className="text-5xl mb-4">📊</p>
            <h2 className="text-white text-lg font-semibold mb-2">{L.empty}</h2>
            <p className="text-muted text-sm leading-relaxed">{L.emptySub}</p>
          </div>
        )}

        {!loading && overview && overview.memorised > 0 && (
          <div className="flex flex-col gap-5">

            {/* ── Quran Journey ── */}
            <div className="bg-forest-dark border border-gold/20 rounded-2xl p-5">
              <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">{L.quranTitle}</p>
              <div className="flex items-end justify-between mb-2">
                <div>
                  <p className="text-white text-3xl font-bold">{overview.memorised}</p>
                  <p className="text-muted text-xs">{L.of6236}</p>
                </div>
                <p className={`text-4xl font-bold ${overview.completionPct > 0 ? 'text-gold' : 'text-muted'}`}>
                  {overview.completionPct}%
                </p>
              </div>
              {/* Full Quran progress bar */}
              <div className="h-3 bg-white/10 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-gradient-to-r from-gold to-gold-dim rounded-full transition-all"
                  style={{ width: `${Math.max(0.5, overview.completionPct)}%` }}
                />
              </div>
              <p className="text-muted text-xs text-right">{L.quranSub(overview.completionPct)}</p>
            </div>

            {/* ── Overview stats grid ── */}
            <div>
              <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">{L.overviewTitle}</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { val: overview.streak,        unit: L.days,  label: L.streak      },
                  { val: overview.bestStreak,     unit: L.days,  label: L.bestStreak  },
                  { val: overview.totalSessions,  unit: '',      label: L.sessions    },
                  { val: overview.surahsComplete, unit: '',      label: L.surahs      },
                  { val: overview.totalMinutes,   unit: L.mins,  label: L.totalTime   },
                  { val: overview.avgSrs,         unit: '/ 4',   label: 'Avg SRS'     },
                ].map((s, i) => (
                  <div key={i} className="bg-forest/40 border border-white/10 rounded-xl p-3 text-center">
                    <p className="text-white text-xl font-bold leading-tight">{s.val}</p>
                    <p className="text-gold text-xs">{s.unit}</p>
                    <p className="text-muted text-xs mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── 7-day activity chart ── */}
            <div className="bg-forest/40 border border-white/10 rounded-2xl p-4">
              <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-1">{L.weekTitle}</p>
              <p className="text-muted text-xs mb-4">{L.weekSub}</p>
              {weekDays.every(d => d.ayahs === 0) ? (
                <p className="text-muted text-sm text-center py-4">{L.noActivity}</p>
              ) : (
                <WeekChart days={weekDays} lang={lang} />
              )}
            </div>

            {/* ── Retention health ── */}
            {retention && retention.total > 0 && (
              <div className="bg-forest/40 border border-white/10 rounded-2xl p-4">
                <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">{L.retentionTitle}</p>
                <div className="flex flex-col gap-2">
                  {[
                    { label: L.strong,  sub: L.strongSub,  val: retention.strong,  pct: retention.strongPct,  color: 'bg-green-400' },
                    { label: L.weak,    sub: L.weakSub,    val: retention.weak,    pct: retention.weakPct,    color: 'bg-yellow-400' },
                    { label: L.overdue, sub: L.overdueSub, val: retention.overdue, pct: retention.overduePct, color: 'bg-red-400' },
                  ].map(r => (
                    <div key={r.label}>
                      <div className="flex items-center justify-between mb-1">
                        <div>
                          <span className="text-white text-sm font-medium">{r.label}</span>
                          <span className="text-muted text-xs ml-2">{r.sub}</span>
                        </div>
                        <span className="text-white text-sm font-bold">{r.val} <span className="text-muted text-xs">({r.pct}%)</span></span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full ${r.color} rounded-full transition-all`} style={{ width: `${r.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Technique performance ── */}
            <div>
              <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">{L.techTitle}</p>
              {techniques.every(t => t.totalSessions === 0) ? (
                <div className="bg-forest/30 border border-white/10 rounded-xl p-4">
                  <p className="text-muted text-sm text-center">{L.noTech}</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {techniques.map(tech => (
                    <TechniqueCard
                      key={tech.id}
                      tech={tech}
                      isDominant={dominant?.id === tech.id}
                      lang={lang}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* ── Dominant technique insight card ── */}
            {dominant && (
              <div className="bg-gold/10 border border-gold/30 rounded-2xl p-4 flex items-start gap-3">
                <span className="text-2xl">{dominant.emoji}</span>
                <div>
                  <p className="text-gold font-semibold text-sm mb-1">
                    {lang === 'bm' ? 'Teknik terbaik anda' : 'Your best technique'}
                  </p>
                  <p className="text-parch/80 text-sm">
                    {lang === 'bm'
                      ? `Anda mengekalkan ingatan paling baik menggunakan ${dominant.name} — purata skor SRS ${dominant.avgSrsScore.toFixed(1)}/4.`
                      : `You retain best using ${dominant.name} — avg SRS score ${dominant.avgSrsScore.toFixed(1)}/4. The app will prioritise this for new ayahs.`
                    }
                  </p>
                </div>
              </div>
            )}

            {/* ── Surah progress ── */}
            <div>
              <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">{L.surahTitle}</p>
              {surahs.length === 0 ? (
                <p className="text-muted text-sm text-center py-4">{L.noSurahs}</p>
              ) : (
                <div className="bg-forest/40 border border-white/10 rounded-2xl px-4 py-2">
                  {(showAllSurahs ? surahs : surahs.slice(0, 5)).map(s => (
                    <SurahRow key={s.number} surah={s} lang={lang} />
                  ))}
                  {surahs.length > 5 && (
                    <button
                      onClick={() => setShowAll(!showAllSurahs)}
                      className="w-full text-center text-gold text-xs font-semibold py-3 underline"
                    >
                      {showAllSurahs ? L.showLess : `${L.showAll} (${surahs.length})`}
                    </button>
                  )}
                </div>
              )}
            </div>

          </div>
        )}

        <div className="h-8" />
      </div>
    </div>
  )
}
