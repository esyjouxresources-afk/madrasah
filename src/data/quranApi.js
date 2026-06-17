// Al-Quran Cloud API — free, no key needed
const BASE = 'https://api.alquran.cloud/v1'

// Fetch full surah (Arabic text)
export async function fetchSurah(surahNumber) {
  const res = await fetch(`${BASE}/surah/${surahNumber}/quran-uthmani`)
  if (!res.ok) throw new Error(`Failed to fetch surah ${surahNumber}`)
  const data = await res.json()
  return data.data // { number, name, ayahs: [{number, text, numberInSurah}] }
}

// Fetch single ayah
export async function fetchAyah(surahNumber, ayahNumber) {
  const res = await fetch(`${BASE}/ayah/${surahNumber}:${ayahNumber}/quran-uthmani`)
  if (!res.ok) throw new Error(`Failed to fetch ayah ${surahNumber}:${ayahNumber}`)
  const data = await res.json()
  return data.data // { number, text, surah, numberInSurah }
}

// Fetch surah with translation (English)
export async function fetchSurahWithTranslation(surahNumber) {
  const [arabic, english] = await Promise.all([
    fetch(`${BASE}/surah/${surahNumber}/quran-uthmani`).then(r => r.json()),
    fetch(`${BASE}/surah/${surahNumber}/en.asad`).then(r => r.json()),
  ])
  const ayahs = arabic.data.ayahs.map((a, i) => ({
    ...a,
    translation: english.data.ayahs[i]?.text || '',
  }))
  return { ...arabic.data, ayahs }
}

// Fetch audio URL for an ayah (Mishary Rashid Al-Afasy)
export function getAyahAudioUrl(surahNumber, ayahNumber) {
  const s = String(surahNumber).padStart(3, '0')
  const a = String(ayahNumber).padStart(3, '0')
  return `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${s}${a}.mp3`
}

// Cache a fetched surah in sessionStorage to avoid re-fetching
const surahCache = {}

export async function getSurahCached(surahNumber) {
  if (surahCache[surahNumber]) return surahCache[surahNumber]
  const data = await fetchSurah(surahNumber)
  surahCache[surahNumber] = data
  return data
}
