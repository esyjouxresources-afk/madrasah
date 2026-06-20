import { useState, useEffect } from 'react'
import { getLengthCategory, estimateTime } from '../data/surahs'
import { getSurahCached } from '../data/quranApi'
import { decideTechnique, TECHNIQUE_META, TECHNIQUES } from '../engine/techniqueEngine'
import { getProfile, getTechniqueStats, getSurahProgress } from '../db/madrasahDB'
import { useLang } from '../context/LangContext'
import LangToggle from '../components/LangToggle'

export default function SurahDetail({ surah, onStart, onBack }) {
  const { t, lang } = useLang()
  const T  = t.detail
  const TT = t.techniques
  const lenCat = getLengthCategory(surah.ayahs)

  const [loading, setLoading]       = useState(true)
  const [ayahs, setAyahs]           = useState([])
  const [techSummary, setTechSummary] = useState([])
  const [memorisedCount, setMemorisedCount] = useState(0)
  const [resumeIndex, setResumeIndex] = useState(0)

  useEffect(() => {
    async function load() {
      try {
        const [data, p, progress] = await Promise.all([
          getSurahCached(surah.number),
          getProfile(),
          getSurahProgress(surah.number),
        ])
        setAyahs(data.ayahs)

        const memorisedSet = new Set(
          progress.filter(a => a.status === 'memorised').map(a => a.ayahNumber)
        )
        let firstUnmemorised = 0
        for (let i = 0; i < data.ayahs.length; i++) {
          if (memorisedSet.has(data.ayahs[i].numberInSurah)) {
            firstUnmemorised = i + 1
          } else {
            break
          }
        }
        setMemorisedCount(memorisedSet.size)
        setResumeIndex(Math.min(firstUnmemorised, data.ayahs.length - 1))

        const stats = {}
        for (const tk of [TECHNIQUES.LINK_2020, TECHNIQUES.DISTRIB_6446, TECHNIQUES.CHUNK_3X3]) {
          stats[tk] = await getTechniqueStats(tk)
        }
        const techMap = {}
        data.ayahs.slice(0, 5).forEach(a => {
          techMap[a.numberInSurah] = decideTechnique(a.text, stats, p.sessionCount || 0)
        })
        const vals = Object.values(techMap)
        const counts = {}
        vals.forEach(v => { counts[v] = (counts[v] || 0) + 1 })
        const summary = Object.entries(counts).sort((a,b) => b[1]-a[1]).map(([tk]) => ({
          ...TECHNIQUE_META[tk],
          ...TT[tk],
        }))
        setTechSummary(summary)
      } catch(e) { console.error(e) }
      finally { setLoading(false) }
    }
    load()
  }, [surah, lang])

  const lengthLabel = t.length[lenCat]

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="bg-forest px-5 pt-12 pb-6">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="text-muted text-2xl leading-none">‹</button>
          <div className="flex-1" />
          <LangToggle />
        </div>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-gold text-xs font-semibold tracking-widest uppercase">Surah {surah.number}</p>
            <h1 className="text-white text-2xl font-bold mt-1">{surah.name}</h1>
            <p className="text-muted text-sm mt-0.5">{surah.ayahs} {lang === 'bm' ? 'ayat' : 'ayahs'} · Juz {surah.juz} · {surah.revelation}</p>
          </div>
          <p className="arabic text-gold-dim text-3xl verse-glow">{surah.arabic}</p>
        </div>
        <div className="flex gap-3 mt-4">
          {[
            { icon: '⏱️', label: estimateTime(surah.ayahs), sub: T.estimateSub },
            { icon: lenCat === 'short' ? '🟢' : lenCat === 'medium' ? '🟡' : '🔴', label: lengthLabel, sub: T.lengthSub },
            { icon: '📖', label: `Juz ${surah.juz}`, sub: T.juzSub },
          ].map(s => (
            <div key={s.sub} className="flex-1 bg-forest-dark/40 rounded-xl p-3 text-center">
              <p className="text-base">{s.icon}</p>
              <p className="text-white text-xs font-semibold mt-0.5">{s.label}</p>
              <p className="text-muted text-xs">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scroll-thin px-5 pt-4 pb-24">
        {!loading && techSummary.length > 0 && (
          <div className="mb-4">
            <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-2">{T.techniquesTitle}</p>
            <div className="flex flex-col gap-2">
              {techSummary.map(tk => (
                <div key={tk.id} className="bg-forest/40 border border-white/10 rounded-xl p-3 flex items-center gap-3">
                  <span className="text-xl">{tk.emoji}</span>
                  <div>
                    <p className="text-white text-sm font-medium">{tk.name}</p>
                    <p className="text-muted text-xs">{tk.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-muted text-xs mt-2 text-center">{T.techniquesSub}</p>
          </div>
        )}

        {!loading && memorisedCount > 0 && (
          <div className="bg-gold/10 border border-gold/30 rounded-2xl p-4 mb-4 flex items-center gap-3">
            <span className="text-2xl">📍</span>
            <div>
              <p className="text-gold text-sm font-semibold">
                {lang === 'bm'
                  ? `${memorisedCount} daripada ${surah.ayahs} ayat dihafaz`
                  : `${memorisedCount} of ${surah.ayahs} ayahs memorised`}
              </p>
              <p className="text-parch/60 text-xs mt-0.5">
                {lang === 'bm'
                  ? `Akan sambung dari Ayat ${resumeIndex + 1}`
                  : `Will resume from Ayah ${resumeIndex + 1}`}
              </p>
            </div>
          </div>
        )}

        {!loading && ayahs.length > 0 && (
          <div className="mb-4">
            <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-2">{T.previewTitle}</p>
            <div className="bg-forest-dark border border-gold/20 rounded-2xl p-5">
              <p className="arabic text-white text-xl text-right leading-loose verse-glow">{ayahs[resumeIndex]?.text}</p>
              <p className="text-muted text-xs mt-2 text-right">
                {lang === 'bm' ? `Ayat ${resumeIndex + 1} daripada ${surah.ayahs}` : `Ayah ${resumeIndex + 1} of ${surah.ayahs}`}
              </p>
            </div>
          </div>
        )}

        {loading && (
          <div className="flex items-center justify-center py-10">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {surah.number !== 1 && surah.number !== 9 && (
          <div className="bg-forest/40 border border-white/10 rounded-xl p-3 mb-4 text-center">
            <p className="arabic text-gold-dim text-base verse-glow">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
            <p className="text-muted text-xs mt-1">{T.bismillahNote}</p>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 px-5 pb-8 pt-4 bg-gradient-to-t from-forest-dark to-transparent">
        <button onClick={() => onStart(surah, ayahs, resumeIndex)} disabled={loading || !ayahs.length}
          className="w-full bg-gold text-forest-dark font-bold py-4 rounded-2xl text-base disabled:opacity-40 active:scale-95 transition-all">
          {memorisedCount > 0
            ? (lang === 'bm' ? `Sambung Hafazan →` : `Continue Memorisation →`)
            : T.beginBtn}
        </button>
      </div>
    </div>
  )
}
