import { useState, useEffect, useMemo } from 'react'
import { SURAHS, getLengthCategory, getSurahsByJuz } from '../data/surahs'
import { getSurahProgress } from '../db/madrasahDB'
import { useLang } from '../context/LangContext'
import LangToggle from '../components/LangToggle'

function StatusBadge({ status, T }) {
  if (status === 'memorised')   return <span className="text-xs text-emerald-400 font-medium">{T.status.memorised}</span>
  if (status === 'in_progress') return <span className="text-xs text-yellow-400 font-medium">{T.status.in_progress}</span>
  return null
}

function SurahRow({ surah, status, onSelect, T, lenConfig }) {
  const lenCat = getLengthCategory(surah.ayahs)
  const cfg = lenConfig[lenCat]
  return (
    <button onClick={() => onSelect(surah)}
      className="w-full flex items-center gap-3 px-4 py-3 border-b border-white/5 active:bg-white/5 transition-colors text-left">
      <div className="w-8 h-8 rounded-full bg-forest flex items-center justify-center flex-shrink-0">
        <span className="text-gold text-xs font-semibold">{surah.number}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-white text-sm font-medium truncate">{surah.name}</p>
          <StatusBadge status={status} T={T} />
        </div>
        <p className="text-muted text-xs">{surah.ayahs} {surah.ayahs === 1 ? T.ayahsLabel : T.ayahsPlural} · Juz {surah.juz} · {surah.revelation}</p>
      </div>
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        <p className="arabic text-gold-dim text-sm">{surah.arabic}</p>
        <span className={`text-xs ${cfg.color}`}>{cfg.label}</span>
      </div>
    </button>
  )
}

const DOT_COLORS = {
  short:  { color: 'text-emerald-400', dot: 'bg-emerald-400' },
  medium: { color: 'text-yellow-400',  dot: 'bg-yellow-400'  },
  long:   { color: 'text-red-400',     dot: 'bg-red-400'     },
}

