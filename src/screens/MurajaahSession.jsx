import { useState, useEffect } from 'react'
import { markRevised, groupBySurah, estimateRevisionTime } from '../engine/murajaahEngine'
import { getSurahCached } from '../data/quranApi'
import { useLang } from '../context/LangContext'
import AudioPlayer from '../components/AudioPlayer'
import LangToggle from '../components/LangToggle'

const SRS = [
  { score: 1, emoji: '😓', en: 'Struggled', bm: 'Susah',    en_gap: '+1 day',    bm_gap: '+1 hari',    color: 'border-red-400/50 bg-red-900/20 text-red-300' },
  { score: 2, emoji: '😐', en: 'Okay',      bm: 'OK',       en_gap: '+3 days',   bm_gap: '+3 hari',    color: 'border-yellow-400/50 bg-yellow-900/20 text-yellow-300' },
  { score: 3, emoji: '😊', en: 'Good',      bm: 'Bagus',    en_gap: '+7 days',   bm_gap: '+7 hari',    color: 'border-green-400/50 bg-green-900/20 text-green-300' },
  { score: 4, emoji: '⭐', en: 'Excellent', bm: 'Cemerlang',en_gap: '+14 days',  bm_gap: '+14 hari',   color: 'border-gold/50 bg-gold/10 text-gold' },
]

