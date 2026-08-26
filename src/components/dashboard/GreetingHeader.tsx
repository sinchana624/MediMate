import React, { useMemo } from 'react';
import { Calendar, Flame, Plus } from 'lucide-react';
import { useMedication } from '../../context/MedicationContext';

interface GreetingHeaderProps {
  onOpenAddMedication: () => void;
}

export const GreetingHeader: React.FC<GreetingHeaderProps> = ({ onOpenAddMedication }) => {
  const { weeklyStats } = useMedication();

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  }, []);

  const todayFormatted = useMemo(() => {
    return new Date().toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }, []);

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#0f172a] via-[#111e38] to-[#0c1a2e] border border-slate-800/80 rounded-3xl p-6 sm:p-8 text-white shadow-dark-card relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-1/3 -top-12 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 backdrop-blur-md text-xs font-semibold text-teal-300 border border-teal-500/30">
            <Calendar className="w-3.5 h-3.5 text-teal-400" />
            {todayFormatted}
          </span>
          {weeklyStats.streak > 0 && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-950/60 backdrop-blur-md text-xs font-bold text-amber-300 border border-amber-500/30">
              <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              {weeklyStats.streak}-Day Streak
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
          {greeting} 👋
        </h1>
        <p className="text-sm sm:text-base text-slate-300 font-medium max-w-xl">
          Here's your medication overview for today. Track your doses and maintain your streak.
        </p>
      </div>

      <div className="relative z-10 flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenAddMedication}
          className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 active:scale-98 text-slate-950 px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold shadow-dark-glow transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Add New Dose</span>
        </button>
      </div>
    </div>
  );
};
