import { useLang } from '../context/LangContext'

export default function BacklogAlert({ backlogDays, onClose, onReset }) {
  const { t } = useLang()
  const T = t.backlog
  return (
    <div className="fixed inset-0 bg-black/70 flex items-end z-50" onClick={onClose}>
      <div className="w-full bg-forest-dark border-t border-red-500/30 rounded-t-3xl p-6" onClick={e => e.stopPropagation()}>
        <div className="w-10 h-1 bg-white/20 rounded-full mx-auto mb-6" />
        <div className="text-center mb-6">
          <p className="text-4xl mb-3">⚠️</p>
          <h2 className="text-white text-xl font-bold mb-2">{T.title(backlogDays)}</h2>
          <p className="text-muted text-sm leading-relaxed">{T.body}</p>
        </div>
        <div className="bg-forest/50 border border-gold/20 rounded-2xl p-4 mb-5">
          <p className="arabic text-gold-dim text-base text-center mb-2 verse-glow">إِنَّ مَعَ الْعُسْرِ يُسْرًا</p>
          <p className="text-parch/60 text-xs text-center">{T.verseLabel}</p>
        </div>
        <p className="text-muted text-sm text-center mb-5">{T.note}</p>
        <div className="flex flex-col gap-3">
          <button onClick={onReset} className="w-full bg-gold text-forest-dark font-bold py-4 rounded-2xl text-base active:scale-95 transition-transform">{T.resetBtn}</button>
          <button onClick={onClose} className="w-full bg-transparent border border-white/20 text-white font-medium py-3 rounded-2xl text-sm active:scale-95 transition-transform">{T.keepBtn}</button>
        </div>
      </div>
    </div>
  )
}
