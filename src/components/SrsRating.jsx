import { useLang } from '../context/LangContext'

const RATINGS = [
  { score: 1, emoji: '😓', en: 'Struggled',  bm: 'Susah',   en_sub: 'Revisit tomorrow',       bm_sub: 'Ulang esok',          color: 'border-red-400/50    bg-red-400/10    text-red-300'   },
  { score: 2, emoji: '😐', en: 'Okay',       bm: 'OK',      en_sub: 'Revisit in 3 days',      bm_sub: 'Ulang dalam 3 hari',  color: 'border-yellow-400/50 bg-yellow-400/10 text-yellow-300'},
  { score: 3, emoji: '😊', en: 'Good',       bm: 'Bagus',   en_sub: 'Revisit in 7 days',      bm_sub: 'Ulang dalam 7 hari',  color: 'border-green-400/50  bg-green-400/10  text-green-300' },
  { score: 4, emoji: '⭐', en: 'Excellent',  bm: 'Cemerlang',en_sub: 'Revisit in 14 days',   bm_sub: 'Ulang dalam 14 hari', color: 'border-gold/50       bg-gold/10       text-gold'       },
]

export default function SrsRating({ ayah, onRate }) {
  const { lang } = useLang()

  const LABELS = {
    en: { title: 'How well did you recall this ayah?', sub: 'This sets when you will next revise it.' },
    bm: { title: 'Seberapa baik anda mengingati ayah ini?', sub: 'Ini menentukan bila anda akan ulang kaji seterusnya.' },
  }
  const L = LABELS[lang]

  return (
    <div className="flex-1 flex flex-col px-5 py-6">
      {/* Ayah display */}
      <div className="bg-forest-dark border border-gold/20 rounded-2xl p-5 mb-6">
        <p className="arabic text-white text-xl text-right leading-loose verse-glow">{ayah.text}</p>
        <p className="text-muted text-xs text-right mt-2">Ayah {ayah.numberInSurah}</p>
      </div>

      <p className="text-white font-semibold text-base mb-1">{L.title}</p>
      <p className="text-muted text-sm mb-5">{L.sub}</p>

      <div className="flex flex-col gap-3 flex-1">
        {RATINGS.map(r => (
          <button
            key={r.score}
            onClick={() => onRate(r.score)}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl border active:scale-95 transition-all ${r.color}`}
          >
            <span className="text-2xl">{r.emoji}</span>
            <div className="text-left">
              <p className="font-semibold text-base">{lang === 'bm' ? r.bm : r.en}</p>
              <p className="text-xs opacity-70">{lang === 'bm' ? r.bm_sub : r.en_sub}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
