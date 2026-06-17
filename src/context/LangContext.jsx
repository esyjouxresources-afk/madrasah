import { createContext, useContext, useState, useEffect } from 'react'
import { translations } from '../data/i18n'

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('madrasah_lang') || 'en'
  })

  function toggle() {
    const next = lang === 'en' ? 'bm' : 'en'
    setLang(next)
    localStorage.setItem('madrasah_lang', next)
  }

  const t = translations[lang]

  return (
    <LangContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LangContext.Provider>
  )
}

// Hook — use anywhere in the app
export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
