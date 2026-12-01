import { DuaItem, PrayerTime, SpiritualRoutineItem, SurahPathway, PersonalDua, CommunityPrayer } from '../types';

export const INITIAL_PRAYERS: PrayerTime[] = [
  {
    id: 'fajr',
    name: 'Fajr',
    arabic: 'الفجر',
    time: '05:42 AM',
    timestamp: new Date(),
    status: 'completed',
    isCompleted: true,
  },
  {
    id: 'sunrise',
    name: 'Sunrise',
    arabic: 'الشروق',
    time: '07:18 AM',
    timestamp: new Date(),
    status: 'completed',
    isCompleted: true,
  },
  {
    id: 'dhuhr',
    name: 'Dhuhr',
    arabic: 'الظهر',
    time: '12:45 PM',
    timestamp: new Date(),
    status: 'current',
    isCompleted: false,
  },
  {
    id: 'asr',
    name: 'Asr',
    arabic: 'العصر',
    time: '03:31 PM',
    timestamp: new Date(),
    status: 'upcoming',
    isCompleted: false,
  },
  {
    id: 'maghrib',
    name: 'Maghrib',
    arabic: 'المغرب',
    time: '06:52 PM',
    timestamp: new Date(),
    status: 'upcoming',
    isCompleted: false,
  },
  {
    id: 'isha',
    name: 'Isha',
    arabic: 'العشاء',
    time: '07:22 PM',
    timestamp: new Date(),
    status: 'upcoming',
    isCompleted: false,
  },
];

export const INITIAL_ROUTINE: SpiritualRoutineItem[] = [
  {
    id: '1',
    title: 'Morning Adhkar',
    arabicTitle: 'أذكار الصباح',
    timeframe: 'Fajr to Sunrise',
    completed: true,
    locked: false,
  },
  {
    id: '2',
    title: 'Midday Quran Reading',
    arabicTitle: 'تلاوة القرآن',
    timeframe: 'After Dhuhr (Surah Al-Kahf)',
    completed: false,
    locked: false,
  },
  {
    id: '3',
    title: 'Evening Dua & Tahajjud',
    arabicTitle: 'أذكار المساء وقيام الليل',
    timeframe: 'Maghrib to Night',
    completed: false,
    locked: true,
  },
];

export const AYAH_OF_THE_DAY = {
  surahName: 'Ash-Sharh',
  surahNumber: 94,
  ayahNumber: '5-6',
  arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
  translation: 'For indeed, with hardship [will be] ease. Indeed, with hardship [will be] ease.',
  reference: 'Surah Ash-Sharh (94:5-6)',
  tafsir: 'A comforting divine promise that no matter what trial or difficulty you face, relief and ease are already accompanying it.',
};

export const TASBIH_OPTIONS = [
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: 'Subhan Allah',
    meaning: 'Glory be to Allah',
    targetCount: 33,
  },
  {
    id: 'alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    meaning: 'All praise is due to Allah',
    targetCount: 33,
  },
  {
    id: 'allahuakbar',
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    meaning: 'Allah is the Greatest',
    targetCount: 33,
  },
  {
    id: 'astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    transliteration: 'Astaghfirullah',
    meaning: 'I seek forgiveness from Allah',
    targetCount: 100,
  },
  {
    id: 'lailahaillallah',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ',
    transliteration: 'La ilaha illallah',
    meaning: 'There is no deity worthy of worship except Allah',
    targetCount: 100,
  },
  {
    id: 'salawat',
    arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ',
    transliteration: 'Allahumma Salli Ala Muhammad',
    meaning: 'O Allah, send blessings upon Muhammad',
    targetCount: 100,
  },
];

export const VIRTUE_OF_REMEMBRANCE = {
  quote: "The Messenger of Allah (ﷺ) said: 'Two words that are light on the tongue, heavy on the scale, loved by the Most Merciful: Subhan Allah wa bihamdihi, Subhan Allah al-Adheem.'",
  arabicHadith: 'كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ ثَقِيلَتَانِ فِي الْمِيزَانِ حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ',
  reference: 'Sahih al-Bukhari 6406',
};

