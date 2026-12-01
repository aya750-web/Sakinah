import React, { useState } from 'react';
import { X, Play, Pause, Volume2, Bookmark, Check, Share2 } from 'lucide-react';
import { SurahPathway } from '../types';

interface QuranReaderModalProps {
  surah: SurahPathway | null;
  onClose: () => void;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
}

export const QuranReaderModal: React.FC<QuranReaderModalProps> = ({
  surah,
  onClose,
  isPlayingAudio,
  onToggleAudio,
}) => {
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!surah) return null;

  const handleCopy = (verseText: string, index: number) => {
    navigator.clipboard.writeText(verseText);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#FAF7F0] rounded-3xl w-full max-w-lg max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-[#E9E2D5]">
        {/* Top Header */}
        <div className="p-4 sm:p-5 border-b border-[#E8DFC0] bg-[#17332C] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-amber-300 font-bold">
              {surah.id}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base tracking-wide">Surah {surah.name}</h3>
                <span className="font-arabic text-lg text-amber-200">{surah.arabicName}</span>
              </div>
              <p className="text-xs text-[#9EC2B5]">
                {surah.ayahCount} Verses • {surah.revelationType} Revelation
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setFontSize(fontSize === 'normal' ? 'large' : 'normal')}
              className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white/90"
              title="Toggle font size"
            >
              {fontSize === 'normal' ? 'A+' : 'A-'}
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Audio Recitation Banner */}
        <div className="px-5 py-3 bg-[#EFE9DC] border-b border-[#E3D8C4] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              onClick={onToggleAudio}
              className="w-8 h-8 rounded-full bg-[#17332C] text-white flex items-center justify-center shadow-xs hover:bg-[#20453B] transition-colors"
            >
              {isPlayingAudio ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />}
            </button>
            <div>
              <p className="text-xs font-semibold text-[#17332C]">Reciter: Mishary Rashid Alafasy</p>
              <p className="text-[11px] text-[#5F736C]">Audio recitation stream</p>
            </div>
          </div>
          <Volume2 className="w-4 h-4 text-[#17332C]/60" />
        </div>

        {/* Verses Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Bismillah Header */}
          {surah.id !== 9 && (
            <div className="text-center py-2 border-b border-[#EAE2D2]/60">
              <p className="font-arabic text-2xl text-[#17332C] tracking-wide">
                بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
              </p>
              <p className="text-xs text-[#7A8E85] mt-1 italic">
                In the name of Allah, the Entirely Merciful, the Especially Merciful.
              </p>
            </div>
          )}

          {surah.verses.map((v, i) => (
            <div
              key={v.number}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-[#ECE5DA] shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between text-xs text-[#7B8D86]">
                <span className="w-6 h-6 rounded-full bg-[#EAE3D5] text-[#17332C] font-bold flex items-center justify-center text-[11px]">
                  {v.number}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(`${v.arabic}\n\n${v.english}`, i)}
                    className="p-1.5 hover:bg-[#F3EFE7] rounded-lg transition-colors"
                    title="Copy Verse"
                  >
                    {copiedIndex === i ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Share2 className="w-3.5 h-3.5 text-stone-500" />
                    )}
                  </button>
                </div>
              </div>

              {/* Arabic Verse */}
              <p
                className={`font-arabic text-right leading-loose text-[#17332C] ${
                  fontSize === 'large' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                }`}
              >
                {v.arabic}
              </p>

              {/* Transliteration */}
              {v.transliteration && (
                <p className="text-xs text-[#6F8079] italic leading-relaxed">
                  {v.transliteration}
                </p>
              )}

              {/* English Translation */}
              <p className="text-sm text-[#24332D] leading-relaxed pt-1 border-t border-[#F2ECE2]">
                {v.english}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3.5 border-t border-[#E8DFC8] bg-white text-center">
          <p className="text-xs text-[#6A7C75]">
            May Allah accept your reading and illuminate your path.
          </p>
        </div>
      </div>
    </div>
  );
};
