import { useState, useEffect, useRef, useCallback } from 'react'
import { getAyahAudioUrl, getSavedReciter } from '../engine/audioEngine'

export default function useAyahAudio(surahNumber, ayahNumber, { autoPlay = true } = {}) {
  const audioRef  = useRef(null)
  const [state, setState] = useState({
    loading:  false,
    playing:  false,
    error:    false,
    played:   false,   // has auto-play fired at least once
    duration: 0,
    progress: 0,
  })

  // Build URL whenever surah/ayah changes
  const url = surahNumber && ayahNumber
    ? getAyahAudioUrl(surahNumber, ayahNumber, getSavedReciter())
    : null

  // Tear down previous audio when ayah changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.src = ''
      audioRef.current = null
    }
    setState({ loading: false, playing: false, error: false, played: false, duration: 0, progress: 0 })

    if (!url) return

    const audio = new Audio()
    audioRef.current = audio

    audio.onloadstart = () => setState(s => ({ ...s, loading: true, error: false }))
    audio.oncanplay   = () => {
      setState(s => ({ ...s, loading: false, duration: audio.duration }))
      if (autoPlay) audio.play().catch(() => {})
    }
    audio.onplay    = () => setState(s => ({ ...s, playing: true, played: true }))
    audio.onpause   = () => setState(s => ({ ...s, playing: false }))
    audio.onended   = () => setState(s => ({ ...s, playing: false, progress: 0 }))
    audio.onerror   = () => setState(s => ({ ...s, loading: false, playing: false, error: true }))
    audio.ontimeupdate = () => {
      if (audio.duration) {
        setState(s => ({ ...s, progress: (audio.currentTime / audio.duration) * 100 }))
      }
    }

    audio.src = url
    audio.load()

    return () => {
      audio.pause()
      audio.src = ''
    }
  }, [url, autoPlay])

  const play = useCallback(() => {
    if (!audioRef.current) return
    if (audioRef.current.ended || audioRef.current.currentTime > 0) {
      audioRef.current.currentTime = 0
    }
    audioRef.current.play().catch(() => {})
  }, [])

  const pause = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  const replay = useCallback(() => {
    if (!audioRef.current) return
    audioRef.current.currentTime = 0
    audioRef.current.play().catch(() => {})
  }, [])

  const toggle = useCallback(() => {
    if (state.playing) pause()
    else play()
  }, [state.playing, play, pause])

  return { ...state, play, pause, replay, toggle, url }
}
