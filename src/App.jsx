import { useState, useEffect } from 'react'
import { getProfile } from './db/madrasahDB'
import { useLang } from './context/LangContext'
import Onboarding from './screens/Onboarding'
import Home from './screens/Home'
import SurahBrowser from './screens/SurahBrowser'
import SurahDetail from './screens/SurahDetail'
import Session from './screens/Session'
import { AnalyticsScreen } from './screens/AnalyticsScreen'
import { MurajaahScreen } from './screens/MurajaahScreen'
import ReciterSettings from './screens/ReciterSettings'
import BottomNav from './components/BottomNav'

export default function App() {
  const [screen, setScreen]          = useState('loading')
  const [selectedSurah, setSelected] = useState(null)
  const [sessionAyahs, setSessionAyahs] = useState([])
  const [startIndex, setStartIndex] = useState(0)

  useEffect(() => {
    async function init() {
      const profile = await getProfile()
      setScreen(profile.onboarded ? 'home' : 'onboarding')
    }
    init()
  }, [])

  function navigate(to) { setScreen(to) }

  function handleSurahSelect(surah) {
    setSelected(surah)
    setScreen('surah-detail')
  }

  function handleStartSession(surah, ayahs, resumeIndex = 0) {
    setSelected(surah)
    setSessionAyahs(ayahs)
    setStartIndex(resumeIndex)
    setScreen('session')
  }

  const showNav = ['home', 'browse', 'murajaah', 'analytics'].includes(screen)

  if (screen === 'loading') {
    return (
      <div className="min-h-screen bg-forest-dark flex items-center justify-center">
        <div className="text-center">
          <p className="arabic text-gold text-5xl verse-glow mb-4">م</p>
          <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-forest-dark flex flex-col max-w-md mx-auto relative overflow-hidden">

      {screen === 'onboarding' && (
        <Onboarding onComplete={() => setScreen('home')} />
      )}

      {screen === 'home' && (
        <Home onNavigate={navigate} />
      )}

      {screen === 'browse' && (
        <SurahBrowser onSelect={handleSurahSelect} onBack={() => navigate('home')} />
      )}

      {screen === 'surah-detail' && selectedSurah && (
        <SurahDetail
          surah={selectedSurah}
          onStart={handleStartSession}
          onBack={() => navigate('browse')}
        />
      )}

      {screen === 'session' && selectedSurah && (
        <Session
          surah={selectedSurah}
          ayahs={sessionAyahs}
          startIndex={startIndex}
          onHome={() => navigate('home')}
          onContinue={() => navigate('browse')}
        />
      )}

      {screen === 'murajaah' && (
        <MurajaahScreen onBack={() => navigate('home')} />
      )}

      {screen === 'analytics' && (
        <AnalyticsScreen onBack={() => navigate('home')} />
      )}

      {screen === 'reciter-settings' && (
        <ReciterSettings onBack={() => navigate('home')} />
      )}

      {showNav && (
        <BottomNav active={screen} onNavigate={navigate} />
      )}
    </div>
  )
}
