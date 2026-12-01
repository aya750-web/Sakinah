import React from 'react';
import { Sparkles, Sun, Compass, Bell } from 'lucide-react';
import { ScreenType } from '../types';

interface HeaderProps {
  activeScreen: ScreenType;
  onSelectScreen: (screen: ScreenType) => void;
  salahCount: number;
}

export const Header: React.FC<HeaderProps> = ({ activeScreen, salahCount }) => {
  return (
    <header className="px-5 pt-4 pb-3 flex items-center justify-between">
      {/* Brand & User identity */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-[#1B3A36] text-[#E7C794] flex items-center justify-center font-bold text-sm shadow-sm ring-2 ring-[#1B3A36]/10">
            S
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#F7F5EE]" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <h1 className="text-xl font-bold tracking-tight text-[#17332C]">Sakinah</h1>
            <span className="text-xs bg-[#E7DFD1] text-[#1B3A36] px-2 py-0.5 rounded-full font-semibold">
              {salahCount}rd Salah
            </span>
          </div>
          <p className="text-xs text-[#5D7069] flex items-center gap-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
            London • 23 Rabi al-Awwal
          </p>
        </div>
      </div>

      {/* Quick Action Icons */}
      <div className="flex items-center gap-1.5">
        <button
          title="Daily Reflection"
          className="w-9 h-9 rounded-full bg-white/80 border border-[#E5DFD4] text-[#1B3A36] flex items-center justify-center hover:bg-white transition-all shadow-xs"
        >
          <Sun className="w-4 h-4 text-amber-600" />
        </button>
        <button
          title="Notifications & Adhan"
          className="relative w-9 h-9 rounded-full bg-white/80 border border-[#E5DFD4] text-[#1B3A36] flex items-center justify-center hover:bg-white transition-all shadow-xs"
        >
          <Bell className="w-4 h-4 text-[#1B3A36]" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-600 rounded-full" />
        </button>
      </div>
    </header>
  );
};