// Single card flip UI for revision
function RevisionCard({ ayah, surahName, surahNumber, onRate, lang }) {
  const [revealed, setRevealed] = useState(false)
  const [rated, setRated]       = useState(false)

  const LABELS = {
    en: { reveal: 'Tap to reveal & rate recall', recite: 'Recite this ayah from memory, then tap to rate.', ayah: 'Ayah' },
    bm: { reveal: 'Ketik untuk tunjuk & nilai hafazan', recite: 'Baca ayah ini dari ingatan, kemudian ketik untuk nilai.', ayah: 'Ayah' },
  }
  const L = LABELS[lang]

  async function handleRate(score) {
    if (rated) return
    setRated(true)
    await markRevised(surahNumber, ayah.ayahNumber, score)
    setTimeout(() => onRate(score), 300)
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Audio player */}
      <AudioPlayer surahNumber={surahNumber} ayahNumber={ayah.ayahNumber} autoPlay={false} compact={true} />

      {/* Surah label */}
      <div className="flex items-center justify-between px-1">
        <p className="text-gold text-xs font-semibold tracking-widest uppercase">{surahName}</p>
        <p className="text-muted text-xs">{L.ayah} {ayah.ayahNumber}</p>
      </div>

      {/* Ayah card */}
      <div
        onClick={() => !revealed && setRevealed(true)}
        className={`bg-forest-dark border rounded-2xl p-6 transition-all ${
          revealed ? 'border-gold/30' : 'border-white/10 cursor-pointer active:scale-98'
        }`}
      >
        {revealed ? (
          <p className="arabic text-white text-2xl text-right leading-loose verse-glow">
            {ayah.text}
          </p>
        ) : (
          <div className="flex flex-col items-center gap-3 py-4">
            <span className="text-4xl">🤲</span>
            <p className="text-muted text-sm text-center">{L.recite}</p>
            <p className="text-gold text-xs font-semibold border border-gold/30 rounded-full px-4 py-1.5">
              {L.reveal}
            </p>
          </div>
        )}
      </div>

      {/* SRS rating — only after reveal */}
      {revealed && (
        <div className="grid grid-cols-2 gap-2">
          {SRS.map(r => (
            <button
              key={r.score}
              onClick={() => handleRate(r.score)}
              disabled={rated}
              className={`flex items-center gap-2 p-3 rounded-xl border transition-all active:scale-95 disabled:opacity-50 ${r.color}`}
            >
              <span className="text-xl">{r.emoji}</span>
              <div className="text-left">
                <p className="font-semibold text-sm">{lang === 'bm' ? r.bm : r.en}</p>
                <p className="text-xs opacity-60">{lang === 'bm' ? r.bm_gap : r.en_gap}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Layer header — shows which revision layer we're in
function LayerBadge({ layer, lang }) {
  const config = {
    sabak_para: { emoji: '🔁', en: 'Sabak Para',  bm: 'Sabak Para',  color: 'border-blue-400/40 text-blue-300' },
    manzil:     { emoji: '📖', en: 'Manzil',      bm: 'Manzil',      color: 'border-purple-400/40 text-purple-300' },
    overdue:    { emoji: '⚠️', en: 'Overdue',     bm: 'Tertunggak',  color: 'border-red-400/40 text-red-300' },
  }
  const c = config[layer] || config.sabak_para
  return (
    <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${c.color}`}>
      {c.emoji} {lang === 'bm' ? c.bm : c.en}
    </span>
  )
}

export default function MurajaahSession({ queue, layerKey, onComplete, onBack, lang }) {
  const { lang: ctxLang } = useLang()
  const L_lang = lang || ctxLang

  // Flatten queue items with surah info
  const [items, setItems]   = useState([])
  const [index, setIndex]   = useState(0)
  const [doneCount, setDone] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadTexts() {
      setLoading(true)
      const result = []
      // Group by surah to minimise API calls
      const bySurah = {}
      queue.forEach(a => {
        if (!bySurah[a.surahNumber]) bySurah[a.surahNumber] = []
        bySurah[a.surahNumber].push(a)
      })

      for (const [surahNum, ayahs] of Object.entries(bySurah)) {
        try {
          const data = await getSurahCached(Number(surahNum))
          ayahs.forEach(a => {
            const ayahData = data.ayahs.find(d => d.numberInSurah === a.ayahNumber)
            if (ayahData) {
              result.push({
                ...a,
                text:      ayahData.text,
                surahName: data.englishName || `Surah ${surahNum}`,
              })
            }
          })
        } catch (e) {
          // Skip failed surahs gracefully
          ayahs.forEach(a => result.push({ ...a, text: '', surahName: `Surah ${surahNum}` }))
        }
      }
      // Re-sort by original queue order
      setItems(result)
      setLoading(false)
    }
    if (queue?.length) loadTexts()
    else setLoading(false)
  }, [queue])

  function handleRate() {
    const next = index + 1
    setDone(prev => prev + 1)
    if (next >= items.length) {
      onComplete(doneCount + 1)
    } else {
      setIndex(next)
    }
  }

  const LABELS = {
    en: {
      loading:  'Loading ayahs…',
      empty:    'No ayahs in this queue',
      progress: (i, n) => `${i + 1} of ${n}`,
      quit:     'Exit',
    },
    bm: {
      loading:  'Memuatkan ayah…',
      empty:    'Tiada ayah dalam senarai ini',
      progress: (i, n) => `${i + 1} daripada ${n}`,
      quit:     'Keluar',
    },
  }
  const L = LABELS[L_lang]

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-muted text-sm">{L.loading}</p>
      </div>
    </div>
  )

  if (!items.length) return (
    <div className="flex-1 flex items-center justify-center px-6 text-center">
      <div>
        <p className="text-5xl mb-4">✅</p>
        <p className="text-white font-semibold mb-2">{L.empty}</p>
        <button onClick={onBack} className="text-gold text-sm underline">{L.quit}</button>
      </div>
    </div>
  )

  const current = items[index]

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-forest-dark">
      {/* Header */}
      <div className="bg-forest px-5 pt-12 pb-4">
        <div className="flex items-center justify-between mb-3">
          <button onClick={onBack} className="text-muted text-sm">{L.quit}</button>
          <LayerBadge layer={layerKey} lang={L_lang} />
          <p className="text-muted text-sm">{L.progress(index, items.length)}</p>
        </div>
        {/* Progress bar */}
        <div className="flex gap-1">
          {items.map((_, i) => (
            <div key={i} className={`flex-1 h-1 rounded-full transition-all ${
              i < index ? 'bg-gold' : i === index ? 'bg-gold/50' : 'bg-white/10'
            }`} />
          ))}
        </div>
      </div>

      {/* Card */}
      <div className="flex-1 overflow-y-auto scroll-thin px-5 pt-5 pb-6">
        {current && (
          <RevisionCard
            key={`${current.surahNumber}-${current.ayahNumber}`}
            ayah={current}
            surahName={current.surahName}
            surahNumber={current.surahNumber}
            onRate={handleRate}
            lang={L_lang}
          />
        )}
      </div>
    </div>
  )
}
