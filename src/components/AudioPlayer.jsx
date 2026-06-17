import useAyahAudio from '../hooks/useAyahAudio'
import { useLang } from '../context/LangContext'

export default function AudioPlayer({ surahNumber, ayahNumber, autoPlay = true, compact = false }) {
  const { lang } = useLang()
  const { loading, playing, error, played, progress, toggle, replay } = useAyahAudio(
    surahNumber, ayahNumber, { autoPlay }
  )

  const LABELS = {
    en: {
      loading:  'Loading audio…',
      listen:   'Listen again',
      play:     'Play recitation',
      playing:  'Playing…',
      error:    'Audio unavailable — continue without it',
      autoPlayed: 'Auto-played once · tap to replay',
    },
    bm: {
      loading:  'Memuatkan audio…',
      listen:   'Dengar semula',
      play:     'Main bacaan',
      playing:  'Sedang dimainkan…',
      error:    'Audio tidak tersedia — teruskan tanpa audio',
      autoPlayed: 'Dimainkan sekali · ketik untuk ulang',
    },
  }
  const L = LABELS[lang]

  if (error) {
    return (
      <div className="mx-5 mb-4 bg-red-900/20 border border-red-500/20 rounded-xl px-4 py-3 flex items-center gap-2">
        <span className="text-red-400 text-base">⚠️</span>
        <p className="text-red-300/70 text-xs">{L.error}</p>
      </div>
    )
  }

  if (compact) {
    // Compact inline button for technique screens
    return (
      <div className="mx-5 mb-4">
        <button
          onClick={played ? replay : toggle}
          disabled={loading}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all active:scale-95 ${
            playing
              ? 'border-gold/50 bg-gold/10'
              : 'border-white/15 bg-forest/40'
          }`}
        >
          {/* Play/pause icon */}
          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
            playing ? 'bg-gold' : 'bg-white/10'
          }`}>
            {loading ? (
              <div className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            ) : playing ? (
              <span className="text-forest-dark text-sm font-bold">❚❚</span>
            ) : (
              <span className="text-white text-sm">▶</span>
            )}
          </div>

          {/* Labels + progress */}
          <div className="flex-1 min-w-0">
            <p className={`text-xs font-medium ${playing ? 'text-gold' : 'text-parch/70'}`}>
              {loading ? L.loading : playing ? L.playing : played ? L.listen : L.play}
            </p>
            {/* Progress bar */}
            {(playing || progress > 0) && (
              <div className="mt-1.5 h-0.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
            {!playing && played && progress === 0 && (
              <p className="text-muted text-xs">{L.autoPlayed}</p>
            )}
          </div>

          {/* Replay icon */}
          {played && !playing && (
            <span className="text-muted text-sm flex-shrink-0">↺</span>
          )}
        </button>
      </div>
    )
  }

  // Full player (used outside session if needed)
  return (
    <div className="mx-5 mb-4 bg-forest-dark border border-gold/20 rounded-2xl p-4">
      <div className="flex items-center gap-4">
        <button
          onClick={played ? replay : toggle}
          disabled={loading}
          className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all active:scale-90 ${
            playing ? 'bg-gold' : 'bg-forest border border-gold/30'
          }`}
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          ) : playing ? (
            <span className="text-forest-dark font-bold text-lg">❚❚</span>
          ) : (
            <span className={`text-lg ${playing ? 'text-forest-dark' : 'text-gold'}`}>▶</span>
          )}
        </button>

        <div className="flex-1">
          <p className={`text-sm font-medium ${playing ? 'text-gold' : 'text-white'}`}>
            {loading ? L.loading : playing ? L.playing : played ? L.listen : L.play}
          </p>
          <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gold rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
