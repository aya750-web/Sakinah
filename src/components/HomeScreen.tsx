import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, CheckCircle2, Circle, Lock, Share2, Bookmark, Users, ChevronRight, Sparkles } from 'lucide-react';
import { AYAH_OF_THE_DAY, INITIAL_PRAYERS, INITIAL_ROUTINE } from '../data/islamicData';
import { ScreenType, SpiritualRoutineItem } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: ScreenType) => void;
  onOpenPrayerCircle: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate, onOpenPrayerCircle }) => {
  const [isPlayingAdhan, setIsPlayingAdhan] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [copiedAyah, setCopiedAyah] = useState(false);
  const [isAyahBookmarked, setIsAyahBookmarked] = useState(false);
  const [routineItems, setRoutineItems] = useState<SpiritualRoutineItem[]>(INITIAL_ROUTINE);

  // Live countdown state for Dhuhr
  const [countdownMinutes, setCountdownMinutes] = useState(12);
  const [countdownSeconds, setCountdownSeconds] = useState(45);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdownSeconds((prevSec) => {
        if (prevSec > 0) return prevSec - 1;
        setCountdownMinutes((prevMin) => (prevMin > 0 ? prevMin - 1 : 59));
        return 59;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Synthetic or audio element for adhan
  useEffect(() => {
    let audio: HTMLAudioElement | null = null;
    if (isPlayingAdhan) {
      audio = new Audio('https://cdn.islamic.network/quran/audio/128/ar.alafasy/262.mp3');
      audio.volume = isMuted ? 0 : 0.7;
      audio.play().catch(() => {});
      audio.onended = () => setIsPlayingAdhan(false);
    }
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, [isPlayingAdhan, isMuted]);

  const toggleRoutine = (id: string) => {
    setRoutineItems((prev) =>
      prev.map((item) => {
        if (item.id === id && !item.locked) {
          return { ...item, completed: !item.completed };
        }
        return item;
      })
    );
  };

  const completedRoutineCount = routineItems.filter((i) => i.completed).length;
  const routinePercent = Math.round((completedRoutineCount / routineItems.length) * 100);

  const handleShareAyah = () => {
    navigator.clipboard.writeText(
      `"${AYAH_OF_THE_DAY.arabic}"\n\n"${AYAH_OF_THE_DAY.translation}" — ${AYAH_OF_THE_DAY.reference}`
    );
    setCopiedAyah(true);
    setTimeout(() => setCopiedAyah(false), 2000);
  };

  return (
    <div className="space-y-4 px-4 pb-24 animate-in fade-in duration-300">
      {/* Hero Card: Next Prayer */}
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#173831] via-[#1B3A36] to-[#112723] text-white p-5 shadow-lg border border-emerald-900/30">
        {/* Subtle Islamic geometric pattern overlay */}
        <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />
        <div className="absolute right-4 top-4 text-emerald-400/20 font-arabic text-6xl select-none pointer-events-none">
          الظهر
        </div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold tracking-wider text-[#C0DBD1] uppercase bg-white/10 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
              Next Prayer
            </span>
            <span className="text-xs text-[#9EC2B5] font-medium flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              12:45 PM
            </span>
          </div>

          <div className="my-2">
            <h2 className="text-3xl font-bold tracking-tight text-white flex items-baseline gap-2">
              Dhuhr <span className="text-lg font-normal text-[#C9DDD6]">in {countdownMinutes}m {countdownSeconds}s</span>
            </h2>
            <p className="text-xs text-[#9EC2B5] mt-1 flex items-center gap-1.5">
              <span>Adhan recitation by Mishary Rashid</span>
            </p>
          </div>

          {/* Audio & Quick Controls */}
          <div className="flex items-center justify-between pt-3 mt-2 border-t border-white/10">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlayingAdhan(!isPlayingAdhan)}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5B884] text-[#1B3A36] text-xs font-bold hover:bg-[#F2CCA0] transition-colors shadow-sm"
              >
                {isPlayingAdhan ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" />
                    <span>Pause Adhan</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    <span>Play Adhan</span>
                  </>
                )}
              </button>
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 transition-colors"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </div>

            <button
              onClick={() => onNavigate('salah')}
              className="text-xs text-[#E3D4B6] hover:text-white flex items-center gap-1 font-medium transition-colors"
            >
              <span>Full Schedule</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Today's Schedule Quick Timeline */}
      <div className="bg-white rounded-3xl p-4 border border-[#ECE5DA] shadow-xs">
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-xs font-bold text-[#17332C] uppercase tracking-wider">Today's Schedule</h3>
          <span className="text-[11px] text-[#71857E]">ISNA Calculation</span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
          {INITIAL_PRAYERS.map((prayer) => {
            const isNext = prayer.id === 'dhuhr';
            return (
              <div
                key={prayer.id}
                className={`py-2 px-1 rounded-2xl transition-all ${
                  isNext
                    ? 'bg-[#17332C] text-white shadow-xs scale-102 ring-2 ring-[#D4A373]'
                    : 'bg-[#F9F7F2] text-[#2C423B] border border-[#EDE7DC]'
                }`}
              >
                <p className={`text-[10px] font-semibold ${isNext ? 'text-[#D4A373]' : 'text-[#6D8078]'}`}>
                  {prayer.name}
                </p>
                <p className={`text-xs font-bold my-0.5 ${isNext ? 'text-white' : 'text-[#1B352B]'}`}>
                  {prayer.time.replace(' AM', '').replace(' PM', '')}
                </p>
                <p className={`text-[9px] font-arabic ${isNext ? 'text-emerald-200' : 'text-[#879991]'}`}>
                  {prayer.arabic}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ayah of the Day Card */}
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-b from-[#FFFDF9] to-[#F5EFE4] p-5 border border-[#E8DFC9] shadow-xs">
        {/* Soft decorative background tint */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200/20 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span className="text-xs font-bold tracking-wider text-[#8A5A2B] uppercase">
              Ayah of the Day
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#7A6B56] bg-amber-100/70 px-2 py-0.5 rounded-full">
            {AYAH_OF_THE_DAY.reference}
          </span>
        </div>

        {/* Arabic Calligraphy */}
        <div className="my-3 text-center py-2">
          <p className="font-arabic text-2xl sm:text-3xl text-[#17332C] leading-loose">
            {AYAH_OF_THE_DAY.arabic}
          </p>
        </div>

        {/* English Translation */}
        <p className="text-xs sm:text-sm text-[#3E4E47] italic text-center leading-relaxed mb-4 px-2">
          "{AYAH_OF_THE_DAY.translation}"
        </p>

        {/* Action bar */}
        <div className="flex items-center justify-between pt-3 border-t border-[#EAE1D1] text-xs">
          <button
            onClick={() => onNavigate('quran')}
            className="text-[#17332C] font-semibold hover:underline flex items-center gap-1"
          >
            <span>Explore Quran</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAyahBookmarked(!isAyahBookmarked)}
              className={`p-1.5 rounded-lg border transition-colors ${
                isAyahBookmarked
                  ? 'bg-amber-100 border-amber-300 text-amber-800'
                  : 'bg-white border-[#DDD4C4] text-[#615243] hover:bg-stone-50'
              }`}
              title="Bookmark Ayah"
            >
              <Bookmark className={`w-3.5 h-3.5 ${isAyahBookmarked ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={handleShareAyah}
              className="p-1.5 rounded-lg bg-white border border-[#DDD4C4] text-[#615243] hover:bg-stone-50 transition-colors"
              title="Copy Ayah"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
            {copiedAyah && <span className="text-[11px] text-emerald-700 font-medium">Copied!</span>}
          </div>
        </div>
      </div>

      {/* Spiritual Routine Tracker */}
      <div className="bg-white rounded-3xl p-5 border border-[#ECE5DA] shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-bold text-[#17332C]">Spiritual Routine</h3>
            <p className="text-xs text-[#6F827B]">Daily mindfulness & devotion</p>
          </div>
          <div className="text-right">
            <span className="text-sm font-bold text-[#17332C]">{routinePercent}%</span>
            <p className="text-[10px] text-[#7A8C85]">completed</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-[#F0EAE0] rounded-full overflow-hidden mb-4">
          <div
            className="h-full bg-linear-to-r from-[#1B3A36] to-emerald-600 rounded-full transition-all duration-500"
            style={{ width: `${routinePercent}%` }}
          />
        </div>

        {/* Routine Items List */}
        <div className="space-y-2.5">
          {routineItems.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleRoutine(item.id)}
              className={`flex items-center justify-between p-3 rounded-2xl transition-all cursor-pointer border ${
                item.completed
                  ? 'bg-emerald-50/60 border-emerald-200/80 text-[#17332C]'
                  : item.locked
                  ? 'bg-[#F9F7F3] border-[#EDE6DC] text-[#869690] cursor-not-allowed'
                  : 'bg-[#FAF8F3] border-[#EAE3D6] hover:border-[#D9CFBE] text-[#243B33]'
              }`}
            >
              <div className="flex items-center gap-3">
                {item.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-100" />
                ) : item.locked ? (
                  <Lock className="w-4 h-4 text-[#9FABA6]" />
                ) : (
                  <Circle className="w-4 h-4 text-[#8C9E97]" />
                )}
                <div>
                  <p className={`text-xs font-semibold ${item.completed ? 'line-through text-emerald-900/60' : ''}`}>
                    {item.title}
                  </p>
                  <p className="text-[10px] text-[#7D8F88]">{item.timeframe}</p>
                </div>
              </div>
              <span className="text-xs font-arabic text-[#879991]">{item.arabicTitle}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Prayer Circle Community Banner */}
      <div className="rounded-3xl bg-linear-to-r from-[#204238] to-[#152B24] p-4 text-white flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-amber-300">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">Prayer Circle</h4>
            <p className="text-[11px] text-[#A2C7BA]">10k+ brothers & sisters united</p>
          </div>
        </div>

        <button
          onClick={onOpenPrayerCircle}
          className="px-3 py-1.5 rounded-full bg-[#E5B884] text-[#17332C] text-xs font-bold hover:bg-[#F0C898] transition-colors shadow-xs"
        >
          Join Circle
        </button>
      </div>
    </div>
  );
};
