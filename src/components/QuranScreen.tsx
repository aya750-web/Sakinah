import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Shuffle, Repeat, Bookmark, Volume2, BookOpen, ChevronRight, Plus, Check, Heart, Trash2 } from 'lucide-react';
import { DAILY_QURAN_PATHWAYS, FORTRESS_DUAS, INITIAL_PERSONAL_DUAS } from '../data/islamicData';
import { DuaItem, PersonalDua, SurahPathway } from '../types';

interface QuranScreenProps {
  onOpenReader: (surah: SurahPathway) => void;
}

export const QuranScreen: React.FC<QuranScreenProps> = ({ onOpenReader }) => {
  // Audio player state
  const [selectedSurah, setSelectedSurah] = useState<SurahPathway>(
    DAILY_QURAN_PATHWAYS.find((s) => s.id === 18) || DAILY_QURAN_PATHWAYS[0]
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(74); // 01:14
  const [duration, setDuration] = useState(482); // 08:02
  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Dua category pill
  const [selectedCategory, setSelectedCategory] = useState<'Morning & Evening' | 'Anxiety & Grief'>('Morning & Evening');
  const [bookmarkedDuaIds, setBookmarkedDuaIds] = useState<string[]>(['ease-in-affairs', 'anxiety-relief']);

  // Personal Dua notebook state
  const [personalDuas, setPersonalDuas] = useState<PersonalDua[]>(INITIAL_PERSONAL_DUAS);
  const [newDuaText, setNewDuaText] = useState('');
  const [isAddingPersonalDua, setIsAddingPersonalDua] = useState(false);

  // Initialize and handle audio playback
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(selectedSurah.audioUrl || DAILY_QURAN_PATHWAYS[0].audioUrl);
    } else if (audioRef.current.src !== selectedSurah.audioUrl) {
      audioRef.current.src = selectedSurah.audioUrl || '';
    }

    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      if (audio) {
        setCurrentTime(Math.floor(audio.currentTime));
      }
    };
    const handleLoadedMetadata = () => {
      if (audio && audio.duration) {
        setDuration(Math.floor(audio.duration));
      }
    };
    const handleEnded = () => {
      if (isRepeat && audio) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else {
        setIsPlaying(false);
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [selectedSurah, isRepeat]);

  const togglePlayAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {
        // Fallback simulate play for preview if external audio blocked
        setIsPlaying(true);
      });
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const toggleBookmark = (id: string) => {
    setBookmarkedDuaIds((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  const handleAddPersonalDua = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDuaText.trim()) return;
    const newEntry: PersonalDua = {
      id: Date.now().toString(),
      title: newDuaText.trim(),
      category: 'Heartfelt',
      date: 'Just now',
      answered: false,
    };
    setPersonalDuas([newEntry, ...personalDuas]);
    setNewDuaText('');
    setIsAddingPersonalDua(false);
  };

  const toggleDuaAnswered = (id: string) => {
    setPersonalDuas((prev) =>
      prev.map((d) => (d.id === id ? { ...d, answered: !d.answered } : d))
    );
  };

  const deletePersonalDua = (id: string) => {
    setPersonalDuas((prev) => prev.filter((d) => d.id !== id));
  };

  const filteredDuas = FORTRESS_DUAS.filter(
    (dua) => dua.category === selectedCategory || (selectedCategory === 'Anxiety & Grief' && dua.category === 'Protection')
  );

  return (
    <div className="space-y-4 px-4 pb-28 animate-in fade-in duration-300">
      {/* Audio Player Card (Surah Al-Kahf - Mishary Rashid) */}
      <div className="rounded-3xl bg-linear-to-b from-[#183931] via-[#1B3A36] to-[#132A24] text-white p-5 shadow-lg border border-emerald-900/30">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4A373] bg-white/10 px-2.5 py-0.5 rounded-full">
            Quran Recitation
          </span>
          <div className="flex items-center gap-1.5 text-xs text-[#9EC2B5]">
            <Volume2 className="w-3.5 h-3.5" />
            <span>High Fidelity 128kbps</span>
          </div>
        </div>

        {/* Track info */}
        <div className="flex items-center justify-between my-2">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white">
              Surah {selectedSurah.name}
            </h2>
            <p className="text-xs text-[#A1C5B7]">
              Mishary Rashid Alafasy • {selectedSurah.revelationType}
            </p>
          </div>
          <span className="font-arabic text-3xl text-amber-200">
            {selectedSurah.arabicName}
          </span>
        </div>

        {/* Progress scrub bar */}
        <div className="mt-4 mb-2">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#D4A373]"
          />
          <div className="flex justify-between text-[11px] text-[#90B5A7] mt-1">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Audio Controls */}
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={() => setIsShuffle(!isShuffle)}
            className={`p-2 rounded-full transition-colors ${
              isShuffle ? 'text-amber-300 bg-white/10' : 'text-white/60 hover:text-white'
            }`}
            title="Shuffle"
          >
            <Shuffle className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                const idx = DAILY_QURAN_PATHWAYS.findIndex((s) => s.id === selectedSurah.id);
                const prev = DAILY_QURAN_PATHWAYS[(idx - 1 + DAILY_QURAN_PATHWAYS.length) % DAILY_QURAN_PATHWAYS.length];
                setSelectedSurah(prev);
              }}
              className="text-white/80 hover:text-white text-xs font-semibold px-2 py-1"
            >
              Prev
            </button>

            <button
              onClick={togglePlayAudio}
              className="w-12 h-12 rounded-full bg-[#E5B884] text-[#17332C] flex items-center justify-center hover:bg-[#F2CCA0] transition-colors shadow-md"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current ml-0.5" />
              )}
            </button>

            <button
              onClick={() => {
                const idx = DAILY_QURAN_PATHWAYS.findIndex((s) => s.id === selectedSurah.id);
                const next = DAILY_QURAN_PATHWAYS[(idx + 1) % DAILY_QURAN_PATHWAYS.length];
                setSelectedSurah(next);
              }}
              className="text-white/80 hover:text-white text-xs font-semibold px-2 py-1"
            >
              Next
            </button>
          </div>

          <button
            onClick={() => setIsRepeat(!isRepeat)}
            className={`p-2 rounded-full transition-colors ${
              isRepeat ? 'text-amber-300 bg-white/10' : 'text-white/60 hover:text-white'
            }`}
            title="Repeat"
          >
            <Repeat className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Daily Quran Pathways */}
      <div className="bg-white rounded-3xl p-5 border border-[#ECE5DA] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#17332C]">
              Daily Quran Pathways
            </h3>
            <p className="text-[11px] text-[#71857E]">Prophetic recitations & protection</p>
          </div>
          <span className="text-[11px] font-semibold text-[#8B673A] bg-[#F7EFE2] px-2 py-0.5 rounded-full">
            4 Surahs
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          {DAILY_QURAN_PATHWAYS.slice(0, 4).map((surah) => (
            <div
              key={surah.id}
              className="p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#ECE3D5] hover:border-[#D9CBB7] transition-all flex flex-col justify-between"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-xs font-bold text-[#17332C]">{surah.name}</h4>
                  <p className="text-[10px] text-[#73857E]">{surah.ayahCount} Ayats</p>
                </div>
                <span className="font-arabic text-lg text-[#17332C]">{surah.arabicName}</span>
              </div>

              <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#EAE1D2]">
                <button
                  onClick={() => {
                    setSelectedSurah(surah);
                    setIsPlaying(true);
                  }}
                  className="text-[11px] text-[#17332C] font-semibold hover:underline flex items-center gap-1"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Listen</span>
                </button>
                <button
                  onClick={() => onOpenReader(surah)}
                  className="px-2.5 py-1 rounded-full bg-[#17332C] text-white text-[10px] font-bold hover:bg-[#254F43] transition-colors"
                >
                  Read
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fortress of the Muslim (Hisn al-Muslim) Duas */}
      <div className="bg-white rounded-3xl p-5 border border-[#ECE5DA] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#17332C]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#17332C]">
              Fortress of the Muslim
            </h3>
          </div>
          <span className="text-[11px] text-[#73857E]">Hisn al-Muslim</span>
        </div>

        {/* Toggle Pills from Figma */}
        <div className="flex p-1 bg-[#F4EFE6] rounded-2xl">
          <button
            onClick={() => setSelectedCategory('Morning & Evening')}
            className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold transition-all ${
              selectedCategory === 'Morning & Evening'
                ? 'bg-white text-[#17332C] shadow-xs'
                : 'text-[#6C8078] hover:text-[#17332C]'
            }`}
          >
            Morning & Evening
          </button>
          <button
            onClick={() => setSelectedCategory('Anxiety & Grief')}
            className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold transition-all ${
              selectedCategory === 'Anxiety & Grief'
                ? 'bg-white text-[#17332C] shadow-xs'
                : 'text-[#6C8078] hover:text-[#17332C]'
            }`}
          >
            Anxiety & Grief
          </button>
        </div>

        {/* Dua Cards List */}
        <div className="space-y-3">
          {filteredDuas.map((dua) => {
            const isBookmarked = bookmarkedDuaIds.includes(dua.id);
            return (
              <div
                key={dua.id}
                className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#ECE3D5] space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-[#17332C]">{dua.title}</h4>
                  <button
                    onClick={() => toggleBookmark(dua.id)}
                    className="text-[#7B8C85] hover:text-amber-700 transition-colors"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-600 text-amber-600' : ''}`} />
                  </button>
                </div>

                {/* Arabic */}
                <p className="font-arabic text-right text-lg text-[#17332C] leading-loose">
                  {dua.arabic}
                </p>

                {/* Transliteration */}
                <p className="text-[11px] text-[#697B74] italic">
                  {dua.transliteration}
                </p>

                {/* Translation */}
                <p className="text-xs text-[#2A3B34] leading-relaxed pt-1 border-t border-[#EDE5D6]">
                  "{dua.translation}"
                </p>

                <div className="text-[10px] text-[#8C9B95] text-right">
                  {dua.reference}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Personal Thought Notebook */}
      <div className="bg-white rounded-3xl p-5 border border-[#ECE5DA] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#17332C]">
              Personal Dua Notebook
            </h3>
            <p className="text-[11px] text-[#71857E]">Your private conversations with Allah</p>
          </div>
          <button
            onClick={() => setIsAddingPersonalDua(!isAddingPersonalDua)}
            className="w-7 h-7 rounded-full bg-[#17332C] text-white flex items-center justify-center hover:bg-[#234B3F] transition-colors shadow-xs"
            title="Add private dua"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Add Input form */}
        {isAddingPersonalDua && (
          <form onSubmit={handleAddPersonalDua} className="space-y-2 p-3 bg-[#FAF8F3] rounded-2xl border border-[#E9E1D2] animate-in fade-in">
            <input
              type="text"
              value={newDuaText}
              onChange={(e) => setNewDuaText(e.target.value)}
              placeholder="What intention would you like to ask Allah for?"
              className="w-full text-xs px-3 py-2 bg-white rounded-lg border border-[#D5CCC0] focus:outline-hidden focus:ring-2 focus:ring-[#17332C]"
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsAddingPersonalDua(false)}
                className="px-3 py-1 text-xs text-stone-500 hover:text-stone-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1 bg-[#17332C] text-white text-xs font-semibold rounded-lg shadow-xs"
              >
                Save Intention
              </button>
            </div>
          </form>
        )}

        {/* List of Personal Duas */}
        <div className="divide-y divide-[#F2ECE3]">
          {personalDuas.map((dua) => (
            <div key={dua.id} className="py-2.5 flex items-center justify-between group">
              <div className="flex items-center gap-2.5 flex-1 pr-2">
                <button
                  onClick={() => toggleDuaAnswered(dua.id)}
                  className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                    dua.answered
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-[#CCC2B2] bg-white hover:border-[#17332C]'
                  }`}
                  title={dua.answered ? 'Answered Dua' : 'Mark as answered'}
                >
                  {dua.answered && <Check className="w-3.5 h-3.5" />}
                </button>
                <div>
                  <p className={`text-xs font-medium text-[#17332C] ${dua.answered ? 'line-through text-stone-400' : ''}`}>
                    {dua.title}
                  </p>
                  <p className="text-[10px] text-[#86968F]">{dua.date} • {dua.category}</p>
                </div>
              </div>

              <button
                onClick={() => deletePersonalDua(dua.id)}
                className="opacity-0 group-hover:opacity-100 p-1 text-stone-400 hover:text-red-600 transition-opacity"
                title="Delete note"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
