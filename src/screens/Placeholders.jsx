import { useLang } from '../context/LangContext'
import LangToggle from '../components/LangToggle'

// Analytics screen placeholder — Sprint 4
export function AnalyticsScreen({ onBack }) {
  const { t } = useLang()
  const T = t.placeholder
  return (
    <div className="flex-1 flex flex-col">
      <div className="bg-forest px-5 pt-12 pb-6">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="text-muted text-2xl leading-none">‹</button>
          <div className="flex-1" />
          <LangToggle />
        </div>
        <p className="text-gold text-xs font-semibold tracking-widest uppercase">Insights</p>
        <h1 className="text-white text-2xl font-bold mt-1">{T.analyticsTitle}</h1>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <p className="text-5xl mb-4">📊</p>
        <h2 className="text-white text-lg font-semibold mb-2">{T.analyticsH2}</h2>
        <p className="text-muted text-sm leading-relaxed">{T.analyticsBody}</p>
      </div>
    </div>
  )
}
