import { useLang } from '../context/LangContext'

export default function LangToggle({ className = '' }) {
  const { lang, toggle } = useLang()

  return (
    <button
      onClick={toggle}
      className={`flex items-center gap-1 bg-white/10 border border-white/20 rounded-full px-3 py-1.5 transition-all active:scale-95 hover:bg-white/15 ${className}`}
      aria-label="Toggle language"
    >
      <span className={`text-xs font-semibold transition-colors ${lang === 'en' ? 'text-gold' : 'text-white/40'}`}>
        EN
      </span>
      <span className="text-white/30 text-xs">|</span>
      <span className={`text-xs font-semibold transition-colors ${lang === 'bm' ? 'text-gold' : 'text-white/40'}`}>
        BM
      </span>
    </button>
  )
}
