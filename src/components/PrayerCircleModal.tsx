import React, { useState } from 'react';
import { X, Heart, Plus, Users, Send } from 'lucide-react';
import { CommunityPrayer } from '../types';

interface PrayerCircleModalProps {
  isOpen: boolean;
  onClose: () => void;
  prayers: CommunityPrayer[];
  onAddPrayer: (author: string, content: string) => void;
  onToggleAmeen: (id: string) => void;
}

export const PrayerCircleModal: React.FC<PrayerCircleModalProps> = ({
  isOpen,
  onClose,
  prayers,
  onAddPrayer,
  onToggleAmeen,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [prayerText, setPrayerText] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prayerText.trim()) return;
    onAddPrayer(authorName.trim() || 'Anonymous Brother/Sister', prayerText.trim());
    setPrayerText('');
    setAuthorName('');
    setIsAdding(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#FBF9F4] rounded-3xl w-full max-w-md max-h-[85vh] flex flex-col shadow-2xl overflow-hidden border border-[#E9E2D5]">
        {/* Header */}
        <div className="p-5 border-b border-[#EBE4D8] bg-[#17332C] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-amber-300">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base">Global Prayer Circle</h3>
              <p className="text-xs text-[#9EC2B5]">Over 10,400 believers united in supplication</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Prayers List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {prayers.map((prayer) => (
            <div
              key={prayer.id}
              className="bg-white rounded-2xl p-4 border border-[#ECE5DA] shadow-xs hover:border-[#D4C7B4] transition-all"
            >
              <div className="flex items-center justify-between text-xs text-[#6A7B74] mb-2">
                <span className="font-semibold text-[#1B3A36]">{prayer.author}</span>
                <span>{prayer.timeAgo}</span>
              </div>
              <p className="text-sm text-[#24332D] leading-relaxed mb-3 font-normal">
                "{prayer.content}"
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-[#F1EBE0]">
                <span className="text-xs text-[#7B8C85]">{prayer.location}</span>
                <button
                  onClick={() => onToggleAmeen(prayer.id)}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    prayer.hasSaidAmeen
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-[#F4EFE6] text-[#1B3A36] hover:bg-[#EAE2D4]'
                  }`}
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${prayer.hasSaidAmeen ? 'fill-emerald-600 text-emerald-600' : ''}`}
                  />
                  <span>Ameen ({prayer.ameenCount})</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Prayer Input / Toggle */}
        <div className="p-4 border-t border-[#EAE2D4] bg-white">
          {!isAdding ? (
            <button
              onClick={() => setIsAdding(true)}
              className="w-full py-2.5 px-4 bg-[#17332C] hover:bg-[#1E433A] text-white rounded-xl font-medium text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Share a Dua Request</span>
            </button>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2">
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Your Name (or leave blank for Anonymous)"
                className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] focus:outline-hidden focus:ring-2 focus:ring-[#17332C]"
              />
              <textarea
                value={prayerText}
                onChange={(e) => setPrayerText(e.target.value)}
                rows={2}
                placeholder="Write your heartfelt dua for the community to recite Ameen..."
                className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] focus:outline-hidden focus:ring-2 focus:ring-[#17332C] resize-none"
                required
              />
              <div className="flex gap-2 justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-3 py-1.5 text-xs text-stone-600 hover:text-stone-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#17332C] text-white text-xs font-medium rounded-lg flex items-center gap-1.5 shadow-xs"
                >
                  <Send className="w-3 h-3" />
                  <span>Send Request</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
