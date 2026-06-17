import { useState, useEffect } from 'react'
import {
  buildTodayQueue, getTodayManzil, getBacklogStatus,
  resetBacklog, estimateRevisionTime, LAYERS
} from '../engine/murajaahEngine'
import { useLang } from '../context/LangContext'
import LangToggle from '../components/LangToggle'
import MurajaahSession from './MurajaahSession'
import MurajaahComplete from './MurajaahComplete'
import BacklogAlert from '../components/BacklogAlert'

const LAYER_ORDER = [LAYERS.OVERDUE, LAYERS.SABAK_PARA, LAYERS.MANZIL]

export function MurajaahScreen({ onBack }) {
  const { lang } = useLang()
  const [queue, setQueue]         = useState(null)
  const [backlog, setBacklog]     = useState(null)
  const [loading, setLoading]     = useState(true)
  const [showBacklog, setShowBacklog] = useState(false)

  // Session state
  const [activeLayer, setActiveLayer] = useState(null)  // which layer is running
  const [layerQueue, setLayerQueue]   = useState([])
  const [sessionView, setSessionView] = useState('hub') // hub | session | complete
  const [doneCount, setDoneCount]     = useState(0)

  useEffect(() => { loadData() }, [])

  async function loadData() {
    setLoading(true)
    const [q, b] = await Promise.all([buildTodayQueue(), getBacklogStatus()])
    setQueue(q)
    setBacklog(b)
    if (b.isCritical) setShowBacklog(true)
    setLoading(false)
  }

  function startLayer(layerKey) {
    const layerMap = {
      [LAYERS.SABAK_PARA]: queue?.sabakPara || [],
      [LAYERS.MANZIL]:     queue?.manzil    || [],
      [LAYERS.OVERDUE]:    queue?.overdue   || [],
    }
    const items = layerMap[layerKey]
    if (!items.length) return
    setActiveLayer(layerKey)
    setLayerQueue(items)
    setSessionView('session')
  }

  function handleSessionComplete(count) {
    setDoneCount(count)
    setSessionView('complete')
  }

  function handleNextLayer() {
    // Find next non-empty layer
    const current = LAYER_ORDER.indexOf(activeLayer)
    for (let i = current + 1; i < LAYER_ORDER.length; i++) {
      const nextKey = LAYER_ORDER[i]
      const layerMap = {
        [LAYERS.SABAK_PARA]: queue?.sabakPara || [],
        [LAYERS.MANZIL]:     queue?.manzil    || [],
        [LAYERS.OVERDUE]:    queue?.overdue   || [],
      }
      if (layerMap[nextKey]?.length) {
        startLayer(nextKey)
        return
      }
    }
    // No more layers — back to hub
    loadData()
    setSessionView('hub')
  }

  function handleBackToHub() {
    loadData()
    setSessionView('hub')
    setActiveLayer(null)
  }

  async function handleReset() {
    await resetBacklog()
    setShowBacklog(false)
    await loadData()
    onBack()
  }

  // Check if there's a next layer after current
  const hasNextLayer = activeLayer ? (() => {
    const current = LAYER_ORDER.indexOf(activeLayer)
    const layerMap = {
      [LAYERS.SABAK_PARA]: queue?.sabakPara || [],
      [LAYERS.MANZIL]:     queue?.manzil    || [],
      [LAYERS.OVERDUE]:    queue?.overdue   || [],
    }
    for (let i = current + 1; i < LAYER_ORDER.length; i++) {
      if (layerMap[LAYER_ORDER[i]]?.length) return true
    }
    return false
  })() : false

  // ── SESSION VIEW ──
  if (sessionView === 'session') {
    return (
      <MurajaahSession
        queue={layerQueue}
        layerKey={activeLayer}
        onComplete={handleSessionComplete}
        onBack={handleBackToHub}
        lang={lang}
      />
    )
  }

  if (sessionView === 'complete') {
    return (
      <div className="flex-1 flex flex-col bg-forest-dark">
        <MurajaahComplete
          doneCount={doneCount}
          layerKey={activeLayer}
          onHome={handleBackToHub}
          onNextLayer={handleNextLayer}
          hasNextLayer={hasNextLayer}
        />
      </div>
    )
  }

  // ── HUB VIEW ──
  const LABELS = {
    en: {
      title:        "Muraja'ah",
      subtitle:     'Daily Revision',
      loading:      'Building your queue…',
      empty:        'Nothing due today — well done! 🎉',
      emptySub:     'Your revision queue is clear. Come back tomorrow.',
      sabakPara:    'Sabak Para',
      sabakParaSub: 'Recent memory — last 40 ayahs',
      manzil:       'Manzil',
      manzilSub:    (m) => `${m.label} · Juz ${m.juzRange}`,
      overdue:      'Overdue',
      overdueSub:   'Missed revisions',
      startBtn:     'Start',
      doneLabel:    'All done',
      ayahs:        'ayahs',
      est:          'Est.',
      todayManzil:  "Today's Manzil",
      backlogWarn:  (d) => `${d} days of backlog`,
      backlogBtn:   'Manage',
      noAyahs:      'No ayahs due',
    },
    bm: {
      title:        "Muraja'ah",
      subtitle:     'Ulang Kaji Harian',
      loading:      'Menyediakan senarai anda…',
      empty:        'Tiada yang perlu diulang hari ini — tahniah! 🎉',
      emptySub:     'Senarai ulang kaji anda bersih. Kembali esok.',
      sabakPara:    'Sabak Para',
      sabakParaSub: 'Ingatan terkini — 40 ayah terakhir',
      manzil:       'Manzil',
      manzilSub:    (m) => `${m.label} · Juz ${m.juzRange}`,
      overdue:      'Tertunggak',
      overdueSub:   'Ulang kaji yang terlepas',
      startBtn:     'Mula',
      doneLabel:    'Selesai',
      ayahs:        'ayat',
      est:          'Anggaran',
      todayManzil:  'Manzil Hari Ini',
      backlogWarn:  (d) => `${d} hari tunggakan`,
      backlogBtn:   'Urus',
      noAyahs:      'Tiada ayah perlu diulang',
    },
  }
  const L = LABELS[lang]
  const todayManzil = getTodayManzil()

  const layers = [
    {
      key:     LAYERS.OVERDUE,
      emoji:   '⚠️',
      label:   L.overdue,
      sub:     L.overdueSub,
      count:   queue?.overdue?.length || 0,
      color:   'border-red-400/30',
      badge:   'bg-red-400/15 text-red-300',
    },
    {
      key:     LAYERS.SABAK_PARA,
      emoji:   '🔁',
      label:   L.sabakPara,
      sub:     L.sabakParaSub,
      count:   queue?.sabakPara?.length || 0,
      color:   'border-blue-400/30',
      badge:   'bg-blue-400/15 text-blue-300',
    },
    {
      key:     LAYERS.MANZIL,
      emoji:   '📖',
      label:   L.manzil,
      sub:     L.manzilSub(todayManzil),
      count:   queue?.manzil?.length || 0,
      color:   'border-purple-400/30',
      badge:   'bg-purple-400/15 text-purple-300',
    },
  ]

  const totalDue = queue?.total || 0
  const allDone  = !loading && totalDue === 0

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-forest px-5 pt-12 pb-6">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="text-muted text-2xl leading-none">‹</button>
          <div className="flex-1">
            <p className="text-gold text-xs font-semibold tracking-widest uppercase">{L.subtitle}</p>
            <h1 className="text-white text-2xl font-bold">{L.title}</h1>
          </div>
          <LangToggle />
        </div>

        {/* Backlog warning banner */}
        {backlog?.isCritical && (
          <div className="mt-4 flex items-center gap-3 bg-red-900/30 border border-red-400/30 rounded-xl px-4 py-3">
            <span className="text-red-400">⚠️</span>
            <p className="text-red-300 text-sm flex-1">{L.backlogWarn(backlog.backlogDays)}</p>
            <button onClick={() => setShowBacklog(true)} className="text-red-300 text-xs font-semibold underline">
              {L.backlogBtn}
            </button>
          </div>
        )}

        {/* Today's Manzil pill */}
        <div className="mt-4 flex items-center gap-2 bg-purple-900/20 border border-purple-400/20 rounded-xl px-4 py-2">
          <span className="text-purple-300 text-sm">📖</span>
          <p className="text-purple-200 text-xs font-medium">{L.todayManzil}: <span className="text-purple-300">{todayManzil.label} · Juz {todayManzil.juzRange}</span></p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scroll-thin px-5 pt-5 pb-24">

        {loading && (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-muted text-sm">{L.loading}</p>
            </div>
          </div>
        )}

        {allDone && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-5xl mb-4">✅</p>
            <h2 className="text-white text-lg font-semibold mb-2">{L.empty}</h2>
            <p className="text-muted text-sm max-w-xs leading-relaxed">{L.emptySub}</p>
          </div>
        )}

        {/* 3 Layer cards */}
        {!loading && !allDone && (
          <div className="flex flex-col gap-3">
            {layers.map(layer => (
              <div key={layer.key} className={`bg-forest/40 border rounded-2xl p-4 ${layer.color}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-2xl">{layer.emoji}</span>
                    <div>
                      <p className="text-white font-semibold text-base">{layer.label}</p>
                      <p className="text-muted text-xs mt-0.5">{layer.sub}</p>
                    </div>
                  </div>

                  {/* Count badge + start */}
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    {layer.count > 0 ? (
                      <>
                        <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${layer.badge}`}>
                          {layer.count} {L.ayahs}
                        </span>
                        <button
                          onClick={() => startLayer(layer.key)}
                          className="bg-gold text-forest-dark text-xs font-bold px-4 py-2 rounded-xl active:scale-95 transition-transform"
                        >
                          {L.startBtn} →
                        </button>
                      </>
                    ) : (
                      <span className="text-xs text-muted italic">{L.noAyahs}</span>
                    )}
                  </div>
                </div>

                {/* Estimate */}
                {layer.count > 0 && (
                  <p className="text-muted text-xs mt-3 text-right">
                    {L.est} {estimateRevisionTime(layer.count)}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Start all button */}
        {!loading && totalDue > 0 && (
          <button
            onClick={() => startLayer(layers.find(l => l.count > 0)?.key)}
            className="w-full mt-4 bg-gold text-forest-dark font-bold py-4 rounded-2xl text-base active:scale-95 transition-transform"
          >
            {lang === 'bm' ? `Mula Semua (${totalDue} ayah)` : `Start All (${totalDue} ayahs)`}
          </button>
        )}
      </div>

      {showBacklog && (
        <BacklogAlert
          backlogDays={backlog?.backlogDays || 0}
          onClose={() => setShowBacklog(false)}
          onReset={handleReset}
        />
      )}
    </div>
  )
}
