import { useState } from 'react'
import { RECITERS, getSavedReciter, saveReciter, getAyahAudioUrl } from '../engine/audioEngine'
import { useLang } from '../context/LangContext'
import LangToggle from '../components/LangToggle'

export default function ReciterSettings({ onBack }) {
  const { lang } = useLang()
  const [selected, setSelected] = useState(getSavedReciter())
  const [previewId, setPreviewId] = useState(null)
  const [audioEl, setAudioEl]    = useState(null)

  const LABELS = {
    en: {
      title:   'Choose Reciter',
      sub:     'Your selected reciter will be used for all ayah audio in sessions.',
      preview: 'Preview',
      playing: 'Playing…',
      saved:   'Saved',
      save:    'Save Preference',
      style:   'Style',
    },
    bm: {
      title:   'Pilih Qari',
      sub:     'Qari yang dipilih akan digunakan untuk semua audio ayah dalam sesi.',
      preview: 'Pratonton',
      playing: 'Sedang dimainkan…',
      saved:   'Disimpan',
      save:    'Simpan Pilihan',
      style:   'Gaya',
    },
  }
  const L = LABELS[lang]

  function handlePreview(reciterId) {
    // Stop current preview
    if (audioEl) { audioEl.pause(); audioEl.src = '' }

    if (previewId === reciterId) {
      setPreviewId(null)
      setAudioEl(null)
      return
    }

    // Al-Fatihah Ayah 1 as preview
    const url   = getAyahAudioUrl(1, 1, reciterId)
    const audio = new Audio(url)
    audio.onended = () => { setPreviewId(null); setAudioEl(null) }
    audio.onerror = () => { setPreviewId(null); setAudioEl(null) }
    audio.play().catch(() => {})
    setPreviewId(reciterId)
    setAudioEl(audio)
  }

  function handleSelect(reciterId) {
    setSelected(reciterId)
    saveReciter(reciterId)
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-forest px-5 pt-12 pb-6">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="text-muted text-2xl leading-none">‹</button>
          <h1 className="text-white text-xl font-bold flex-1">{L.title}</h1>
          <LangToggle />
        </div>
        <p className="text-muted text-sm">{L.sub}</p>
      </div>

      {/* Reciter list */}
      <div className="flex-1 overflow-y-auto scroll-thin px-5 pt-4 flex flex-col gap-3">
        {RECITERS.map(r => {
          const isSelected = selected === r.id
          const isPreviewing = previewId === r.id
          return (
            <div
              key={r.id}
              onClick={() => handleSelect(r.id)}
              className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                isSelected
                  ? 'border-gold bg-gold/10'
                  : 'border-white/10 bg-forest/30'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    {isSelected && <span className="text-gold text-sm">✓</span>}
                    <p className={`font-semibold text-sm ${isSelected ? 'text-gold' : 'text-white'}`}>
                      {r.name}
                    </p>
                  </div>
                  <p className="arabic text-gold-dim text-base">{r.arabic}</p>
                  <p className="text-muted text-xs mt-1">{L.style}: {r.style}</p>
                </div>

                {/* Preview button */}
                <button
                  onClick={e => { e.stopPropagation(); handlePreview(r.id) }}
                  className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-all active:scale-95 ${
                    isPreviewing
                      ? 'border-gold bg-gold text-forest-dark'
                      : 'border-white/20 text-muted'
                  }`}
                >
                  {isPreviewing ? (
                    <><span>❚❚</span> {L.playing}</>
                  ) : (
                    <><span>▶</span> {L.preview}</>
                  )}
                </button>
              </div>
            </div>
          )
        })}

        <div className="h-6" />
      </div>

      {/* Save confirmation */}
      <div className="px-5 pb-8 pt-4 bg-gradient-to-t from-forest-dark to-transparent">
        <button
          onClick={onBack}
          className="w-full bg-gold text-forest-dark font-bold py-4 rounded-2xl text-base active:scale-95 transition-transform"
        >
          {L.save} ✓
        </button>
      </div>
    </div>
  )
}
