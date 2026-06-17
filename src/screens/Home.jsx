import { useState, useEffect } from 'react'
import { getProfile, getRevisionQueue, getBacklogDays } from '../db/madrasahDB'
import { getTodayHadith } from '../data/i18n'
import { useLang } from '../context/LangContext'
import LangToggle from '../components/LangToggle'
import BacklogAlert from '../components/BacklogAlert'

const DAYS_EN = ['Su','Mo','Tu','We','Th','Fr','Sa']
const DAYS_BM = ['Ah','Is','Se','Ra','Kh','Ju','Sa']

function StreakBar({ streak, lang }) {
  const today = new Date().getDay()
  const days = lang === 'bm' ? DAYS_BM : DAYS_EN
  return (
    <div className="flex justify-between gap-1">
      {days.map((d, i) => {
        const isToday = i === today
        const active  = i < today && streak > (today - i)
        return (
          <div key={d} className="flex-1 flex flex-col items-center gap-1">
            <div className={`w-full h-1.5 rounded-full ${isToday ? 'bg-gold' : active ? 'bg-forest-light' : 'bg-white/10'}`} />
            <span className={`text-xs ${isToday ? 'text-gold font-semibold' : 'text-muted'}`}>{d}</span>
          </div>
        )
      })}
    </div>
  )
}

export default function Home({ onNavigate }) {
  const { t, lang } = useLang()
  const T = t.home
  const [profile, setProfile]     = useState(null)
  const [revQueue, setRevQueue]   = useState([])
  const [backlogDays, setBacklog] = useState(0)
  const [showBacklog, setShowBacklog] = useState(false)

  useEffect(() => {
    async function load() {
      const p  = await getProfile()
      const q  = await getRevisionQueue()
      const bd = await getBacklogDays(p.dailyTarget)
      setProfile(p); setRevQueue(q); setBacklog(bd)
      if (bd > 7) setShowBacklog(true)
    }
    load()
  }, [])

  if (!profile) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const hadith = getTodayHadith(lang)

  const greeting = (() => {
    const h = new Date().getHours()
    if (h < 6)  return T.greeting.lateNight
    if (h < 12) return T.greeting.morning
    if (h < 17) return T.greeting.afternoon
    if (h < 21) return T.greeting.evening
    return T.greeting.night
  })()

  return (
    <div className="flex-1 overflow-y-auto scroll-thin pb-24">
      <div className="bg-forest px-5 pt-12 pb-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-muted text-sm">{greeting}</p>
            <h1 className="text-white text-2xl font-bold mt-0.5">Madrasah</h1>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <button
              onClick={() => onNavigate('reciter-settings')}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 border border-white/15 text-muted text-base active:scale-90 transition-transform"
              title="Reciter settings"
            >
              🎙️
            </button>
            <LangToggle />
          </div>
        </div>

        <div className="mt-5 bg-forest-dark/50 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-gold text-xs font-semibold tracking-widest uppercase">{T.streakLabel}</p>
              <p className="text-white text-3xl font-bold mt-0.5">{profile.streak} <span className="text-xl">🔥</span></p>
            </div>
            <div className="text-right">
              <p className="text-muted text-xs">{T.dailyTarget}</p>
              <p className="text-white font-semibold text-lg">{profile.dailyTarget} {T.ayahsUnit}</p>
            </div>
          </div>
          <StreakBar streak={profile.streak} lang={lang} />
        </div>
      </div>

      <div className="px-5 pt-5 flex flex-col gap-4">
        {backlogDays > 7 && (
          <button onClick={() => setShowBacklog(true)} className="w-full bg-red-900/30 border border-red-500/30 rounded-2xl p-4 text-left">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-red-400 text-lg">⚠️</span>
              <span className="text-red-300 font-semibold text-sm">{T.backlogTitle}</span>
            </div>
            <p className="text-red-300/70 text-xs">{T.backlogSub(backlogDays)}</p>
          </button>
        )}

        <div className="bg-forest/40 border border-white/10 rounded-2xl p-4">
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">{T.todayQueue}</p>
          <button onClick={() => onNavigate('browse')}
            className="w-full flex items-center justify-between p-3 bg-forest rounded-xl mb-2 active:scale-95 transition-transform">
            <div className="flex items-center gap-3">
              <span className="text-xl">🆕</span>
              <div className="text-left">
                <p className="text-white text-sm font-medium">{T.newSabak}</p>
                <p className="text-muted text-xs">{T.newSabakSub}</p>
              </div>
            </div>
            <span className="text-muted text-lg">›</span>
          </button>
          <button onClick={() => onNavigate('murajaah')}
            className="w-full flex items-center justify-between p-3 bg-forest rounded-xl active:scale-95 transition-transform">
            <div className="flex items-center gap-3">
              <span className="text-xl">🔄</span>
              <div className="text-left">
                <p className="text-white text-sm font-medium">{T.murajaah}</p>
                <p className="text-muted text-xs">
                  {revQueue.length > 0 ? `${revQueue.length} ${T.murajaahDue}` : T.murajaahClear}
                </p>
              </div>
            </div>
            {revQueue.length > 0 && (
              <span className="bg-gold text-forest-dark text-xs font-bold px-2 py-0.5 rounded-full">{revQueue.length}</span>
            )}
          </button>
        </div>

        <div className="bg-forest-dark border border-gold/20 rounded-2xl p-5">
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">{T.hadithTitle}</p>
          <p className="arabic text-gold-dim text-lg text-right leading-loose mb-3 verse-glow">{hadith.arabic}</p>
          <p className="text-parch/80 text-sm leading-relaxed italic">"{hadith.text}"</p>
          <p className="text-muted text-xs mt-2">— {hadith.source}</p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: T.statsMemorised, value: profile.totalMem || 0,      unit: T.statsAyahs },
            { label: T.statsSessions,  value: profile.sessionCount || 0,  unit: T.statsTotal },
            { label: T.statsBest,      value: profile.bestStreak || profile.streak, unit: T.statsDays },
          ].map(s => (
            <div key={s.label} className="bg-forest/40 border border-white/10 rounded-xl p-3 text-center">
              <p className="text-white text-2xl font-bold">{s.value}</p>
              <p className="text-muted text-xs mt-0.5">{s.unit}</p>
              <p className="text-muted text-xs">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {showBacklog && (
        <BacklogAlert backlogDays={backlogDays} onClose={() => setShowBacklog(false)}
          onReset={() => { setShowBacklog(false); onNavigate('browse') }} />
      )}
    </div>
  )
}
