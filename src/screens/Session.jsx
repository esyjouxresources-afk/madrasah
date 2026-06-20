import { useState, useEffect, useMemo } from 'react'
import { decideTechnique, TECHNIQUE_META, TECHNIQUES } from '../engine/techniqueEngine'
import { recordAyahResult, updateStreak } from '../engine/srsEngine'
import { getProfile, getTechniqueStats } from '../db/madrasahDB'
import { useLang } from '../context/LangContext'
import Method2020 from '../components/techniques/Method2020'
import Method6446 from '../components/techniques/Method6446'
import Method3x3  from '../components/techniques/Method3x3'
import SrsRating  from '../components/SrsRating'
import SessionComplete from './SessionComplete'
import LangToggle from '../components/LangToggle'

const VIEW = {
  TECHNIQUE: 'technique',
  RATING:    'rating',
  COMPLETE:  'complete',
}

export default function Session({ surah, ayahs, startIndex = 0, onHome, onContinue }) {
  const { t, lang } = useLang()
  const [view, setView]               = useState(VIEW.TECHNIQUE)
  const [currentIndex, setCurrentIndex] = useState(startIndex)
  const [techniques, setTechniques]   = useState({})   // ayahNumber -> technique id
  const [completedAyah, setCompleted] = useState(null) // ayah pending SRS rating
  const [ayahDuration, setDuration]   = useState(0)
  const [doneCount, setDoneCount]     = useState(0)
  const [newStreak, setNewStreak]     = useState(0)
  const [profile, setProfile]         = useState(null)

  // Load profile + pre-assign techniques to each ayah
  useEffect(() => {
    async function load() {
      const p = await getProfile()
      setProfile(p)
      const stats = {}
      for (const tk of Object.values(TECHNIQUES)) {
        stats[tk] = await getTechniqueStats(tk)
      }
      const map = {}
      ayahs.forEach(a => {
        map[a.numberInSurah] = decideTechnique(a.text, stats, p.sessionCount || 0)
      })
      setTechniques(map)
    }
    load()
  }, [ayahs])

  const currentAyah = ayahs[currentIndex]
  const currentTech = currentAyah ? (techniques[currentAyah.numberInSurah] || TECHNIQUES.LINK_2020) : null
  const techMeta    = currentTech ? TECHNIQUE_META[currentTech] : null

  // Called by technique component when ayah practice is done
  function handleAyahComplete(ayah, duration) {
    setCompleted(ayah)
    setDuration(duration)
    setView(VIEW.RATING)
  }

  // Called by SrsRating component
  async function handleRating(srsScore) {
    if (!completedAyah) return

    await recordAyahResult({
      surahNumber:     surah.number,
      ayahNumber:      completedAyah.numberInSurah,
      technique:       techniques[completedAyah.numberInSurah],
      srsScore,
      durationMinutes: ayahDuration,
      isNew:           true,
    })

    const streak = await updateStreak()
    setNewStreak(streak || 0)
    setDoneCount(prev => prev + 1)

    // Move to next ayah or complete
    const nextIndex = currentIndex + 1
    if (nextIndex < ayahs.length) {
      setCurrentIndex(nextIndex)
      setView(VIEW.TECHNIQUE)
      setCompleted(null)
    } else {
      setView(VIEW.COMPLETE)
    }
  }

  const LABELS = {
    en: { ayahOf: (i, n) => `Ayah ${i + 1} of ${n}`, technique: 'Technique', quit: 'Quit' },
    bm: { ayahOf: (i, n) => `Ayah ${i + 1} daripada ${n}`, technique: 'Teknik', quit: 'Keluar' },
  }
  const L = LABELS[lang]

  if (view === VIEW.COMPLETE) {
    return (
      <div className="flex-1 flex flex-col bg-forest-dark">
        <SessionComplete
          surah={surah}
          ayahsCompleted={doneCount}
          newStreak={newStreak}
          onHome={onHome}
          onContinue={onContinue}
        />
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col bg-forest-dark overflow-hidden">
      {/* Header */}
      <div className="bg-forest px-5 pt-12 pb-4">
        <div className="flex items-center justify-between mb-3">
          <button onClick={onHome} className="text-muted text-sm">{L.quit}</button>
          <div className="text-center">
            <p className="text-white font-semibold text-sm">{surah.name}</p>
            <p className="text-muted text-xs">{L.ayahOf(currentIndex, ayahs.length)}</p>
          </div>
          <LangToggle />
        </div>

        {/* Ayah progress bar */}
        <div className="flex gap-1">
          {ayahs.map((_, i) => (
            <div key={i} className={`flex-1 h-1 rounded-full transition-all ${
              i < currentIndex  ? 'bg-gold' :
              i === currentIndex ? 'bg-gold/50' :
              'bg-white/10'
            }`} />
          ))}
        </div>

        {/* Technique badge */}
        {techMeta && view === VIEW.TECHNIQUE && (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm">{techMeta.emoji}</span>
            <span className="text-muted text-xs">{L.technique}: </span>
            <span className="text-gold text-xs font-medium">{t.techniques[currentTech]?.name || techMeta.name}</span>
          </div>
        )}
      </div>

      {/* Main content area */}
      <div className="flex-1 overflow-y-auto scroll-thin pt-4">
        {view === VIEW.TECHNIQUE && currentAyah && (
          <>
            {currentTech === TECHNIQUES.LINK_2020 && (
              <Method2020
                ayahs={ayahs}
                currentIndex={currentIndex}
                surahNumber={surah.number}
                onAyahComplete={handleAyahComplete}
              />
            )}
            {currentTech === TECHNIQUES.DISTRIB_6446 && (
              <Method6446
                ayahs={ayahs}
                currentIndex={currentIndex}
                surahNumber={surah.number}
                onAyahComplete={handleAyahComplete}
              />
            )}
            {currentTech === TECHNIQUES.CHUNK_3X3 && (
              <Method3x3
                ayahs={ayahs}
                currentIndex={currentIndex}
                surahNumber={surah.number}
                onAyahComplete={handleAyahComplete}
              />
            )}
          </>
        )}

        {view === VIEW.RATING && completedAyah && (
          <SrsRating ayah={completedAyah} onRate={handleRating} />
        )}
      </div>
    </div>
  )
}
