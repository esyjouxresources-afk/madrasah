import { useLang } from '../context/LangContext'
import { getContextHadith } from '../data/i18n'

export default function SessionComplete({ surah, ayahsCompleted, newStreak, onHome, onContinue }) {
  const { lang } = useLang()
  const hadith = getContextHadith('first_session', lang)

  const LABELS = {
    en: {
      title:    'Session Complete!',
      sub:      (n, s) => `You memorised ${n} ayah${n > 1 ? 's' : ''} from ${s}`,
      streak:   (n) => `🔥 ${n}-day streak`,
      queued:   'Added to your Muraja\'ah queue',
      hadith:   'Remember',
      home:     'Back to Home',
      more:     'Memorise More Ayahs',
      ayahs:    'Ayahs memorised',
      session:  'This session',
    },
    bm: {
      title:    'Sesi Selesai!',
      sub:      (n, s) => `Anda menghafaz ${n} ayah daripada ${s}`,
      streak:   (n) => `🔥 Rentetan ${n} hari`,
      queued:   'Ditambah ke senarai Muraja\'ah anda',
      hadith:   'Ingatlah',
      home:     'Kembali ke Utama',
      more:     'Hafaz Lebih Banyak Ayah',
      ayahs:    'Ayah dihafaz',
      session:  'Sesi ini',
    },
  }
  const L = LABELS[lang]

  return (
    <div className="flex-1 flex flex-col px-5 py-8">
      {/* Success animation */}
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 bg-gold/15 border-2 border-gold rounded-full flex items-center justify-center mb-6">
          <span className="text-5xl">✨</span>
        </div>

        <h1 className="text-white text-2xl font-bold mb-2">{L.title}</h1>
        <p className="text-muted text-sm mb-6">{L.sub(ayahsCompleted, surah.name)}</p>

        {/* Stats */}
        <div className="flex gap-4 mb-6">
          <div className="bg-forest/40 border border-white/10 rounded-2xl p-4 flex-1 text-center">
            <p className="text-gold text-3xl font-bold">{ayahsCompleted}</p>
            <p className="text-muted text-xs mt-1">{L.ayahs}</p>
            <p className="text-muted text-xs">{L.session}</p>
          </div>
          {newStreak > 0 && (
            <div className="bg-forest/40 border border-gold/20 rounded-2xl p-4 flex-1 text-center">
              <p className="text-gold text-3xl font-bold">{newStreak}</p>
              <p className="text-muted text-xs mt-1">🔥 {lang === 'bm' ? 'hari berturut' : 'day streak'}</p>
            </div>
          )}
        </div>

        {/* Muraja'ah queued notice */}
        <div className="w-full bg-forest/40 border border-white/10 rounded-xl p-3 flex items-center gap-3 mb-6">
          <span className="text-xl">🔄</span>
          <p className="text-parch/70 text-sm">{L.queued}</p>
        </div>

        {/* Hadith */}
        <div className="w-full bg-forest-dark border border-gold/20 rounded-2xl p-4">
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-2">{L.hadith}</p>
          <p className="arabic text-gold-dim text-base text-right mb-2 verse-glow">{hadith.arabic}</p>
          <p className="text-parch/70 text-xs italic">"{hadith.text}"</p>
          <p className="text-muted text-xs mt-1">— {hadith.source}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 mt-6">
        <button onClick={onContinue}
          className="w-full bg-gold text-forest-dark font-bold py-4 rounded-2xl text-base active:scale-95 transition-transform">
          {L.more}
        </button>
        <button onClick={onHome}
          className="w-full border border-white/20 text-white font-medium py-3 rounded-2xl text-sm active:scale-95 transition-transform">
          {L.home}
        </button>
      </div>
    </div>
  )
}
