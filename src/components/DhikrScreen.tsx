import React, { useState } from 'react';
import { RotateCcw, Share2, Sparkles, Volume2, VolumeX, Check, Flame, Award, Heart } from 'lucide-react';
import { TASBIH_OPTIONS, VIRTUE_OF_REMEMBRANCE } from '../data/islamicData';
import { playCompletionChime, playTasbihClickSound } from '../utils/audio';

export const DhikrScreen: React.FC = () => {
  const [selectedDhikrId, setSelectedDhikrId] = useState('subhanallah');
  const [count, setCount] = useState(28); // Matches Figma 28 / 33 default
  const [targetCount, setTargetCount] = useState(33);
  const [totalToday, setTotalToday] = useState(852); // Verbatim from Figma
  const [streakDays, setStreakDays] = useState(21); // Verbatim from Figma
  const [lifetimeTotal, setLifetimeTotal] = useState(14250); // Verbatim from Figma
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [copiedHadith, setCopiedHadith] = useState(false);
  const [isTapped, setIsTapped] = useState(false);

  const activeDhikr = TASBIH_OPTIONS.find((d) => d.id === selectedDhikrId) || TASBIH_OPTIONS[0];

  const handleIncrement = () => {
    if (soundEnabled) {
      playTasbihClickSound();
    }
    setIsTapped(true);
    setTimeout(() => setIsTapped(false), 150);

    const nextCount = count + 1;
    if (nextCount >= targetCount) {
      playCompletionChime();
      setCount(0);
    } else {
      setCount(nextCount);
    }

    setTotalToday((prev) => prev + 1);
    setLifetimeTotal((prev) => prev + 1);
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCount(0);
  };

  const handleCopyHadith = () => {
    navigator.clipboard.writeText(
      `${VIRTUE_OF_REMEMBRANCE.arabicHadith}\n\n${VIRTUE_OF_REMEMBRANCE.quote} — ${VIRTUE_OF_REMEMBRANCE.reference}`
    );
    setCopiedHadith(true);
    setTimeout(() => setCopiedHadith(false), 2000);
  };

  // SVG circular progress calculation
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const progressPercent = Math.min(count / targetCount, 1);
  const strokeDashoffset = circumference - progressPercent * circumference;

  return (
    <div className="space-y-4 px-4 pb-24 animate-in fade-in duration-300">
      {/* Dhikr Selector Horizontal Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {TASBIH_OPTIONS.map((dhikr) => {
          const isSelected = dhikr.id === selectedDhikrId;
          return (
            <button
              key={dhikr.id}
              onClick={() => {
                setSelectedDhikrId(dhikr.id);
                setTargetCount(dhikr.targetCount);
                setCount(0);
              }}
              className={`px-3.5 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-[#17332C] text-white shadow-xs ring-2 ring-[#D4A373]'
                  : 'bg-white border border-[#E7E0D3] text-[#364942] hover:bg-[#F9F7F2]'
              }`}
            >
              <span>{dhikr.transliteration}</span>
              <span className="font-arabic text-[11px] opacity-80">{dhikr.arabic}</span>
            </button>
          );
        })}
      </div>

      {/* Main Digital Tasbih Counter Card */}
      <div className="rounded-3xl bg-linear-to-b from-[#183931] via-[#1B3A36] to-[#122923] text-white p-6 shadow-lg border border-emerald-900/30 flex flex-col items-center justify-center relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top bar controls within card */}
        <div className="w-full flex items-center justify-between mb-4 z-10">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#D4A373]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#C0DBD1]">
              Digital Tasbih
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 transition-colors"
              title={soundEnabled ? 'Mute click sound' : 'Unmute click sound'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              onClick={handleReset}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 transition-colors"
              title="Reset Counter"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Active Phrase Typography */}
        <div className="text-center my-2 z-10">
          <p className="font-arabic text-3xl sm:text-4xl text-[#F7E7CE] leading-relaxed select-none">
            {activeDhikr.arabic}
          </p>
          <p className="text-sm font-semibold text-white mt-1 select-none">
            {activeDhikr.transliteration}
          </p>
          <p className="text-xs text-[#9FC4B6] select-none">
            {activeDhikr.meaning}
          </p>
        </div>

        {/* Big Tap Area with Circular SVG Counter Ring */}
        <div
          onClick={handleIncrement}
          className={`relative my-6 cursor-pointer select-none transition-transform active:scale-95 duration-100 ${
            isTapped ? 'scale-98' : ''
          }`}
        >
          <svg className="w-52 h-52 transform -rotate-90">
            {/* Background ring */}
            <circle
              cx="104"
              cy="104"
              r={radius}
              stroke="currentColor"
              strokeWidth="10"
              className="text-white/10"
              fill="transparent"
            />
            {/* Progress ring */}
            <circle
              cx="104"
              cy="104"
              r={radius}
              stroke="#D4A373"
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-200"
              fill="transparent"
            />
          </svg>

          {/* Inner Tap Button */}
          <div className="absolute inset-0 m-auto w-36 h-36 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex flex-col items-center justify-center text-center shadow-inner hover:bg-white/15 transition-all">
            <span className="text-4xl font-extrabold tracking-tight text-white">
              {count}
            </span>
            <span className="text-xs font-semibold text-[#D4A373] mt-0.5">
              / {targetCount}
            </span>
            <span className="text-[10px] text-[#A6C9BC] uppercase tracking-wider mt-1">
              Tap to Count
            </span>
          </div>
        </div>

        {/* Quick Target Selector */}
        <div className="flex items-center gap-2 z-10">
          {[33, 99, 100].map((num) => (
            <button
              key={num}
              onClick={(e) => {
                e.stopPropagation();
                setTargetCount(num);
                setCount(0);
              }}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                targetCount === num
                  ? 'bg-[#D4A373] text-[#17332C]'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              Goal: {num}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Row: 852 (Total), 21 Days (Streak), 14,250 (Lifetime) */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl p-3.5 border border-[#ECE4D8] shadow-xs text-center">
          <div className="w-7 h-7 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <p className="text-lg font-bold text-[#17332C]">{totalToday}</p>
          <p className="text-[11px] text-[#71857D] font-medium">Total Today</p>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-[#ECE4D8] shadow-xs text-center">
          <div className="w-7 h-7 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center mx-auto mb-1.5">
            <Flame className="w-3.5 h-3.5" />
          </div>
          <p className="text-lg font-bold text-[#17332C]">{streakDays} Days</p>
          <p className="text-[11px] text-[#71857D] font-medium">Active Streak</p>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-[#ECE4D8] shadow-xs text-center">
          <div className="w-7 h-7 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center mx-auto mb-1.5">
            <Award className="w-3.5 h-3.5" />
          </div>
          <p className="text-lg font-bold text-[#17332C]">{lifetimeTotal.toLocaleString()}</p>
          <p className="text-[11px] text-[#71857D] font-medium">Lifetime</p>
        </div>
      </div>

      {/* Today's Remembrance Cadence (Figma Horizontal circles) */}
      <div className="bg-white rounded-3xl p-5 border border-[#ECE5DA] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#17332C]">
            Today's Remembrance Cadence
          </h3>
          <span className="text-[11px] text-[#71857D]">3 of 4 Completed</span>
        </div>

        <div className="grid grid-cols-4 gap-2 pt-1">
          {[
            { label: 'Fajr', done: true },
            { label: 'Dhuhr', done: true },
            { label: 'Asr', done: true },
            { label: 'Maghrib', done: false },
          ].map((cadence, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xs font-bold transition-all ${
                  cadence.done
                    ? 'bg-[#17332C] text-amber-200 ring-2 ring-emerald-500/20 shadow-xs'
                    : 'bg-[#F4EFE6] text-[#86968F] border border-[#E7DFD2]'
                }`}
              >
                {cadence.done ? <Check className="w-5 h-5 stroke-[2.5]" /> : idx + 1}
              </div>
              <span className={`text-[11px] font-medium ${cadence.done ? 'text-[#17332C]' : 'text-[#879991]'}`}>
                {cadence.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Virtue of Remembrance Card (Verbatim Hadith) */}
      <div className="bg-linear-to-b from-[#FFFDF9] to-[#F7EFE2] rounded-3xl p-5 border border-[#E8DFC9] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-amber-700" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7C552A]">
              Virtue of Remembrance
            </h4>
          </div>
          <span className="text-[11px] text-[#8C765C] font-semibold bg-amber-100/60 px-2 py-0.5 rounded-full">
            {VIRTUE_OF_REMEMBRANCE.reference}
          </span>
        </div>

        {/* Hadith Arabic Text */}
        <p className="font-arabic text-lg text-[#17332C] leading-loose text-center py-1">
          {VIRTUE_OF_REMEMBRANCE.arabicHadith}
        </p>

        {/* Hadith Translation */}
        <p className="text-xs sm:text-sm text-[#384841] italic leading-relaxed text-center">
          {VIRTUE_OF_REMEMBRANCE.quote}
        </p>

        <div className="pt-2 flex justify-end border-t border-[#EAE0D0]">
          <button
            onClick={handleCopyHadith}
            className="text-xs font-semibold text-[#17332C] hover:underline flex items-center gap-1.5"
          >
            {copiedHadith ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Copied to Clipboard</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Hadith</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
