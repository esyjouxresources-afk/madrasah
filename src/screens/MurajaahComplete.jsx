import { useLang } from '../context/LangContext'
import { getTodayHadith } from '../data/i18n'

export default function MurajaahComplete({ doneCount, layerKey, onHome, onNextLayer, hasNextLayer }) {
  const { lang } = useLang()
  const hadith = getTodayHadith(lang)

  const LAYER_LABELS = {
    en: {
      sabak_para: 'Sabak Para complete',
      manzil:     'Manzil complete',
      overdue:    'Overdue revision complete',
    },
    bm: {
      sabak_para: 'Sabak Para selesai',
      manzil:     'Manzil selesai',
      overdue:    'Ulang kaji tertunggak selesai',
    },
  }

  const LABELS = {
    en: {
      title:     LAYER_LABELS.en[layerKey] || 'Revision Complete',
      sub:       (n) => `You revised ${n} ayah${n !== 1 ? 's' : ''} — barakallahu feek`,
      ayahsDone: 'Ayahs revised',
      session:   'This session',
      nextLayer: 'Continue to Next Layer',
      home:      'Back to Home',
      hadith:    'Keep going',
    },
    bm: {
      title:     LAYER_LABELS.bm[layerKey] || 'Ulang Kaji Selesai',
      sub:       (n) => `Anda mengulang kaji ${n} ayah — barakallahu feek`,
      ayahsDone: 'Ayah diulang kaji',
      session:   'Sesi ini',
      nextLayer: 'Teruskan ke Lapisan Seterusnya',
      home:      'Kembali ke Utama',
      hadith:    'Teruskan',
    },
  }
  const L = LABELS[lang]

  return (
    <div className="flex-1 flex flex-col px-5 py-8">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-gold/15 border-2 border-gold rounded-full flex items-center justify-center mb-5">
          <span className="text-4xl">🔄</span>
        </div>

        <h1 className="text-white text-2xl font-bold mb-2">{L.title}</h1>
        <p className="text-muted text-sm mb-6">{L.sub(doneCount)}</p>

        <div className="bg-forest/40 border border-white/10 rounded-2xl p-4 w-full mb-6">
          <p className="text-gold text-3xl font-bold">{doneCount}</p>
          <p className="text-muted text-xs mt-1">{L.ayahsDone}</p>
          <p className="text-muted text-xs">{L.session}</p>
        </div>

        <div className="w-full bg-forest-dark border border-gold/20 rounded-2xl p-4">
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-2">{L.hadith}</p>
          <p className="arabic text-gold-dim text-base text-right mb-2 verse-glow">{hadith.arabic}</p>
          <p className="text-parch/70 text-xs italic">"{hadith.text}"</p>
          <p className="text-muted text-xs mt-1">— {hadith.source}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 mt-6">
        {hasNextLayer && (
          <button onClick={onNextLayer}
            className="w-full bg-gold text-forest-dark font-bold py-4 rounded-2xl text-base active:scale-95 transition-transform">
            {L.nextLayer} →
          </button>
        )}
        <button onClick={onHome}
          className="w-full border border-white/20 text-white font-medium py-3 rounded-2xl text-sm active:scale-95 transition-transform">
          {L.home}
        </button>
      </div>
    </div>
  )
}
