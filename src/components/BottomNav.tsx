import React from 'react';
import { Home, Compass, CircleDot, BookOpen } from 'lucide-react';
import { ScreenType } from '../types';

interface BottomNavProps {
  activeScreen: ScreenType;
  onChangeScreen: (screen: ScreenType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onChangeScreen }) => {
  const navItems = [
    { id: 'home' as ScreenType, label: 'Home', icon: Home },
    { id: 'salah' as ScreenType, label: 'Salah & Qibla', icon: Compass },
    { id: 'dhikr' as ScreenType, label: 'Dua & Zikr', icon: CircleDot },
    { id: 'quran' as ScreenType, label: 'Quran', icon: BookOpen },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-40 px-4 pb-4 pt-1 pointer-events-none">
      <div className="bg-[#17332C]/95 backdrop-blur-md rounded-2xl shadow-xl border border-white/10 px-3 py-2 flex items-center justify-around pointer-events-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeScreen(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-200 relative ${
                isActive
                  ? 'text-[#F4E3B8]'
                  : 'text-[#8EABA0] hover:text-[#C5DDD4]'
              }`}
            >
              {isActive && (
                <span className="absolute -top-1 w-6 h-1 rounded-full bg-[#D4A373]" />
              )}
              <Icon className={`w-5 h-5 mb-1 transition-transform ${isActive ? 'scale-110' : ''}`} />
              <span className={`text-[11px] font-medium tracking-tight whitespace-nowrap ${isActive ? 'font-semibold text-white' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
