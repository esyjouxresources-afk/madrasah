// Madrasah i18n — Bahasa Malaysia & English
// Technical Islamic terms (Sabak, Muraja'ah, Juz, Surah, Ayah, SRS) stay unchanged in both languages

export const translations = {
  en: {
    // Onboarding
    onboarding: {
      subtitle:       'Your personal Quran memorisation companion',
      verseLabel:     '"And We have certainly made the Quran easy for remembrance." — 54:17',
      beginBtn:       'Begin Your Journey',
      targetTitle:    'Daily Target',
      targetHeading:  'How many ayahs can you commit to each day?',
      targetSubtext:  'Consistency beats speed. The app will recommend adjustments as you progress.',
      finishBtn:      'Start Memorising →',
      savingBtn:      'Setting up…',
      targets: [
        { note: 'Gentle start — recommended for beginners', tag: 'Beginner' },
        { note: 'Steady pace — most popular choice',        tag: 'Popular'  },
        { note: 'Committed — roughly 1 page every 2 days', tag: 'Committed'},
        { note: '6-4-4-6 strategy — spread across prayer times', tag: '6446' },
      ],
      tip3:  'At 3 ayahs/day, you will complete Al-Fatihah in 3 days and Juz 30 in about 5 months. A beautiful start.',
      tip14: 'The 6-4-4-6 strategy requires prayer time reminders. You can enable these after setup.',
    },

    // Home
    home: {
      greeting: {
        lateNight:  "Assalamu'alaikum",
        morning:    'Good morning',
        afternoon:  'Good afternoon',
        evening:    'Good evening',
        night:      'Good night',
      },
      streakLabel:    'Current Streak',
      dailyTarget:    'Daily target',
      ayahsUnit:      'ayahs',
      todayQueue:     "Today's Queue",
      newSabak:       'New Sabak',
      newSabakSub:    'Pick a Surah to memorise today',
      murajaah:       "Muraja'ah",
      murajaahDue:    'ayahs due for revision',
      murajaahClear:  'No revisions due — well done!',
      hadithTitle:    "Today's Reminder",
      statsMemorised: 'Memorised',
      statsSessions:  'Sessions',
      statsBest:      'Best streak',
      statsAyahs:     'ayahs',
      statsTotal:     'total',
      statsDays:      'days',
      backlogTitle:   'Backlog Alert',
      backlogSub:     (days) => `Your revision backlog is ${days} days deep. Tap to manage.`,
    },

    // Surah Browser
    browser: {
      heading:      'Choose a Surah',
      searchPlaceholder: 'Search by name or number…',
      tabs:         ['Surah', 'Juz', 'Length'],
      suggestTitle: 'New here? Start with Juz 30',
      suggestSub:   '37 short Surahs — perfect for building momentum and confidence.',
      suggestLink:  'Go to Juz 30 →',
      noResults:    (q) => `No surahs found for "${q}"`,
      surahsLabel:  'surah',
      surahsPlural: 'surahs',
      ayahsLabel:   'ayah',
      ayahsPlural:  'ayahs',
      length: {
        short:  { label: 'Short',  range: '1–20 ayahs'   },
        medium: { label: 'Medium', range: '21–100 ayahs'  },
        long:   { label: 'Long',   range: '100+ ayahs'    },
      },
      status: {
        memorised:   '✅ Done',
        in_progress: '🔄 In Progress',
      },
    },

    // Surah Detail
    detail: {
      techniquesTitle:  'App-Chosen Techniques',
      techniquesSub:    'The app selects the best technique per ayah automatically',
      previewTitle:     'Preview',
      ayahOf:           (n) => `Ayah 1 of ${n}`,
      bismillahNote:    'Bismillah will be recited before the first ayah',
      beginBtn:         'Begin Memorisation →',
      estimateSub:      'to memorise',
      lengthSub:        'length',
      juzSub:           'section',
    },

    // Backlog Alert
    backlog: {
      title:    (days) => `Backlog is ${days} days deep`,
      body:     'Your revision queue has grown larger than a week. This can feel overwhelming and may break your momentum.',
      verseLabel: '"Indeed with hardship comes ease." — Quran 94:6',
      note:     'Starting fresh resets your progress but keeps your learning profile and technique history.',
      resetBtn: 'Reset & Start Fresh from Juz 1',
      keepBtn:  'Keep My Backlog',
    },

    // Bottom Nav
    nav: {
      home:      'Home',
      browse:    'Surahs',
      murajaah:  "Muraja'ah",
      analytics: 'Progress',
    },

    // Placeholders
    placeholder: {
      murajaahTitle: "Muraja'ah",
      murajaahH2:   'Coming in Sprint 3',
      murajaahBody: 'The Sabak, Sabak Para, and Manzil revision scheduler will be built here — with your backlog queue and SRS-driven review system.',
      analyticsTitle: 'My Progress',
      analyticsH2:   'Coming in Sprint 4',
      analyticsBody: 'Your technique performance profile, retention rates, and personalised memorisation insights will appear here.',
    },

    // Technique meta
    techniques: {
      '20_20': {
        name:        '20/20 Link Method',
        description: 'Read 20x then recall 20x. Link consecutive ayahs.',
        bestFor:     'Short ayahs (≤10 words)',
      },
      '6446': {
        name:        '6-4-4-6 Strategy',
        description: 'Spread across prayer times. 6 at Fajr, 4 at Asr, 4 at Maghrib, revise 6 at night.',
        bestFor:     'Daily routine builders',
      },
      '3x3': {
        name:        '3×3 Micro-Chunking',
        description: 'Break each ayah into 3-4 word chunks. Repeat 3x each, building cumulatively.',
        bestFor:     'Long or complex ayahs (>20 words)',
      },
    },

    // Length categories
    length: {
      short:  'Short',
      medium: 'Medium',
      long:   'Long',
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  bm: {
    // Onboarding
    onboarding: {
      subtitle:       'Teman peribadi hafazan Al-Quran anda',
      verseLabel:     '"Dan sesungguhnya telah Kami mudahkan Al-Quran untuk diingati." — 54:17',
      beginBtn:       'Mulakan Perjalanan Anda',
      targetTitle:    'Sasaran Harian',
      targetHeading:  'Berapa ayat yang boleh anda komitkan setiap hari?',
      targetSubtext:  'Konsisten lebih penting daripada cepat. Aplikasi akan cadangkan pelarasan mengikut kemajuan anda.',
      finishBtn:      'Mula Menghafaz →',
      savingBtn:      'Sedang menyediakan…',
      targets: [
        { note: 'Permulaan ringan — disyorkan untuk pemula',         tag: 'Pemula'    },
        { note: 'Kadar stabil — pilihan paling popular',             tag: 'Popular'   },
        { note: 'Komited — lebih kurang 1 muka setiap 2 hari',       tag: 'Komited'   },
        { note: 'Strategi 6-4-4-6 — ikut waktu solat',              tag: '6446'      },
      ],
      tip3:  'Dengan 3 ayat/hari, anda akan tamat Al-Fatihah dalam 3 hari dan Juz 30 dalam lebih kurang 5 bulan. Permulaan yang indah.',
      tip14: 'Strategi 6-4-4-6 memerlukan peringatan waktu solat. Anda boleh aktifkannya selepas persediaan.',
    },

    // Home
    home: {
      greeting: {
        lateNight:  'Assalamualaikum',
        morning:    'Selamat pagi',
        afternoon:  'Selamat tengah hari',
        evening:    'Selamat petang',
        night:      'Selamat malam',
      },
      streakLabel:    'Rentetan Semasa',
      dailyTarget:    'Sasaran harian',
      ayahsUnit:      'ayat',
      todayQueue:     'Senarai Hari Ini',
      newSabak:       'Sabak Baru',
      newSabakSub:    'Pilih Surah untuk dihafaz hari ini',
      murajaah:       'Muraja\'ah',
      murajaahDue:    'ayat perlu diulang kaji',
      murajaahClear:  'Tiada ulang kaji — tahniah!',
      hadithTitle:    'Peringatan Hari Ini',
      statsMemorised: 'Dihafaz',
      statsSessions:  'Sesi',
      statsBest:      'Rentetan terbaik',
      statsAyahs:     'ayat',
      statsTotal:     'jumlah',
      statsDays:      'hari',
      backlogTitle:   'Amaran Tunggakan',
      backlogSub:     (days) => `Tunggakan ulang kaji anda ${days} hari. Ketik untuk urus.`,
    },

    // Surah Browser
    browser: {
      heading:      'Pilih Surah',
      searchPlaceholder: 'Cari mengikut nama atau nombor…',
      tabs:         ['Surah', 'Juz', 'Panjang'],
      suggestTitle: 'Baru? Mulakan dengan Juz 30',
      suggestSub:   '37 Surah pendek — sesuai untuk bina momentum dan keyakinan.',
      suggestLink:  'Pergi ke Juz 30 →',
      noResults:    (q) => `Tiada surah ditemui untuk "${q}"`,
      surahsLabel:  'surah',
      surahsPlural: 'surah',
      ayahsLabel:   'ayat',
      ayahsPlural:  'ayat',
      length: {
        short:  { label: 'Pendek', range: '1–20 ayat'    },
        medium: { label: 'Sedang', range: '21–100 ayat'  },
        long:   { label: 'Panjang',range: '100+ ayat'    },
      },
      status: {
        memorised:   '✅ Selesai',
        in_progress: '🔄 Dalam Proses',
      },
    },

    // Surah Detail
    detail: {
      techniquesTitle:  'Teknik Pilihan Aplikasi',
      techniquesSub:    'Aplikasi memilih teknik terbaik untuk setiap ayat secara automatik',
      previewTitle:     'Pratonton',
      ayahOf:           (n) => `Ayat 1 daripada ${n}`,
      bismillahNote:    'Bismillah akan dibaca sebelum ayat pertama',
      beginBtn:         'Mula Hafazan →',
      estimateSub:      'untuk dihafaz',
      lengthSub:        'panjang',
      juzSub:           'bahagian',
    },

    // Backlog Alert
    backlog: {
      title:      (days) => `Tunggakan ${days} hari`,
      body:       'Senarai ulang kaji anda telah berkembang melebihi seminggu. Ini boleh terasa membebankan dan menjejaskan momentum anda.',
      verseLabel: '"Sesungguhnya bersama kesukaran ada kemudahan." — Al-Quran 94:6',
      note:       'Mulakan semula akan set semula kemajuan anda tetapi menyimpan profil pembelajaran dan sejarah teknik.',
      resetBtn:   'Set Semula & Mulakan dari Juz 1',
      keepBtn:    'Simpan Tunggakan Saya',
    },

    // Bottom Nav
    nav: {
      home:      'Utama',
      browse:    'Surah',
      murajaah:  'Muraja\'ah',
      analytics: 'Kemajuan',
    },

    // Placeholders
    placeholder: {
      murajaahTitle: 'Muraja\'ah',
      murajaahH2:   'Akan datang dalam Sprint 3',
      murajaahBody: 'Penjadual ulang kaji Sabak, Sabak Para, dan Manzil akan dibina di sini — dengan senarai tunggakan dan sistem ulang kaji SRS.',
      analyticsTitle: 'Kemajuan Saya',
      analyticsH2:   'Akan datang dalam Sprint 4',
      analyticsBody: 'Profil prestasi teknik, kadar ingatan, dan pandangan hafazan peribadi anda akan dipaparkan di sini.',
    },

    // Technique meta
    techniques: {
      '20_20': {
        name:        'Kaedah Pautan 20/20',
        description: 'Baca 20x kemudian hafaz 20x. Pautan ayat berturutan.',
        bestFor:     'Ayat pendek (≤10 patah perkataan)',
      },
      '6446': {
        name:        'Strategi 6-4-4-6',
        description: 'Agih merentasi waktu solat. 6 selepas Subuh, 4 Asar, 4 Maghrib/Isyak, ulang 6 sebelum tidur.',
        bestFor:     'Mereka yang ikut rutin solat',
      },
      '3x3': {
        name:        'Potongan Mikro 3×3',
        description: 'Pecahkan ayat kepada kumpulan 3-4 perkataan. Ulang 3x setiap kumpulan secara terkumpul.',
        bestFor:     'Ayat panjang atau kompleks (>20 patah perkataan)',
      },
    },

    // Length categories
    length: {
      short:  'Pendek',
      medium: 'Sedang',
      long:   'Panjang',
    },
  },
}

// ─── Hadiths — bilingual ────────────────────────────────────────────────────
export const HADITHS_BILINGUAL = [
  {
    arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    en:     'The best of you are those who learn the Quran and teach it.',
    bm:     'Sebaik-baik kamu adalah yang mempelajari Al-Quran dan mengajarkannya.',
    source: 'Sahih al-Bukhari 5027',
  },
  {
    arabic: 'اقْرَءُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لأَصْحَابِهِ',
    en:     'Read the Quran, for it will come as an intercessor for its reciters on the Day of Resurrection.',
    bm:     'Bacalah Al-Quran, kerana ia akan datang pada Hari Kiamat sebagai pemberi syafaat kepada pembacanya.',
    source: 'Sahih Muslim 804',
  },
  {
    arabic: 'الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ',
    en:     'One skilled in reciting the Quran will be with the noble righteous scribes (angels).',
    bm:     'Orang yang mahir membaca Al-Quran akan bersama para malaikat yang mulia dan taat.',
    source: 'Sahih al-Bukhari 4937',
  },
  {
    arabic: 'تَعَاهَدُوا هَذَا الْقُرْآنَ',
    en:     'Keep refreshing your knowledge of the Quran — it escapes faster than camels from their hobbles.',
    bm:     'Sentiasa perbaharui hafazan Al-Quran kamu — ia lebih mudah lari daripada unta yang terlepas.',
    source: 'Sahih al-Bukhari 5033',
  },
  {
    arabic: 'مَنْ قَرَأَ الْقُرْآنَ وَعَمِلَ بِمَا فِيهِ',
    en:     'Whoever recites the Quran and acts upon it, his parents will be crowned on the Day of Resurrection.',
    bm:     'Sesiapa yang membaca Al-Quran dan mengamalkannya, ibu bapanya akan dimahkotai pada Hari Kiamat.',
    source: 'Abu Dawud 1453',
  },
  {
    arabic: 'إِنَّ اللَّهَ يَرْفَعُ بِهَذَا الْكِتَابِ أَقْوَامًا',
    en:     'Indeed, Allah elevates some people with this Book and abases others.',
    bm:     'Sesungguhnya Allah mengangkat darjat sesuatu kaum dengan kitab ini dan merendahkan yang lain.',
    source: 'Sahih Muslim 817',
  },
  {
    arabic: 'يُقَالُ لِصَاحِبِ الْقُرْآنِ اقْرَأْ وَارْتَقِ',
    en:     'It will be said to the reciter of the Quran: Recite and rise. Your level will be at the last verse you recite.',
    bm:     'Akan dikatakan kepada pembaca Al-Quran: Bacalah dan naiklah. Kedudukanmu setara dengan ayat terakhir yang kamu baca.',
    source: 'Abu Dawud 1464',
  },
  {
    arabic: 'إِنَّ الَّذِي لَيْسَ فِي جَوْفِهِ شَيْءٌ مِنَ الْقُرْآنِ كَالْبَيْتِ الْخَرِبِ',
    en:     'The heart that has no Quran in it is like a ruined house.',
    bm:     'Hati yang tiada Al-Quran di dalamnya bagaikan rumah yang roboh.',
    source: 'Tirmidhi 2913',
  },
  {
    arabic: 'أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ',
    en:     'Allah loves the deeds done consistently, even if they are few.',
    bm:     'Amalan yang paling dicintai Allah ialah yang dilakukan secara berterusan, walaupun sedikit.',
    source: 'Sahih al-Bukhari 6464',
  },
  {
    arabic: 'أَرْطِبُوا أَلْسِنَتَكُمْ بِذِكْرِ اللَّهِ',
    en:     'Make your tongues moist with the remembrance of Allah.',
    bm:     'Basahkan lidah kamu dengan zikrullah.',
    source: 'Tirmidhi 3375',
  },
  {
    arabic: 'مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ',
    en:     'Whoever reads a letter of Allah\'s Book will have a reward for it, multiplied by ten.',
    bm:     'Sesiapa yang membaca satu huruf dari Kitab Allah, baginya satu kebaikan, dan kebaikan itu digandakan sepuluh kali.',
    source: 'Tirmidhi 2910',
  },
  {
    arabic: 'لاَ حَسَدَ إِلاَّ فِي اثْنَتَيْنِ',
    en:     'Do not wish to be like anyone except one given the Quran who recites it throughout the night and day.',
    bm:     'Tidak boleh dengki melainkan dalam dua perkara — salah satunya kepada orang yang diberikan Al-Quran lalu membacanya siang dan malam.',
    source: 'Sahih al-Bukhari 5025',
  },
  {
    arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    en:     'Indeed with hardship comes ease.',
    bm:     'Sesungguhnya bersama kesukaran ada kemudahan.',
    source: 'Al-Quran 94:6',
  },
  {
    arabic: 'وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ',
    en:     'And We have certainly made the Quran easy for remembrance, so is there any who will remember?',
    bm:     'Dan sesungguhnya telah Kami mudahkan Al-Quran untuk peringatan, maka adakah orang yang mahu mengambil peringatan?',
    source: 'Al-Quran 54:17',
  },
  {
    arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ',
    en:     'So remember Me; I will remember you. Be grateful to Me, and do not deny Me.',
    bm:     'Maka ingatlah kamu kepada-Ku, nescaya Aku ingat kepada kamu. Bersyukurlah kepada-Ku dan janganlah kamu kufur.',
    source: 'Al-Quran 2:152',
  },
  {
    arabic: 'زَيِّنُوا الْقُرْآنَ بِأَصْوَاتِكُمْ',
    en:     'Beautify the Quran with your voices.',
    bm:     'Hiasilah Al-Quran dengan suara kamu.',
    source: 'Abu Dawud 1468',
  },
  {
    arabic: 'أَفْضَلُ عِبَادَةِ أُمَّتِي تِلاَوَةُ الْقُرْآنِ',
    en:     'The best worship of my Ummah is the recitation of the Quran.',
    bm:     'Ibadat terbaik umatku ialah membaca Al-Quran.',
    source: 'Bayhaqi',
  },
  {
    arabic: 'الْقُرْآنُ شَافِعٌ مُشَفَّعٌ',
    en:     'The Quran is an intercessor — an intercession that will be accepted.',
    bm:     'Al-Quran adalah pemberi syafaat yang syafaatnya diterima.',
    source: 'Ibn Hibban',
  },
  {
    arabic: 'عَلِّمُوا أَوْلاَدَكُمُ الْقُرْآنَ',
    en:     'Teach the Quran to your children, for it will be an intercessor for them on the Day of Resurrection.',
    bm:     'Ajarkanlah Al-Quran kepada anak-anak kamu, kerana ia akan memberi syafaat kepada mereka pada Hari Kiamat.',
    source: 'Tabarani',
  },
  {
    arabic: 'عَلَيْكُمْ مِنَ الأَعْمَالِ مَا تُطِيقُونَ',
    en:     'Take up righteous deeds only as much as you are able — the best deeds are consistent ones.',
    bm:     'Lakukanlah amalan sekadar yang mampu kamu — amalan terbaik ialah yang dilakukan secara berterusan.',
    source: 'Ibn Majah 4240',
  },
]

export function getTodayHadith(lang = 'en') {
  const dayOfYear = Math.floor(
    (new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000
  )
  const h = HADITHS_BILINGUAL[dayOfYear % HADITHS_BILINGUAL.length]
  return { arabic: h.arabic, text: h[lang], source: h.source }
}

export function getContextHadith(context, lang = 'en') {
  const map = {
    streak_broken:   HADITHS_BILINGUAL[8],
    backlog_warning: HADITHS_BILINGUAL[12],
    first_session:   HADITHS_BILINGUAL[0],
    milestone_7:     HADITHS_BILINGUAL[6],
    milestone_30:    HADITHS_BILINGUAL[5],
    milestone_100:   HADITHS_BILINGUAL[4],
  }
  const h = map[context] || HADITHS_BILINGUAL[dayOfYear % HADITHS_BILINGUAL.length]
  return { arabic: h.arabic, text: h[lang], source: h.source }
}