export const DAILY_QURAN_PATHWAYS: SurahPathway[] = [
  {
    id: 67,
    name: 'Al-Mulk',
    arabicName: 'الملك',
    ayahCount: 30,
    revelationType: 'Meccan',
    audioUrl: 'https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/67.mp3',
    verses: [
      {
        number: 1,
        arabic: 'تَبَٰرَكَ ٱلَّذِى بِيَدِهِ ٱلْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَىْءٍۢ قَدِيرٌ',
        transliteration: 'Tabāraka-lladhī biyadihi-l-mulku wahuwa \'alā kulli shay\'in qadīr',
        english: 'Blessed is He in whose hand is dominion, and He is over all things competent.',
      },
      {
        number: 2,
        arabic: 'ٱلَّذِى خَلَقَ ٱلْمَوْتَ وَٱلْحَيَوٰةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًۭا ۚ وَهُوَ ٱلْعَزِيزُ ٱلْغَفُورُ',
        transliteration: 'Alladhī khalaqa-l-mawta wal-ḥayāta liyabluwakum ayyukum aḥsanu \'amalā',
        english: 'He who created death and life to test you as to which of you is best in deed - and He is the Exalted in Might, the Forgiving.',
      },
      {
        number: 3,
        arabic: 'ٱلَّذِى خَلَقَ سَبْعَ سَمَـٰوَٰتٍۢ طِبَاقًۭا ۖ مَّا تَرَىٰ فِى خَلْقِ ٱلرَّحْمَـٰنِ مِن تَفَـٰوُتٍۢ',
        transliteration: 'Alladhī khalaqa sab\'a samāwātin ṭibāqan...',
        english: 'He who created seven heavens in layers. You see no inconsistency in the creation of the Most Merciful.',
      },
    ],
  },
  {
    id: 36,
    name: 'Ya-Sin',
    arabicName: 'يس',
    ayahCount: 83,
    revelationType: 'Meccan',
    audioUrl: 'https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/36.mp3',
    verses: [
      {
        number: 1,
        arabic: 'يسٓ',
        transliteration: 'Yā-Sīn',
        english: 'Ya, Seen.',
      },
      {
        number: 2,
        arabic: 'وَٱلْقُرْءَانِ ٱلْحَكِيمِ',
        transliteration: 'Wal-Qur\'āni-l-ḥakīm',
        english: 'By the wise Qur\'an.',
      },
      {
        number: 3,
        arabic: 'إِنَّكَ لَمِنَ ٱلْمُرْسَلِينَ',
        transliteration: 'Innaka lamina-l-mursalīn',
        english: 'Indeed, you are from among the messengers.',
      },
      {
        number: 4,
        arabic: 'عَلَىٰ صِرَٰطٍۢ مُّسْتَقِيمٍۢ',
        transliteration: '\'Alā ṣirāṭim-mustaqīm',
        english: 'On a straight path.',
      },
    ],
  },
  {
    id: 55,
    name: 'Ar-Rahman',
    arabicName: 'الرحمن',
    ayahCount: 78,
    revelationType: 'Medinan',
    audioUrl: 'https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/55.mp3',
    verses: [
      {
        number: 1,
        arabic: 'ٱلرَّحْمَـٰنُ',
        transliteration: 'Ar-Raḥmān',
        english: 'The Most Merciful.',
      },
      {
        number: 2,
        arabic: 'عَلَّمَ ٱلْقُرْءَانَ',
        transliteration: '\'Allama-l-Qur\'ān',
        english: 'Taught the Qur\'an,',
      },
      {
        number: 3,
        arabic: 'خَلَقَ ٱلْإِنسَـٰنَ',
        transliteration: 'Khalaqa-l-insān',
        english: 'Created man,',
      },
      {
        number: 4,
        arabic: 'عَلَّمَهُ ٱلْبَيَانَ',
        transliteration: '\'Allamahu-l-bayān',
        english: 'Taught him articulate speech.',
      },
    ],
  },
  {
    id: 2,
    name: 'Ayat al-Kursi',
    arabicName: 'آية الكرسي',
    ayahCount: 1,
    revelationType: 'Medinan',
    audioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/262.mp3',
    verses: [
      {
        number: 255,
        arabic: 'ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌۭ وَلَا نَوْمٌۭ ۚ لَّهُۥ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ',
        transliteration: 'Allāhu lā ilāha illā Huwa-l-Ḥayyu-l-Qayyūm...',
        english: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth.',
      },
    ],
  },
  {
    id: 18,
    name: 'Al-Kahf',
    arabicName: 'الكهف',
    ayahCount: 110,
    revelationType: 'Meccan',
    audioUrl: 'https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/18.mp3',
    verses: [
      {
        number: 1,
        arabic: 'ٱلْحَمْدُ لِلَّهِ ٱلَّذِىٓ أَنزَلَ عَلَىٰ عَبْدِهِ ٱلْكِتَـٰبَ وَلَمْ يَجْعَل لَّهُۥ عِوَجَاۜ',
        transliteration: 'Alḥamdu lillāhillaḏī anzala \'alā \'abdihil kitāba...',
        english: 'All praise is due to Allah, who has sent down upon His Servant the Book and has not made therein any deviance.',
      },
    ],
  },
];

