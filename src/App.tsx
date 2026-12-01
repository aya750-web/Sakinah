import React, { useState } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './components/HomeScreen';
import { SalahScreen } from './components/SalahScreen';
import { DhikrScreen } from './components/DhikrScreen';
import { QuranScreen } from './components/QuranScreen';
import { QuranReaderModal } from './components/QuranReaderModal';
import { PrayerCircleModal } from './components/PrayerCircleModal';
import { INITIAL_COMMUNITY_PRAYERS } from './data/islamicData';
import { CommunityPrayer, ScreenType, SurahPathway } from './types';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenType>('home');
  const [salahCount, setSalahCount] = useState(23); // Matches Figma "23rd Salah"

  // Community prayer circle state
  const [communityPrayers, setCommunityPrayers] = useState<CommunityPrayer[]>(INITIAL_COMMUNITY_PRAYERS);
  const [isPrayerCircleOpen, setIsPrayerCircleOpen] = useState(false);

  // Quran reader modal state
  const [readingSurah, setReadingSurah] = useState<SurahPathway | null>(null);
  const [isReadingAudioPlaying, setIsReadingAudioPlaying] = useState(false);

  const handleAddCommunityPrayer = (author: string, content: string) => {
    const newPrayer: CommunityPrayer = {
      id: Date.now().toString(),
      author,
      location: 'Global Community',
      content,
      ameenCount: 1,
      hasSaidAmeen: true,
      timeAgo: 'Just now',
    };
    setCommunityPrayers([newPrayer, ...communityPrayers]);
  };

  const handleToggleAmeen = (id: string) => {
    setCommunityPrayers((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const nextSaid = !p.hasSaidAmeen;
          return {
            ...p,
            hasSaidAmeen: nextSaid,
            ameenCount: nextSaid ? p.ameenCount + 1 : Math.max(0, p.ameenCount - 1),
          };
        }
        return p;
      })
    );
  };

  return (
    <div className="min-h-screen bg-[#ECE6DA] flex justify-center selection:bg-emerald-200 selection:text-emerald-900">
      {/* Mobile Shell Container */}
      <main className="w-full max-w-md min-h-screen bg-[#F7F5EE] relative shadow-2xl flex flex-col border-x border-[#E2D8C6]">
        {/* Persistent App Header */}
        <Header
          activeScreen={activeScreen}
          onSelectScreen={setActiveScreen}
          salahCount={salahCount}
        />

        {/* Screen Content Views */}
        <div className="flex-1 overflow-y-auto">
          {activeScreen === 'home' && (
            <HomeScreen
              onNavigate={setActiveScreen}
              onOpenPrayerCircle={() => setIsPrayerCircleOpen(true)}
            />
          )}

          {activeScreen === 'salah' && (
            <SalahScreen
              salahCount={salahCount}
              onIncrementSalahCount={() => setSalahCount((c) => c + 1)}
            />
          )}

          {activeScreen === 'dhikr' && (
            <DhikrScreen />
          )}

          {activeScreen === 'quran' && (
            <QuranScreen
              onOpenReader={(surah) => setReadingSurah(surah)}
            />
          )}
        </div>

        {/* Bottom Navigation */}
        <BottomNav
          activeScreen={activeScreen}
          onChangeScreen={setActiveScreen}
        />

        {/* Modals */}
        <QuranReaderModal
          surah={readingSurah}
          onClose={() => {
            setReadingSurah(null);
            setIsReadingAudioPlaying(false);
          }}
          isPlayingAudio={isReadingAudioPlaying}
          onToggleAudio={() => setIsReadingAudioPlaying(!isReadingAudioPlaying)}
        />

        <PrayerCircleModal
          isOpen={isPrayerCircleOpen}
          onClose={() => setIsPrayerCircleOpen(false)}
          prayers={communityPrayers}
          onAddPrayer={handleAddCommunityPrayer}
          onToggleAmeen={handleToggleAmeen}
        />
      </main>
    </div>
  );
}
