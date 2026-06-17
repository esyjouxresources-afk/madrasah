import { useState, useEffect, useMemo } from 'react'
import AudioPlayer from '../AudioPlayer'
import { useLang } from '../../context/LangContext'

const REPS_PER_CHUNK = 3

// Split Arabic text into chunks of 3-4 words
function chunkAyah(text) {
  if (!text) return []
  const words  = text.trim().split(/\s+/)
  const chunks = []
  const size   = words.length <= 6 ? 2 : words.length <= 12 ? 3 : 4
  for (let i = 0; i < words.length; i += size) {
    chunks.push(words.slice(i, i + size).join(' '))
  }
  return chunks
}

export default function Method3x3({ ayahs, currentIndex, surahNumber, onAyahComplete }) {
  const { lang } = useLang()
  const ayah   = ayahs[currentIndex]
  const chunks = useMemo(() => chunkAyah(ayah?.text), [ayah])

  const [chunkIndex, setChunkIndex] = useState(0)  // which chunk we're adding
  const [repCount, setRepCount]     = useState(0)  // reps for current cumulative recitation
  const [startTime] = useState(Date.now())

  useEffect(() => {
    setChunkIndex(0)
    setRepCount(0)
  }, [currentIndex])

  // Cumulative text = all chunks up to and including chunkIndex
  const cumulativeText = chunks.slice(0, chunkIndex + 1).join(' ')
  const isLastChunk    = chunkIndex === chunks.length - 1
  const progress       = ((chunkIndex * REPS_PER_CHUNK + repCount) / (chunks.length * REPS_PER_CHUNK)) * 100

  function tap() {
    const next = repCount + 1
    setRepCount(next)

    if (next < REPS_PER_CHUNK) return

    if (!isLastChunk) {
      // Move to next chunk
      setChunkIndex(prev => prev + 1)
      setRepCount(0)
    } else {
      // All chunks done — ayah complete
      const duration = Math.round((Date.now() - startTime) / 60000)
      onAyahComplete(ayah, duration)
    }
  }

  const LABELS = {
    en: {
      title:     'Micro-Chunking 3×3',
      sub:       (ci, total) => `Chunk ${ci + 1} of ${total} — recite the highlighted portion`,
      cumLabel:  'Cumulative recitation:',
      allChunks: 'Full ayah — recite all chunks together',
      tap:       'TAP EACH RECITATION',
      repsLeft:  (n) => `${n} more time${n > 1 ? 's' : ''}`,
      chunk:     'Chunk',
      of:        'of',
    },
    bm: {
      title:     'Potongan Mikro 3×3',
      sub:       (ci, total) => `Potongan ${ci + 1} daripada ${total} — baca bahagian yang ditanda`,
      cumLabel:  'Bacaan terkumpul:',
      allChunks: 'Ayah penuh — baca semua potongan bersama',
      tap:       'KETIK SETIAP BACAAN',
      repsLeft:  (n) => `${n} kali lagi`,
      chunk:     'Potongan',
      of:        'daripada',
    },
  }
  const L = LABELS[lang]

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="px-5 mb-4">
        <p className="text-gold text-xs font-semibold tracking-widest uppercase">{L.title}</p>
        <p className="text-muted text-sm mt-0.5">{L.sub(chunkIndex, chunks.length)}</p>
      </div>
      {/* Audio player */}
      <AudioPlayer surahNumber={surahNumber} ayahNumber={ayah?.numberInSurah} autoPlay={true} compact={true} />


      {/* Overall progress */}
      <div className="px-5 mb-4 flex items-center gap-3">
        <div className="flex-1 bg-forest/40 rounded-full h-1.5 overflow-hidden">
          <div className="h-full bg-gold rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
        <span className="text-muted text-xs">{chunkIndex + 1}/{chunks.length}</span>
      </div>

      {/* Chunk pills */}
      <div className="px-5 mb-4 flex flex-wrap gap-2">
        {chunks.map((chunk, i) => (
          <div key={i} className={`px-3 py-1.5 rounded-full border text-xs font-medium transition-all arabic ${
            i === chunkIndex ? 'border-gold bg-gold/15 text-gold' :
            i < chunkIndex   ? 'border-forest-light/40 bg-forest-light/10 text-forest-light' :
            'border-white/10 text-muted'
          }`}>
            {chunk}
          </div>
        ))}
      </div>

      {/* Cumulative ayah display */}
      <div className="px-5 mb-4">
        <p className="text-muted text-xs mb-2">{isLastChunk ? L.allChunks : L.cumLabel}</p>
        <div className="bg-forest-dark border border-gold/30 rounded-2xl p-5">
          {/* Show previous chunks dimmed, current chunk highlighted */}
          <p className="arabic text-right leading-loose text-xl">
            {chunks.map((chunk, i) => (
              <span key={i} className={`transition-colors ${
                i === chunkIndex ? 'text-gold verse-glow' :
                i < chunkIndex   ? 'text-white/50' :
                'text-white/20'
              }`}>
                {chunk}{i < chunks.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* Rep counter for current chunk */}
      <div className="px-5 mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-muted text-xs">{L.chunk} {chunkIndex + 1} {L.of} {chunks.length}</span>
          <span className="text-gold font-bold">{repCount} / {REPS_PER_CHUNK}</span>
        </div>
        <div className="flex gap-2">
          {Array.from({ length: REPS_PER_CHUNK }).map((_, i) => (
            <div key={i} className={`flex-1 h-2 rounded-full transition-all ${i < repCount ? 'bg-gold' : 'bg-white/10'}`} />
          ))}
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
          {repCount > 0 && repCount < REPS_PER_CHUNK && (
            <span className="text-muted text-xs">{L.repsLeft(REPS_PER_CHUNK - repCount)}</span>
          )}
        </button>
      </div>
    </div>
  )
}
