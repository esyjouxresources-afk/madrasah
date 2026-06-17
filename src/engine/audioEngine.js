// Audio Engine — Quran recitation audio via Islamic Network CDN
// Free, no API key needed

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
// Format: surah (3 digits) + ayah (3 digits) = 6-digit filename
export function getAyahAudioUrl(surahNumber, ayahNumber, reciterId = DEFAULT_RECITER) {
  const s = String(surahNumber).padStart(3, '0')
  const a = String(ayahNumber).padStart(3, '0')
  return `https://cdn.islamic.network/quran/audio/128/${reciterId}/${s}${a}.mp3`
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
