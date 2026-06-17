// All 114 Surahs with metadata
export const SURAHS = [
  { number: 1,   name: 'Al-Fatihah',       arabic: 'الفاتحة',      juz: 1,  ayahs: 7,   revelation: 'Makki' },
  { number: 2,   name: 'Al-Baqarah',       arabic: 'البقرة',       juz: 1,  ayahs: 286, revelation: 'Madani' },
  { number: 3,   name: 'Ali \'Imran',      arabic: 'آل عمران',     juz: 3,  ayahs: 200, revelation: 'Madani' },
  { number: 4,   name: 'An-Nisa',          arabic: 'النساء',       juz: 4,  ayahs: 176, revelation: 'Madani' },
  { number: 5,   name: 'Al-Ma\'idah',      arabic: 'المائدة',      juz: 6,  ayahs: 120, revelation: 'Madani' },
  { number: 6,   name: 'Al-An\'am',        arabic: 'الأنعام',      juz: 7,  ayahs: 165, revelation: 'Makki' },
  { number: 7,   name: 'Al-A\'raf',        arabic: 'الأعراف',      juz: 8,  ayahs: 206, revelation: 'Makki' },
  { number: 8,   name: 'Al-Anfal',         arabic: 'الأنفال',      juz: 9,  ayahs: 75,  revelation: 'Madani' },
  { number: 9,   name: 'At-Tawbah',        arabic: 'التوبة',       juz: 10, ayahs: 129, revelation: 'Madani' },
  { number: 10,  name: 'Yunus',            arabic: 'يونس',         juz: 11, ayahs: 109, revelation: 'Makki' },
  { number: 11,  name: 'Hud',              arabic: 'هود',          juz: 11, ayahs: 123, revelation: 'Makki' },
  { number: 12,  name: 'Yusuf',            arabic: 'يوسف',         juz: 12, ayahs: 111, revelation: 'Makki' },
  { number: 13,  name: 'Ar-Ra\'d',         arabic: 'الرعد',        juz: 13, ayahs: 43,  revelation: 'Madani' },
  { number: 14,  name: 'Ibrahim',          arabic: 'إبراهيم',      juz: 13, ayahs: 52,  revelation: 'Makki' },
  { number: 15,  name: 'Al-Hijr',          arabic: 'الحجر',        juz: 14, ayahs: 99,  revelation: 'Makki' },
  { number: 16,  name: 'An-Nahl',          arabic: 'النحل',        juz: 14, ayahs: 128, revelation: 'Makki' },
  { number: 17,  name: 'Al-Isra',          arabic: 'الإسراء',      juz: 15, ayahs: 111, revelation: 'Makki' },
  { number: 18,  name: 'Al-Kahf',          arabic: 'الكهف',        juz: 15, ayahs: 110, revelation: 'Makki' },
  { number: 19,  name: 'Maryam',           arabic: 'مريم',         juz: 16, ayahs: 98,  revelation: 'Makki' },
  { number: 20,  name: 'Ta-Ha',            arabic: 'طه',           juz: 16, ayahs: 135, revelation: 'Makki' },
  { number: 21,  name: 'Al-Anbiya',        arabic: 'الأنبياء',     juz: 17, ayahs: 112, revelation: 'Makki' },
  { number: 22,  name: 'Al-Hajj',          arabic: 'الحج',         juz: 17, ayahs: 78,  revelation: 'Madani' },
  { number: 23,  name: 'Al-Mu\'minun',     arabic: 'المؤمنون',     juz: 18, ayahs: 118, revelation: 'Makki' },
  { number: 24,  name: 'An-Nur',           arabic: 'النور',        juz: 18, ayahs: 64,  revelation: 'Madani' },
  { number: 25,  name: 'Al-Furqan',        arabic: 'الفرقان',      juz: 18, ayahs: 77,  revelation: 'Makki' },
  { number: 26,  name: 'Ash-Shu\'ara',     arabic: 'الشعراء',      juz: 19, ayahs: 227, revelation: 'Makki' },
  { number: 27,  name: 'An-Naml',          arabic: 'النمل',        juz: 19, ayahs: 93,  revelation: 'Makki' },
  { number: 28,  name: 'Al-Qasas',         arabic: 'القصص',        juz: 20, ayahs: 88,  revelation: 'Makki' },
  { number: 29,  name: 'Al-\'Ankabut',     arabic: 'العنكبوت',     juz: 20, ayahs: 69,  revelation: 'Makki' },
  { number: 30,  name: 'Ar-Rum',           arabic: 'الروم',        juz: 21, ayahs: 60,  revelation: 'Makki' },
  { number: 31,  name: 'Luqman',           arabic: 'لقمان',        juz: 21, ayahs: 34,  revelation: 'Makki' },
  { number: 32,  name: 'As-Sajdah',        arabic: 'السجدة',       juz: 21, ayahs: 30,  revelation: 'Makki' },
  { number: 33,  name: 'Al-Ahzab',         arabic: 'الأحزاب',      juz: 21, ayahs: 73,  revelation: 'Madani' },
  { number: 34,  name: 'Saba',             arabic: 'سبأ',          juz: 22, ayahs: 54,  revelation: 'Makki' },
  { number: 35,  name: 'Fatir',            arabic: 'فاطر',         juz: 22, ayahs: 45,  revelation: 'Makki' },
  { number: 36,  name: 'Ya-Sin',           arabic: 'يس',           juz: 22, ayahs: 83,  revelation: 'Makki' },
  { number: 37,  name: 'As-Saffat',        arabic: 'الصافات',      juz: 23, ayahs: 182, revelation: 'Makki' },
  { number: 38,  name: 'Sad',              arabic: 'ص',            juz: 23, ayahs: 88,  revelation: 'Makki' },
  { number: 39,  name: 'Az-Zumar',         arabic: 'الزمر',        juz: 23, ayahs: 75,  revelation: 'Makki' },
  { number: 40,  name: 'Ghafir',           arabic: 'غافر',         juz: 24, ayahs: 85,  revelation: 'Makki' },
  { number: 41,  name: 'Fussilat',         arabic: 'فصلت',         juz: 24, ayahs: 54,  revelation: 'Makki' },
  { number: 42,  name: 'Ash-Shura',        arabic: 'الشورى',       juz: 25, ayahs: 53,  revelation: 'Makki' },
  { number: 43,  name: 'Az-Zukhruf',       arabic: 'الزخرف',       juz: 25, ayahs: 89,  revelation: 'Makki' },
  { number: 44,  name: 'Ad-Dukhan',        arabic: 'الدخان',       juz: 25, ayahs: 59,  revelation: 'Makki' },
  { number: 45,  name: 'Al-Jathiyah',      arabic: 'الجاثية',      juz: 25, ayahs: 37,  revelation: 'Makki' },
  { number: 46,  name: 'Al-Ahqaf',         arabic: 'الأحقاف',      juz: 26, ayahs: 35,  revelation: 'Makki' },
  { number: 47,  name: 'Muhammad',         arabic: 'محمد',         juz: 26, ayahs: 38,  revelation: 'Madani' },
  { number: 48,  name: 'Al-Fath',          arabic: 'الفتح',        juz: 26, ayahs: 29,  revelation: 'Madani' },
  { number: 49,  name: 'Al-Hujurat',       arabic: 'الحجرات',      juz: 26, ayahs: 18,  revelation: 'Madani' },
  { number: 50,  name: 'Qaf',              arabic: 'ق',            juz: 26, ayahs: 45,  revelation: 'Makki' },
  { number: 51,  name: 'Adh-Dhariyat',     arabic: 'الذاريات',     juz: 26, ayahs: 60,  revelation: 'Makki' },
  { number: 52,  name: 'At-Tur',           arabic: 'الطور',        juz: 27, ayahs: 49,  revelation: 'Makki' },
  { number: 53,  name: 'An-Najm',          arabic: 'النجم',        juz: 27, ayahs: 62,  revelation: 'Makki' },
  { number: 54,  name: 'Al-Qamar',         arabic: 'القمر',        juz: 27, ayahs: 55,  revelation: 'Makki' },
  { number: 55,  name: 'Ar-Rahman',        arabic: 'الرحمن',       juz: 27, ayahs: 78,  revelation: 'Madani' },
  { number: 56,  name: 'Al-Waqi\'ah',      arabic: 'الواقعة',      juz: 27, ayahs: 96,  revelation: 'Makki' },
  { number: 57,  name: 'Al-Hadid',         arabic: 'الحديد',       juz: 27, ayahs: 29,  revelation: 'Madani' },
  { number: 58,  name: 'Al-Mujadila',      arabic: 'المجادلة',     juz: 28, ayahs: 22,  revelation: 'Madani' },
  { number: 59,  name: 'Al-Hashr',         arabic: 'الحشر',        juz: 28, ayahs: 24,  revelation: 'Madani' },
  { number: 60,  name: 'Al-Mumtahanah',    arabic: 'الممتحنة',     juz: 28, ayahs: 13,  revelation: 'Madani' },
  { number: 61,  name: 'As-Saf',           arabic: 'الصف',         juz: 28, ayahs: 14,  revelation: 'Madani' },
  { number: 62,  name: 'Al-Jumu\'ah',      arabic: 'الجمعة',       juz: 28, ayahs: 11,  revelation: 'Madani' },
  { number: 63,  name: 'Al-Munafiqun',     arabic: 'المنافقون',    juz: 28, ayahs: 11,  revelation: 'Madani' },
  { number: 64,  name: 'At-Taghabun',      arabic: 'التغابن',      juz: 28, ayahs: 18,  revelation: 'Madani' },
  { number: 65,  name: 'At-Talaq',         arabic: 'الطلاق',       juz: 28, ayahs: 12,  revelation: 'Madani' },
  { number: 66,  name: 'At-Tahrim',        arabic: 'التحريم',      juz: 28, ayahs: 12,  revelation: 'Madani' },
  { number: 67,  name: 'Al-Mulk',          arabic: 'الملك',        juz: 29, ayahs: 30,  revelation: 'Makki' },
  { number: 68,  name: 'Al-Qalam',         arabic: 'القلم',        juz: 29, ayahs: 52,  revelation: 'Makki' },
  { number: 69,  name: 'Al-Haqqah',        arabic: 'الحاقة',       juz: 29, ayahs: 52,  revelation: 'Makki' },
  { number: 70,  name: 'Al-Ma\'arij',      arabic: 'المعارج',      juz: 29, ayahs: 44,  revelation: 'Makki' },
  { number: 71,  name: 'Nuh',              arabic: 'نوح',          juz: 29, ayahs: 28,  revelation: 'Makki' },
  { number: 72,  name: 'Al-Jinn',          arabic: 'الجن',         juz: 29, ayahs: 28,  revelation: 'Makki' },
  { number: 73,  name: 'Al-Muzzammil',     arabic: 'المزمل',       juz: 29, ayahs: 20,  revelation: 'Makki' },
  { number: 74,  name: 'Al-Muddaththir',   arabic: 'المدثر',       juz: 29, ayahs: 56,  revelation: 'Makki' },
  { number: 75,  name: 'Al-Qiyamah',       arabic: 'القيامة',      juz: 29, ayahs: 40,  revelation: 'Makki' },
  { number: 76,  name: 'Al-Insan',         arabic: 'الإنسان',      juz: 29, ayahs: 31,  revelation: 'Madani' },
  { number: 77,  name: 'Al-Mursalat',      arabic: 'المرسلات',     juz: 29, ayahs: 50,  revelation: 'Makki' },
  { number: 78,  name: 'An-Naba',          arabic: 'النبأ',        juz: 30, ayahs: 40,  revelation: 'Makki' },
  { number: 79,  name: 'An-Nazi\'at',      arabic: 'النازعات',     juz: 30, ayahs: 46,  revelation: 'Makki' },
  { number: 80,  name: '\'Abasa',          arabic: 'عبس',          juz: 30, ayahs: 42,  revelation: 'Makki' },
  { number: 81,  name: 'At-Takwir',        arabic: 'التكوير',      juz: 30, ayahs: 29,  revelation: 'Makki' },
  { number: 82,  name: 'Al-Infitar',       arabic: 'الانفطار',     juz: 30, ayahs: 19,  revelation: 'Makki' },
  { number: 83,  name: 'Al-Mutaffifin',    arabic: 'المطففين',     juz: 30, ayahs: 36,  revelation: 'Makki' },
  { number: 84,  name: 'Al-Inshiqaq',      arabic: 'الانشقاق',     juz: 30, ayahs: 25,  revelation: 'Makki' },
  { number: 85,  name: 'Al-Buruj',         arabic: 'البروج',       juz: 30, ayahs: 22,  revelation: 'Makki' },
  { number: 86,  name: 'At-Tariq',         arabic: 'الطارق',       juz: 30, ayahs: 17,  revelation: 'Makki' },
  { number: 87,  name: 'Al-A\'la',         arabic: 'الأعلى',       juz: 30, ayahs: 19,  revelation: 'Makki' },
  { number: 88,  name: 'Al-Ghashiyah',     arabic: 'الغاشية',      juz: 30, ayahs: 26,  revelation: 'Makki' },
  { number: 89,  name: 'Al-Fajr',          arabic: 'الفجر',        juz: 30, ayahs: 30,  revelation: 'Makki' },
  { number: 90,  name: 'Al-Balad',         arabic: 'البلد',        juz: 30, ayahs: 20,  revelation: 'Makki' },
  { number: 91,  name: 'Ash-Shams',        arabic: 'الشمس',        juz: 30, ayahs: 15,  revelation: 'Makki' },
  { number: 92,  name: 'Al-Layl',          arabic: 'الليل',        juz: 30, ayahs: 21,  revelation: 'Makki' },
  { number: 93,  name: 'Ad-Duha',          arabic: 'الضحى',        juz: 30, ayahs: 11,  revelation: 'Makki' },
  { number: 94,  name: 'Ash-Sharh',        arabic: 'الشرح',        juz: 30, ayahs: 8,   revelation: 'Makki' },
  { number: 95,  name: 'At-Tin',           arabic: 'التين',        juz: 30, ayahs: 8,   revelation: 'Makki' },
  { number: 96,  name: 'Al-\'Alaq',        arabic: 'العلق',        juz: 30, ayahs: 19,  revelation: 'Makki' },
  { number: 97,  name: 'Al-Qadr',          arabic: 'القدر',        juz: 30, ayahs: 5,   revelation: 'Makki' },
  { number: 98,  name: 'Al-Bayyinah',      arabic: 'البينة',       juz: 30, ayahs: 8,   revelation: 'Madani' },
  { number: 99,  name: 'Az-Zalzalah',      arabic: 'الزلزلة',      juz: 30, ayahs: 8,   revelation: 'Madani' },
  { number: 100, name: 'Al-\'Adiyat',      arabic: 'العاديات',     juz: 30, ayahs: 11,  revelation: 'Makki' },
  { number: 101, name: 'Al-Qari\'ah',      arabic: 'القارعة',      juz: 30, ayahs: 11,  revelation: 'Makki' },
  { number: 102, name: 'At-Takathur',      arabic: 'التكاثر',      juz: 30, ayahs: 8,   revelation: 'Makki' },
  { number: 103, name: 'Al-\'Asr',         arabic: 'العصر',        juz: 30, ayahs: 3,   revelation: 'Makki' },
  { number: 104, name: 'Al-Humazah',       arabic: 'الهمزة',       juz: 30, ayahs: 9,   revelation: 'Makki' },
  { number: 105, name: 'Al-Fil',           arabic: 'الفيل',        juz: 30, ayahs: 5,   revelation: 'Makki' },
  { number: 106, name: 'Quraysh',          arabic: 'قريش',         juz: 30, ayahs: 4,   revelation: 'Makki' },
  { number: 107, name: 'Al-Ma\'un',        arabic: 'الماعون',      juz: 30, ayahs: 7,   revelation: 'Makki' },
  { number: 108, name: 'Al-Kawthar',       arabic: 'الكوثر',       juz: 30, ayahs: 3,   revelation: 'Makki' },
  { number: 109, name: 'Al-Kafirun',       arabic: 'الكافرون',     juz: 30, ayahs: 6,   revelation: 'Makki' },
  { number: 110, name: 'An-Nasr',          arabic: 'النصر',        juz: 30, ayahs: 3,   revelation: 'Madani' },
  { number: 111, name: 'Al-Masad',         arabic: 'المسد',        juz: 30, ayahs: 5,   revelation: 'Makki' },
  { number: 112, name: 'Al-Ikhlas',        arabic: 'الإخلاص',      juz: 30, ayahs: 4,   revelation: 'Makki' },
  { number: 113, name: 'Al-Falaq',         arabic: 'الفلق',        juz: 30, ayahs: 5,   revelation: 'Makki' },
  { number: 114, name: 'An-Nas',           arabic: 'الناس',        juz: 30, ayahs: 6,   revelation: 'Makki' },
]

// Derive length category
export function getLengthCategory(ayahs) {
  if (ayahs <= 20)  return 'short'
  if (ayahs <= 100) return 'medium'
  return 'long'
}

// Group surahs by juz
export function getSurahsByJuz() {
  const map = {}
  SURAHS.forEach(s => {
    if (!map[s.juz]) map[s.juz] = []
    map[s.juz].push(s)
  })
  return map
}

// Group by length
export function getSurahsByLength() {
  return {
    short:  SURAHS.filter(s => s.ayahs <= 20),
    medium: SURAHS.filter(s => s.ayahs > 20 && s.ayahs <= 100),
    long:   SURAHS.filter(s => s.ayahs > 100),
  }
}

// Estimate time to memorise (minutes) based on ayah count
export function estimateTime(ayahs) {
  const mins = Math.ceil(ayahs * 2.5)
  if (mins < 60) return `~${mins} min`
  return `~${Math.ceil(mins / 60)} hrs`
}
