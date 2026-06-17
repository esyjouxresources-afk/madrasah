import { useState } from 'react'
import { saveProfile, getProfile } from '../db/madrasahDB'
import { useLang } from '../context/LangContext'
import LangToggle from '../components/LangToggle'

const TARGET_VALUES = [3, 5, 7, 14]

export default function Onboarding({ onComplete }) {
  const { t, lang } = useLang()
  const T = t.onboarding
  const [step, setStep]     = useState(0)
  const [target, setTarget] = useState(null)
  const [saving, setSaving] = useState(false)

  async function handleFinish() {
    if (!target) return
    setSaving(true)
    const profile = await getProfile()
    await saveProfile({ ...profile, dailyTarget: target, onboarded: true, lastActiveDate: new Date().toDateString() })
    onComplete()
  }

  return (
    <div className="min-h-screen bg-forest-dark flex flex-col">
      {/* Lang toggle — always visible */}
      <div className="absolute top-12 right-5 z-10">
        <LangToggle />
      </div>

      {step === 0 && (
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="arabic text-6xl text-gold mb-2 verse-glow">م</div>
          <h1 className="text-white text-3xl font-bold tracking-wide mb-2">Madrasah</h1>
          <p className="text-muted text-sm mb-1">مدرسة</p>
          <p className="text-parch/70 text-base mt-6 max-w-xs leading-relaxed">{T.subtitle}</p>

          <div className="mt-10 bg-forest/50 border border-gold/20 rounded-2xl p-5 max-w-xs w-full text-left">
            <p className="arabic text-gold text-lg text-center mb-3 verse-glow">
              وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ
            </p>
            <p className="text-parch/60 text-xs text-center">{T.verseLabel}</p>
          </div>

          <button onClick={() => setStep(1)} className="mt-10 w-full max-w-xs bg-gold text-forest-dark font-semibold py-4 rounded-2xl text-base active:scale-95 transition-transform">
            {T.beginBtn}
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="flex-1 flex flex-col px-6 pt-16 pb-8">
          <div className="mb-8">
            <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-2">{T.targetTitle}</p>
            <h2 className="text-white text-2xl font-bold leading-snug">{T.targetHeading}</h2>
            <p className="text-muted text-sm mt-2">{T.targetSubtext}</p>
          </div>

          <div className="flex flex-col gap-3 flex-1">
            {TARGET_VALUES.map((val, i) => {
              const meta = T.targets[i]
              return (
                <button key={val} onClick={() => setTarget(val)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all active:scale-95 ${target === val ? 'bg-forest border-gold' : 'bg-forest/30 border-white/10'}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`font-semibold text-base ${target === val ? 'text-gold' : 'text-white'}`}>
                      {val} {lang === 'bm' ? 'ayat' : 'ayahs'}
                    </span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${target === val ? 'border-gold/50 text-gold bg-gold/10' : 'border-white/10 text-muted'}`}>
                      {meta.tag}
                    </span>
                  </div>
                  <p className="text-muted text-xs">{meta.note}</p>
                </button>
              )
            })}
          </div>

          <div className="mt-6">
            {target === 3  && <div className="bg-forest/50 border border-gold/20 rounded-xl p-3 mb-4 text-xs text-parch/60">💡 {T.tip3}</div>}
            {target === 14 && <div className="bg-forest/50 border border-gold/20 rounded-xl p-3 mb-4 text-xs text-parch/60">🕌 {T.tip14}</div>}
            <button onClick={handleFinish} disabled={!target || saving}
              className="w-full bg-gold text-forest-dark font-semibold py-4 rounded-2xl text-base disabled:opacity-40 active:scale-95 transition-all">
              {saving ? T.savingBtn : T.finishBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