export default function SurahBrowser({ onSelect, onBack }) {
  const { t, lang } = useLang()
  const T = t.browser
  const [activeTab, setActiveTab]     = useState(0)
  const [search, setSearch]           = useState('')
  const [progress, setProgress]       = useState({})
  const [expandedJuz, setExpandedJuz] = useState(null)
  const [expandedLen, setExpandedLen] = useState('short')

  useEffect(() => {
    async function loadProgress() {
      const map = {}
      for (const s of SURAHS) {
        const ayahs = await getSurahProgress(s.number)
        if (!ayahs.length) continue
        map[s.number] = ayahs.every(a => a.status === 'memorised') ? 'memorised' : 'in_progress'
      }
      setProgress(map)
    }
    loadProgress()
  }, [])

  const byJuz    = useMemo(() => getSurahsByJuz(), [])
  const byLength = useMemo(() => ({
    short:  SURAHS.filter(s => s.ayahs <= 20),
    medium: SURAHS.filter(s => s.ayahs > 20 && s.ayahs <= 100),
    long:   SURAHS.filter(s => s.ayahs > 100),
  }), [])

  const filtered = useMemo(() => {
    if (!search) return SURAHS
    const q = search.toLowerCase()
    return SURAHS.filter(s => s.name.toLowerCase().includes(q) || s.arabic.includes(search) || String(s.number).includes(q))
  }, [search])

  // Merge translation labels with dot colors
  const lenConfig = {
    short:  { ...DOT_COLORS.short,  label: T.length.short.label,  range: T.length.short.range  },
    medium: { ...DOT_COLORS.medium, label: T.length.medium.label, range: T.length.medium.range },
    long:   { ...DOT_COLORS.long,   label: T.length.long.label,   range: T.length.long.range   },
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="bg-forest px-5 pt-12 pb-4">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="text-muted text-2xl leading-none">‹</button>
          <h1 className="text-white text-xl font-bold flex-1">{T.heading}</h1>
          <LangToggle />
        </div>
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder={T.searchPlaceholder}
          className="w-full bg-forest-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-muted outline-none focus:border-gold/40 transition-colors" />
        {!search && (
          <div className="flex mt-3 bg-forest-dark/40 rounded-xl p-1">
            {T.tabs.map((tab, i) => (
              <button key={tab} onClick={() => setActiveTab(i)}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === i ? 'bg-gold text-forest-dark' : 'text-muted'}`}>
                {tab}
              </button>
            ))}
          </div>
        )}
      </div>

      {!search && activeTab === 0 && Object.keys(progress).length === 0 && (
        <div className="mx-4 mt-3 bg-gold/10 border border-gold/30 rounded-2xl p-4 flex items-start gap-3">
          <span className="text-xl">💡</span>
          <div>
            <p className="text-gold text-sm font-semibold">{T.suggestTitle}</p>
            <p className="text-parch/60 text-xs mt-0.5">{T.suggestSub}</p>
            <button onClick={() => { setActiveTab(1); setExpandedJuz(30) }} className="mt-2 text-gold text-xs font-semibold underline">
              {T.suggestLink}
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto scroll-thin">
        {search && (
          <div className="pt-2">
            {filtered.length === 0
              ? <p className="text-muted text-sm text-center py-10">{T.noResults(search)}</p>
              : filtered.map(s => <SurahRow key={s.number} surah={s} status={progress[s.number]} onSelect={onSelect} T={T} lenConfig={lenConfig} />)
            }
          </div>
        )}

        {!search && activeTab === 0 && (
          <div className="pt-2">
            {SURAHS.map(s => <SurahRow key={s.number} surah={s} status={progress[s.number]} onSelect={onSelect} T={T} lenConfig={lenConfig} />)}
          </div>
        )}

        {!search && activeTab === 1 && (
          <div className="pt-2 px-4 flex flex-col gap-2">
            {Object.entries(byJuz).map(([juz, surahs]) => (
              <div key={juz} className="bg-forest/40 border border-white/10 rounded-2xl overflow-hidden">
                <button onClick={() => setExpandedJuz(expandedJuz === Number(juz) ? null : Number(juz))}
                  className="w-full flex items-center justify-between px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-forest rounded-lg flex items-center justify-center">
                      <span className="text-gold text-xs font-bold">{juz}</span>
                    </div>
                    <div className="text-left">
                      <p className="text-white text-sm font-medium">Juz {juz}</p>
                      <p className="text-muted text-xs">{surahs.length} {surahs.length > 1 ? T.surahsPlural : T.surahsLabel}</p>
                    </div>
                  </div>
                  <span className="text-muted text-lg">{expandedJuz === Number(juz) ? '↑' : '↓'}</span>
                </button>
                {expandedJuz === Number(juz) && (
                  <div className="border-t border-white/5">
                    {surahs.map(s => <SurahRow key={s.number} surah={s} status={progress[s.number]} onSelect={onSelect} T={T} lenConfig={lenConfig} />)}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {!search && activeTab === 2 && (
          <div className="pt-2 px-4 flex flex-col gap-2">
            {['short','medium','long'].map(len => {
              const cfg    = lenConfig[len]
              const surahs = byLength[len]
              return (
                <div key={len} className="bg-forest/40 border border-white/10 rounded-2xl overflow-hidden">
                  <button onClick={() => setExpandedLen(expandedLen === len ? null : len)}
                    className="w-full flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${cfg.dot}`} />
                      <div className="text-left">
                        <p className={`text-sm font-semibold ${cfg.color}`}>{cfg.label}</p>
                        <p className="text-muted text-xs">{cfg.range} · {surahs.length} {T.surahsPlural}</p>
                      </div>
                    </div>
                    <span className="text-muted text-lg">{expandedLen === len ? '↑' : '↓'}</span>
                  </button>
                  {expandedLen === len && (
                    <div className="border-t border-white/5">
                      {surahs.map(s => <SurahRow key={s.number} surah={s} status={progress[s.number]} onSelect={onSelect} T={T} lenConfig={lenConfig} />)}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
        <div className="h-8" />
      </div>
    </div>
  )
}