export const FORTRESS_DUAS: DuaItem[] = [
  {
    id: 'ease-in-affairs',
    title: 'Dua for Ease in Affairs',
    category: 'Anxiety & Grief',
    arabic: 'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا',
    transliteration: 'Allahumma la sahla illa ma ja\'altahu sahla, wa anta taj\'alul-hazna idha shi\'ta sahla.',
    translation: 'O Allah, there is no ease except in that which You have made easy, and You make the difficulty easy if You will.',
    reference: 'Sahih Ibn Hibban 974',
    isBookmarked: true,
  },
  {
    id: 'dua-for-light',
    title: 'Dua for Light (An-Noor)',
    category: 'Morning & Evening',
    arabic: 'اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي لِسَانِي نُورًا، وَفِي سَمْعِي نُورًا، وَفِي بَصَرِي نُورًا، وَمِنْ فَوْقِي نُورًا، وَمِنْ تَحْتِي نُورًا، وَعَنْ يَمِينِي نُورًا، وَعَنْ شِمَالِي نُورًا',
    transliteration: 'Allahumma-j\'al fi qalbi nura, wa fi lisani nura, wa fi sam\'i nura, wa fi basari nura...',
    translation: 'O Allah, place within my heart light, and upon my tongue light, and within my ears light, and within my eyes light, and above me light, and beneath me light, and on my right light, and on my left light.',
    reference: 'Sahih al-Bukhari 6316',
    isBookmarked: false,
  },
  {
    id: 'protection-harm',
    title: 'Dua for Total Protection',
    category: 'Protection',
    arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration: 'Bismillahil-ladhi la yadurru ma\'asmihi shay\'un fil-ardi wa la fis-sama\'i wa huwas-Sami\'ul-\'Alim.',
    translation: 'In the Name of Allah with Whose Name nothing can cause harm in the earth nor in the heavens, and He is the All-Hearing, the All-Knowing.',
    reference: 'Sunan Abi Dawud 5088',
    isBookmarked: false,
  },
  {
    id: 'anxiety-relief',
    title: 'Relief from Anxiety & Sadness',
    category: 'Anxiety & Grief',
    arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ',
    transliteration: 'Allahumma inni a\'udhu bika minal-hammi wal-hazani, wal-\'ajzi wal-kasali...',
    translation: 'O Allah, I seek refuge in You from grief and sadness, from weakness and laziness, from miserliness and cowardice, from being overcome by debt and overpowered by others.',
    reference: 'Sahih al-Bukhari 2893',
    isBookmarked: true,
  },
  {
    id: 'gratitude-sayyid',
    title: 'Sayyidul Istighfar (Best Prayer for Forgiveness)',
    category: 'Morning & Evening',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ',
    transliteration: 'Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana \'abduka...',
    translation: 'O Allah, You are my Lord, none has the right to be worshipped but You. You created me and I am Your servant, and I abide to Your covenant and promise as best I can.',
    reference: 'Sahih al-Bukhari 6306',
    isBookmarked: false,
  },
];

export const INITIAL_PERSONAL_DUAS: PersonalDua[] = [
  {
    id: '1',
    title: 'Parental Health & Longevity',
    category: 'Family',
    date: 'Today',
    answered: false,
  },
  {
    id: '2',
    title: 'Relief for the Global Ummah',
    category: 'Ummah',
    date: 'Yesterday',
    answered: false,
  },
  {
    id: '3',
    title: 'Steadfastness in Fajr at the Mosque',
    category: 'Spiritual',
    date: 'Sep 12',
    answered: false,
  },
];

export const INITIAL_COMMUNITY_PRAYERS: CommunityPrayer[] = [
  {
    id: '1',
    author: 'Tariq A.',
    location: 'London, UK',
    content: 'Please make dua for my grandmother who is currently undergoing emergency surgery. May Allah grant her complete shifa.',
    ameenCount: 248,
    hasSaidAmeen: false,
    timeAgo: '18m ago',
  },
  {
    id: '2',
    author: 'Maryam S.',
    location: 'Toronto, Canada',
    content: 'Asking for duas for barakah in my studies and clarity of heart during difficult decisions.',
    ameenCount: 182,
    hasSaidAmeen: true,
    timeAgo: '45m ago',
  },
  {
    id: '3',
    author: 'Zayd K.',
    location: 'Istanbul, Turkey',
    content: 'May Allah grant peace, patience, and victory to all oppressed brothers and sisters around the globe.',
    ameenCount: 512,
    hasSaidAmeen: false,
    timeAgo: '2h ago',
  },
];
