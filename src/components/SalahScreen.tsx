import React, { useState } from 'react';
import { Compass, CheckCircle2, Clock, Check, Download, Settings, ChevronDown, Award } from 'lucide-react';
import { INITIAL_PRAYERS } from '../data/islamicData';
import { PrayerTime } from '../types';
import { playCompletionChime } from '../utils/audio';

interface SalahScreenProps {
  salahCount: number;
  onIncrementSalahCount: () => void;
}

export const SalahScreen: React.FC<SalahScreenProps> = ({ salahCount, onIncrementSalahCount }) => {
  const [prayers, setPrayers] = useState<PrayerTime[]>(INITIAL_PRAYERS);
  const [calcMethod, setCalcMethod] = useState<'ISNA' | 'Umm al-Qura' | 'Muslim World League'>('ISNA');
  const [asrMethod, setAsrMethod] = useState<'Standard (Shafi, Maliki, Hanbali)' | 'Hanafi'>('Standard (Shafi, Maliki, Hanbali)');
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Compass state: angle user is facing vs Qibla target (e.g. 118° from North in London or 38°)
  const qiblaTargetAngle = 118; // Degrees for Mecca bearing
  const [userAngle, setUserAngle] = useState(118); // Default aligned
  const isAligned = Math.abs(userAngle - qiblaTargetAngle) <= 4;

  const togglePrayerStatus = (id: string) => {
    setPrayers((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const updated = !p.isCompleted;
          if (updated) {
            playCompletionChime();
            onIncrementSalahCount();
          }
          return {
            ...p,
            isCompleted: updated,
            status: updated ? 'completed' : 'upcoming',
          };
        }
        return p;
      })
    );
  };

  const handleDownloadTimetable = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  // Weekly stats mock data matching Figma "33 of 33 Prayers Logged"
  const weeklyDays = [
    { day: 'M', count: 5, total: 5 },
    { day: 'T', count: 5, total: 5 },
    { day: 'W', count: 5, total: 5 },
    { day: 'T', count: 5, total: 5 },
    { day: 'F', count: 5, total: 5 },
    { day: 'S', count: 5, total: 5 },
    { day: 'S', count: 3, total: 5, today: true },
  ];

  return (
    <div className="space-y-4 px-4 pb-24 animate-in fade-in duration-300">
      {/* Qibla Compass Card */}
      <div className="rounded-3xl bg-linear-to-b from-[#183931] via-[#1B3A36] to-[#142B25] text-white p-5 shadow-lg border border-emerald-900/30">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#D4A373]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#C5E0D5]">
              Qibla Direction
            </h3>
          </div>
          <span className="text-[11px] font-medium text-[#E7C794] bg-white/10 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
            {qiblaTargetAngle}° SE • Makkah
          </span>
        </div>

        {/* Interactive Compass Dial */}
        <div className="py-4 flex flex-col items-center justify-center">
          <div className="relative w-44 h-44 rounded-full border-4 border-dashed border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-xs shadow-inner">
            {/* Compass degree markings */}
            <span className="absolute top-2 text-[10px] font-bold text-white/50">N</span>
            <span className="absolute bottom-2 text-[10px] font-bold text-white/50">S</span>
            <span className="absolute left-2 text-[10px] font-bold text-white/50">W</span>
            <span className="absolute right-2 text-[10px] font-bold text-white/50">E</span>

            {/* Needle pointing to Qibla */}
            <div
              className="absolute inset-0 flex items-center justify-center transition-transform duration-300"
              style={{ transform: `rotate(${qiblaTargetAngle - userAngle}deg)` }}
            >
              <div className="w-1.5 h-36 relative flex flex-col justify-between items-center">
                {/* Green arrow pointing towards Kaaba */}
                <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[18px] border-b-[#E5B884] filter drop-shadow-md" />
                <div className="w-3 h-3 rounded-full bg-[#E5B884] ring-2 ring-white" />
                <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[14px] border-t-white/30" />
              </div>
            </div>

            {/* Center Status Glow */}
            <div
              className={`w-14 h-14 rounded-full flex flex-col items-center justify-center text-center transition-all ${
                isAligned ? 'bg-emerald-500/20 ring-4 ring-emerald-400 shadow-lg shadow-emerald-500/30' : 'bg-black/30'
              }`}
            >
              <span className="text-[10px] font-bold text-amber-200">🕋</span>
              <span className="text-[9px] font-semibold text-white/90">{qiblaTargetAngle}°</span>
            </div>
          </div>

          {/* Compass Alignment Feedback */}
          <div className="mt-3 text-center">
            <p
              className={`text-xs font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1.5 transition-colors ${
                isAligned ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40' : 'text-[#87A89D]'
              }`}
            >
              {isAligned ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  You are facing the Qibla (Kaaba)
                </>
              ) : (
                'Rotate phone to align with gold arrow'
              )}
            </p>
            {/* Interactive angle slider for testing/rotating on desktop */}
            <div className="mt-2 flex items-center gap-2 max-w-xs mx-auto text-[11px] text-[#78968C]">
              <span>Rotate:</span>
              <input
                type="range"
                min="0"
                max="360"
                value={userAngle}
                onChange={(e) => setUserAngle(Number(e.target.value))}
                className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#E5B884]"
              />
              <button
                onClick={() => setUserAngle(qiblaTargetAngle)}
                className="text-[10px] text-[#E5B884] underline whitespace-nowrap hover:text-white"
              >
                Auto-Align
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Prayer Tracker Card: 33 of 33 Prayers Logged */}
      <div className="bg-white rounded-3xl p-5 border border-[#ECE5DA] shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#17332C]">Prayer Tracker</h3>
              <p className="text-xs text-[#6A7F77]">Weekly devotion & consistency</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-[#17332C] bg-[#F1ECE3] px-2.5 py-1 rounded-full">
              33 of 33 Logged
            </span>
          </div>
        </div>

        {/* 7 Days Bar Chart */}
        <div className="pt-2 pb-1 grid grid-cols-7 gap-2 text-center">
          {weeklyDays.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <div className="w-full bg-[#F5F0E6] h-16 rounded-xl flex flex-col justify-end p-1">
                <div
                  className={`w-full rounded-lg transition-all ${
                    item.today
                      ? 'bg-linear-to-t from-emerald-700 to-emerald-500'
                      : 'bg-[#1B3A36]'
                  }`}
                  style={{ height: `${(item.count / item.total) * 100}%` }}
                />
              </div>
              <span className={`text-[11px] font-semibold ${item.today ? 'text-[#17332C]' : 'text-[#7B8D86]'}`}>
                {item.day}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Today's Prayers Detailed List */}
      <div className="bg-white rounded-3xl p-5 border border-[#ECE5DA] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#17332C]">
            Today's Prayers
          </h3>
          <span className="text-[11px] text-[#71857E]">Tap to log prayer</span>
        </div>

        <div className="divide-y divide-[#F2ECE3]">
          {prayers.map((prayer) => {
            const isCompleted = prayer.isCompleted;
            const isNext = prayer.id === 'dhuhr';

            return (
              <div
                key={prayer.id}
                className="py-3 flex items-center justify-between group transition-colors"
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => togglePrayerStatus(prayer.id)}
                    className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
                      isCompleted
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : isNext
                        ? 'bg-amber-100 text-amber-800 ring-2 ring-amber-300'
                        : 'bg-[#F2ECE3] text-[#7C8F87] hover:bg-[#E8DFC8]'
                    }`}
                  >
                    {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : <Clock className="w-4 h-4" />}
                  </button>

                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-[#17332C]">{prayer.name}</p>
                      <span className="font-arabic text-xs text-[#71857E]">{prayer.arabic}</span>
                    </div>
                    <p className="text-xs text-[#6F827A]">{prayer.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {isNext && !isCompleted ? (
                    <button
                      onClick={() => togglePrayerStatus(prayer.id)}
                      className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#E5B884] text-[#17332C] hover:bg-[#F2CCA0] transition-colors shadow-xs"
                    >
                      Mark as Prayed
                    </button>
                  ) : (
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        isCompleted
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-stone-100 text-stone-500'
                      }`}
                    >
                      {isCompleted ? 'Completed' : 'Upcoming'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Prayer Settings & PDF Timetable */}
      <div className="bg-[#FAF8F3] rounded-3xl p-5 border border-[#E9E1D3] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-[#17332C]" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#17332C]">
              Prayer Settings
            </h4>
          </div>
          <button
            onClick={() => setShowSettingsModal(!showSettingsModal)}
            className="text-xs text-[#876332] font-semibold hover:underline flex items-center gap-1"
          >
            <span>{showSettingsModal ? 'Close' : 'Adjust'}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showSettingsModal ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {showSettingsModal && (
          <div className="p-3 bg-white rounded-2xl border border-[#ECE3D5] space-y-3 text-xs animate-in fade-in duration-150">
            <div>
              <label className="block text-[#475A53] font-medium mb-1">Calculation Method</label>
              <select
                value={calcMethod}
                onChange={(e) => setCalcMethod(e.target.value as any)}
                className="w-full p-2 bg-[#FAF8F3] border border-[#DDD3C2] rounded-lg text-[#17332C] focus:outline-hidden"
              >
                <option value="ISNA">ISNA (Islamic Society of North America - 15°)</option>
                <option value="Umm al-Qura">Umm al-Qura University, Makkah</option>
                <option value="Muslim World League">Muslim World League (MWL - 18°/17°)</option>
              </select>
            </div>

            <div>
              <label className="block text-[#475A53] font-medium mb-1">Asr Juristic Method</label>
              <select
                value={asrMethod}
                onChange={(e) => setAsrMethod(e.target.value as any)}
                className="w-full p-2 bg-[#FAF8F3] border border-[#DDD3C2] rounded-lg text-[#17332C] focus:outline-hidden"
              >
                <option value="Standard (Shafi, Maliki, Hanbali)">Standard (Shafi'i, Maliki, Hanbali)</option>
                <option value="Hanafi">Hanafi (Later Asr time)</option>
              </select>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 text-xs text-[#5D7068]">
          <div className="bg-white p-2.5 rounded-xl border border-[#EDE5D8]">
            <p className="text-[10px] text-[#86968F] uppercase font-bold">Calculation</p>
            <p className="font-semibold text-[#17332C] truncate">{calcMethod}</p>
          </div>
          <div className="bg-white p-2.5 rounded-xl border border-[#EDE5D8]">
            <p className="text-[10px] text-[#86968F] uppercase font-bold">Angle Rules</p>
            <p className="font-semibold text-[#17332C]">Fajr: 18° • Isha: 18°</p>
          </div>
        </div>

        {/* Download Monthly Timetable */}
        <button
          onClick={handleDownloadTimetable}
          className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[#F3EEE3] border border-[#DDD3C2] text-[#17332C] font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
        >
          <Download className="w-4 h-4 text-[#17332C]" />
          <span>
            {downloadSuccess ? 'Monthly Timetable PDF Downloaded!' : 'Download Monthly Prayer Timetable (PDF)'}
          </span>
        </button>
      </div>
    </div>
  );
};
