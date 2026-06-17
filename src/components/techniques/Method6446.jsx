import { useState, useEffect } from 'react'
import AudioPlayer from '../AudioPlayer'
import { useLang } from '../../context/LangContext'

// Prayer slots for 6446 — Fajr gets 6, Asr gets 4, Maghrib gets 4, sleep revises Fajr 6
const SLOTS = [
  { id: 'fajr',    emoji: '🌅', count: 6, key: 'fajr'    },
  { id: 'asr',     emoji: '☀️', count: 4, key: 'asr'     },
  { id: 'maghrib', emoji: '🌇', count: 4, key: 'maghrib' },
  { id: 'sleep',   emoji: '🌙', count: 6, key: 'sleep', isRevision: true },
]

const TARGET_PER_AYAH = 6 // recitations per ayah within each slot

export default function Method6446({ ayahs, currentIndex, surahNumber, onAyahComplete, onSessionComplete }) {
  const { lang } = useLang()
  const [slotIndex, setSlotIndex]   = useState(0)
  const [repCount, setRepCount]     = useState(0)
  const [showText, setShowText]     = useState(true)
  const [startTime] = useState(Date.now())

  const ayah    = ayahs[currentIndex]
  const slot    = SLOTS[slotIndex]

  useEffect(() => {
    setRepCount(0)
    setShowText(true)
  }, [currentIndex, slotIndex])

  function tap() {
    const next = repCount + 1
    setRepCount(next)
    if (next >= TARGET_PER_AYAH) {
      const duration = Math.round((Date.now() - startTime) / 60000)
      onAyahComplete(ayah, duration)
    }
  }

  const progress = (repCount / TARGET_PER_AYAH) * 100

  const LABELS = {
    en: {
      slotLabel:    (s) => s.isRevision ? 'Night Revision' : `${s.id.charAt(0).toUpperCase() + s.id.slice(1)} Session`,
      slotSub:      (s) => s.isRevision ? 'Revise the 6 Fajr ayahs before sleep' : `Memorise ${s.count} ayahs at this prayer time`,
      tap:          'TAP EACH RECITATION',
      repsLeft:     (n) => `${n} more to go`,
      showText:     'Show text',
      slotProgress: 'Prayer Slot',
    },
    bm: {
      slotLabel:    (s) => s.isRevision ? 'Ulang Kaji Malam' : `Sesi ${s.id.charAt(0).toUpperCase() + s.id.slice(1)}`,
      slotSub:      (s) => s.isRevision ? 'Ulang kaji 6 ayah Subuh sebelum tidur' : `Hafaz ${s.count} ayah pada waktu solat ini`,
      tap:          'KETIK SETIAP BACAAN',
      repsLeft:     (n) => `${n} lagi`,
      showText:     'Tunjuk teks',
      slotProgress: 'Slot Solat',
    },
  }
  const L = LABELS[lang]

  return (
    <div className="flex-1 flex flex-col">
      {/* Slot progress pills */}
      <div className="px-5 mb-4">
        <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-2">{L.slotProgress}</p>
        <div className="flex gap-2">
          {SLOTS.map((s, i) => (
            <div key={s.id} className={`flex-1 flex flex-col items-center gap-1 p-2 rounded-xl border transition-all ${
              i === slotIndex ? 'border-gold bg-gold/10' :
              i < slotIndex  ? 'border-forest-light/50 bg-forest-light/10' :
              'border-white/10 bg-transparent'
            }`}>
              <span className="text-base">{s.emoji}</span>
              <span className={`text-xs font-medium ${i === slotIndex ? 'text-gold' : i < slotIndex ? 'text-forest-light' : 'text-muted'}`}>
                {s.count}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Current slot label */}
      <div className="px-5 mb-5">
        <p className="text-white font-semibold text-base">{slot.emoji} {L.slotLabel(slot)}</p>
        <p className="text-muted text-sm mt-0.5">{L.slotSub(slot)}</p>
      </div>
      {/* Audio player */}
      <AudioPlayer surahNumber={surahNumber} ayahNumber={ayah?.numberInSurah} autoPlay={true} compact={true} />


      {/* Ayah display */}
      <div className="px-5 mb-4">
        <div className={`bg-forest-dark border border-gold/30 rounded-2xl p-5 transition-all duration-300 ${!showText ? 'blur-sm select-none' : ''}`}>
          <p className="arabic text-white text-xl text-right leading-loose verse-glow">
            {ayah.text}
          </p>
          <p className="text-muted text-xs text-right mt-2">Ayah {ayah.numberInSurah}</p>
        </div>
        {!showText && (
          <button onClick={() => setShowText(true)} className="mt-2 w-full text-center text-muted text-xs underline">
            {L.showText}
          </button>
        )}
      </div>

      {/* Rep counter */}
      <div className="px-5 mb-4 flex items-center gap-4">
        <div className="flex-1 bg-forest/40 rounded-2xl h-2 overflow-hidden">
          <div className="h-full bg-gold rounded-full transition-all duration-200" style={{ width: `${progress}%` }} />
        </div>
        <div className="text-right min-w-[56px]">
          <span className="text-gold text-2xl font-bold">{repCount}</span>
          <span className="text-muted text-sm"> / {TARGET_PER_AYAH}</span>
        </div>
      </div>

      {/* Tap button */}
      <div className="px-5 flex-1 flex flex-col justify-center">
        <button
          onClick={tap}
          className="w-full bg-forest border-2 border-gold/40 rounded-3xl py-10 flex flex-col items-center gap-3 active:scale-95 active:bg-forest-light transition-all"
        >
          <span className="text-5xl">👆</span>
          <span className="text-gold text-xs font-semibold tracking-widest">{L.tap}</span>
          {repCount > 0 && repCount < TARGET_PER_AYAH && (
            <span className="text-muted text-xs">{L.repsLeft(TARGET_PER_AYAH - repCount)}</span>
          )}
        </button>
      </div>
    </div>
  )
}
