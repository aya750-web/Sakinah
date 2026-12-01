export type ScreenType = 'home' | 'salah' | 'dhikr' | 'quran';

export interface PrayerTime {
  id: string;
  name: string;
  arabic: string;
  time: string;
  timestamp: Date;
  status: 'completed' | 'current' | 'upcoming';
  isCompleted: boolean;
}

export interface SpiritualRoutineItem {
  id: string;
  title: string;
  timeframe: string;
  arabicTitle?: string;
  completed: boolean;
  locked?: boolean;
}

export interface DhikrItem {
  id: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  targetCount: number;
  count: number;
}

export interface SurahPathway {
  id: number;
  name: string;
  arabicName: string;
  ayahCount: number;
  revelationType: 'Meccan' | 'Medinan';
  audioUrl?: string;
  verses: Array<{
    number: number;
    arabic: string;
    english: string;
    transliteration?: string;
  }>;
}

export interface DuaItem {
  id: string;
  title: string;
  category: 'Morning & Evening' | 'Anxiety & Grief' | 'Protection' | 'Gratitude' | 'General';
  arabic: string;
  transliteration: string;
  translation: string;
  reference: string;
  isBookmarked?: boolean;
}

export interface PersonalDua {
  id: string;
  title: string;
  category: string;
  date: string;
  answered?: boolean;
}

export interface CommunityPrayer {
  id: string;
  author: string;
  location: string;
  content: string;
  ameenCount: number;
  hasSaidAmeen: boolean;
  timeAgo: string;
}
