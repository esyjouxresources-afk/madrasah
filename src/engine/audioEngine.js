// Audio Engine — Quran recitation audio via Islamic Network CDN
// Free, no API key needed

import { getGlobalAyahNumber } from '../data/ayahOffsets'

export const RECITERS = [
  {
    id:      'ar.alafasy',
    name:    'Mishary Rashid Al-Afasy',
    arabic:  'مشاري راشد العفاسي',
    style:   'Murattal',
    bitrate: 128,
  },
  {
    id:      'ar.abdulbasitmurattal',
    name:    'Abdul Basit Abdul Samad',
    arabic:  'عبد الباسط عبد الصمد',
    style:   'Murattal',
    bitrate: 128,
  },
  {
    id:      'ar.husary',
    name:    'Mahmoud Khalil Al-Husary',
    arabic:  'محمود خليل الحصري',
    style:   'Murattal',
    bitrate: 128,
  },
  {
    id:      'ar.minshawi',
    name:    'Mohamed Siddiq Al-Minshawi',
    arabic:  'محمد صديق المنشاوي',
    style:   'Murattal',
    bitrate: 128,
  },
  {
    id:      'ar.mahermuaiqly',
    name:    'Maher Al-Muaiqly',
    arabic:  'ماهر المعيقلي',
    style:   'Murattal',
    bitrate: 128,
  },
]

export const DEFAULT_RECITER = RECITERS[0].id

// Build CDN audio URL for a single ayah
// CDN format: https://cdn.islamic.network/quran/audio/{bitrate}/{edition}/{globalAyahNumber}.mp3
// globalAyahNumber is 1-6236, counted across the WHOLE Quran (not per-surah padded digits)
export function getAyahAudioUrl(surahNumber, ayahNumber, reciterId = DEFAULT_RECITER) {
  const globalNumber = getGlobalAyahNumber(surahNumber, ayahNumber)
  if (!globalNumber) return null
  return `https://cdn.islamic.network/quran/audio/128/${reciterId}/${globalNumber}.mp3`
}

// Get/set reciter preference in localStorage
export function getSavedReciter() {
  return localStorage.getItem('madrasah_reciter') || DEFAULT_RECITER
}

export function saveReciter(reciterId) {
  localStorage.setItem('madrasah_reciter', reciterId)
}

export function getReciterById(id) {
  return RECITERS.find(r => r.id === id) || RECITERS[0]
}
