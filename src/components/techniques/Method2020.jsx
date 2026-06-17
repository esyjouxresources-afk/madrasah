import { useState, useEffect, useCallback } from 'react'
import { useLang } from '../../context/LangContext'
import AudioPlayer from '../AudioPlayer'

// Phases for each ayah
const PHASE = {
  READ:   'read',    // Read with mushaf open — 20x
  RECALL: 'recall',  // Eyes closed recall — 20x
  LINK:   'link',    // Recite both together — 20x (only when 2+ ayahs done)
}

const TARGET = 20

export default function Method2020({ ayahs, currentIndex, surahNumber, onAyahComplete, onSessionComplete }) {
  const { t, lang } = useLang()
  const [phase, setPhase]   = useState(PHASE.READ)
  const [count, setCount]   = useState(0)
  const [showText, setShowText] = useState(true)
  const [startTime] = useState(Date.now())
  const [linking, setLinking] = useState(false) // linking phase between ayahs

  const ayah     = ayahs[currentIndex]
  const prevAyah = currentIndex > 0 ? ayahs[currentIndex - 1] : null
  const isLast   = currentIndex === ayahs.length - 1

  // Reset when ayah changes
  useEffect(() => {
    setPhase(PHASE.READ)
    setCount(0)
    setShowText(true)
    setLinking(false)
  }, [currentIndex])

  // Auto-hide text when entering recall phase
  useEffect(() => {
    if (phase === PHASE.RECALL) setShowText(false)
    if (phase === PHASE.READ)   setShowText(true)
    if (phase === PHASE.LINK)   setShowText(false)
  }, [phase])

  function tap() {
    const next = count + 1
    setCount(next)

    if (next < TARGET) return

    // Phase transition
    if (phase === PHASE.READ) {
      setPhase(PHASE.RECALL)
      setCount(0)
    } else if (phase === PHASE.RECALL) {
      // Recall done — go to link phase if there's a previous ayah
      if (currentIndex > 0) {
        setPhase(PHASE.LINK)
        setCount(0)
        setLinking(true)
        setShowText(false)
      } else {
        // First ayah, no link yet — ayah complete
        finishAyah()
      }
    } else if (phase === PHASE.LINK) {
      finishAyah()
    }
  }

  function finishAyah() {
    const duration = Math.round((Date.now() - startTime) / 60000)
    onAyahComplete(ayah, duration)
  }

  const progress = (count / TARGET) * 100

  const LABELS = {
    en: {
      [PHASE.READ]:   { title: 'Read with Mushaf', sub: 'Look at the text and read carefully', tap: 'TAP EACH RECITATION' },
      [PHASE.RECALL]: { title: 'Recall from Memory', sub: 'Close your eyes — recite from memory', tap: 'TAP EACH RECITATION' },
      [PHASE.LINK]:   { title: 'Link Both Ayahs', sub: 'Recite the previous + this ayah together', tap: 'TAP EACH FULL RECITATION' },
    },
    bm: {
      [PHASE.READ]:   { title: 'Baca dengan Mushaf', sub: 'Lihat teks dan baca dengan teliti', tap: 'KETIK SETIAP BACAAN' },
      [PHASE.RECALL]: { title: 'Hafaz dari Ingatan', sub: 'Pejamkan mata — baca dari ingatan', tap: 'KETIK SETIAP BACAAN' },
      [PHASE.LINK]:   { title: 'Gabungkan Kedua-dua Ayah', sub: 'Baca ayah sebelum + ayah ini bersama', tap: 'KETIK SETIAP BACAAN PENUH' },
    },
  }

  const L = LABELS[lang][phase]

  return (
    <div className="flex-1 flex flex-col">
      {/* Audio player — auto-plays once, then manual */}
      <AudioPlayer surahNumber={surahNumber} ayahNumber={ayah?.numberInSurah} autoPlay={true} compact={true} />

      {/* Phase indicator */}

      <div className="flex gap-2 px-5 mb-4">
        {[PHASE.READ, PHASE.RECALL, PHASE.LINK].map((p, i) => (
          <div key={p} className={`h-1 rounded-full flex-1 transition-all ${
            phase === p ? 'bg-gold' :
            (phase === PHASE.RECALL && p === PHASE.READ) || (phase === PHASE.LINK) ? 'bg-forest-light' :
            'bg-white/10'
          }`} />
        ))}
      </div>

      {/* Phase label */}
      <div className="px-5 mb-5">
        <p className="text-gold text-xs font-semibold tracking-widest uppercase">{L.title}</p>
        <p className="text-muted text-sm mt-0.5">{L.sub}</p>
      </div>

      {/* Ayah display */}
      <div className="px-5 mb-4">
        {phase === PHASE.LINK && prevAyah && (
          <div className={`bg-forest/30 border border-white/10 rounded-2xl p-4 mb-3 transition-all ${showText ? '' : 'blur-sm'}`}>
            <p className="arabic text-parch/60 text-lg text-right leading-loose">
              {prevAyah.text}
            </p>
            <p className="text-muted text-xs text-right mt-1">
              {lang === 'bm' ? 'Ayah' : 'Ayah'} {currentIndex}
            </p>
          </div>
        )}

        <div className={`bg-forest-dark border border-gold/30 rounded-2xl p-5 transition-all duration-300 ${!showText ? 'blur-sm select-none' : ''}`}>
          <p className="arabic text-white text-xl text-right leading-loose verse-glow">
            {ayah.text}
          </p>
          <p className="text-muted text-xs text-right mt-2">
            {lang === 'bm' ? 'Ayah' : 'Ayah'} {ayah.numberInSurah}
          </p>
        </div>

        {!showText && (
          <button onClick={() => setShowText(true)} className="mt-2 w-full text-center text-muted text-xs underline">
            {lang === 'bm' ? 'Tunjuk teks' : 'Show text'}
          </button>
        )}
      </div>

      {/* Counter display */}
      <div className="px-5 mb-4 flex items-center gap-4">
        <div className="flex-1 bg-forest/40 rounded-2xl h-2 overflow-hidden">
          <div className="h-full bg-gold rounded-full transition-all duration-200" style={{ width: `${progress}%` }} />
        </div>
        <div className="text-right min-w-[56px]">
          <span className="text-gold text-2xl font-bold">{count}</span>
          <span className="text-muted text-sm"> / {TARGET}</span>
        </div>
      </div>

      {/* Big tap button */}
      <div className="px-5 flex-1 flex flex-col justify-center">
        <button
          onClick={tap}
          className="w-full bg-forest border-2 border-gold/40 rounded-3xl py-10 flex flex-col items-center gap-3 active:scale-95 active:bg-forest-light transition-all"
        >
          <span className="text-5xl">👆</span>
          <span className="text-gold text-xs font-semibold tracking-widest">{L.tap}</span>
        </button>
      </div>
    </div>
  )
}
