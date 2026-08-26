import React from 'react';
import { useMedication } from '../context/MedicationContext';
import { GreetingHeader } from '../components/dashboard/GreetingHeader';
import { StatCard } from '../components/common/StatCard';
import { TodaySchedule } from '../components/dashboard/TodaySchedule';
import { MiniAdherenceCard } from '../components/dashboard/MiniAdherenceCard';
import { LowStockAlert } from '../components/dashboard/LowStockAlert';
import { Pill, CheckCircle2, Clock, TrendingUp, Search, AlertOctagon } from 'lucide-react';
import { NavTab } from '../components/layout/Navbar';
import { MedicationSchedule } from '../types';

interface DashboardViewProps {
  onTabChange: (tab: NavTab) => void;
  onOpenAddMedication: () => void;
  onOpenRefill: (schedule: MedicationSchedule) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onTabChange,
  onOpenAddMedication,
  onOpenRefill,
}) => {
  const { todayStats, weeklyStats } = useMedication();

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-[28px] border border-teal-500/20 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 p-6 shadow-dark-card">
        <div className="absolute -right-16 -top-12 h-44 w-44 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-teal-300">
              <span className="h-2 w-2 rounded-full bg-teal-400" />
              Care overview
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Your health routine, in one clear view.
            </h1>
            <p className="mt-3 max-w-xl text-sm text-slate-300 leading-relaxed">
              Stay on top of medicines, doses, adherence, and safety checks with a cleaner, faster daily dashboard.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <button
              type="button"
              onClick={() => onTabChange('medicines')}
              className="rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-500 px-4 py-3 text-sm font-bold text-slate-950 shadow-dark-glow transition hover:opacity-95"
            >
              Explore medicines
            </button>
            <button
              type="button"
              onClick={onOpenAddMedication}
              className="rounded-2xl border border-slate-700 bg-slate-950/40 px-4 py-3 text-sm font-bold text-slate-200 transition hover:border-teal-400/40 hover:text-teal-300"
            >
              Add medication
            </button>
          </div>
        </div>
      </div>

      {/* 1. Dynamic Greeting Header */}
      <GreetingHeader onOpenAddMedication={onOpenAddMedication} />

      {/* 2. 4 Key Metric Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Medicines Today"
          value={todayStats.scheduled}
          subtitle="Scheduled doses"
          icon={<Pill className="w-6 h-6" />}
          colorTheme="teal"
          trend={{ text: `${todayStats.scheduled} active today`, isPositive: true }}
          onClick={() => onTabChange('medicines')}
        />

        <StatCard
          title="Doses Taken"
          value={todayStats.taken}
          subtitle="Recorded doses"
          icon={<CheckCircle2 className="w-6 h-6" />}
          colorTheme="emerald"
          trend={{ text: `${todayStats.taken} completed`, isPositive: true }}
          onClick={() => onTabChange('medications')}
        />

        <StatCard
          title="Doses Remaining"
          value={todayStats.remaining}
          subtitle="Pending intake"
          icon={<Clock className="w-6 h-6" />}
          colorTheme="amber"
          trend={{
            text: todayStats.remaining === 0 ? 'All doses taken! 🎉' : `${todayStats.remaining} upcoming`,
            isPositive: todayStats.remaining === 0,
          }}
          onClick={() => onTabChange('medications')}
        />

        <StatCard
          title="Weekly Adherence"
          value={`${weeklyStats.overallAdherence}%`}
          subtitle="Past 7-day rate"
          icon={<TrendingUp className="w-6 h-6" />}
          colorTheme="purple"
          trend={{ text: `${weeklyStats.streak} day streak`, isPositive: weeklyStats.overallAdherence >= 80 }}
          onClick={() => onTabChange('progress')}
        />
      </div>

      {/* 3. Proactive Low Stock Warning */}
      <LowStockAlert
        onRefill={onOpenRefill}
        onNavigateMedications={() => onTabChange('medications')}
      />

      {/* 4. Main Grid: Today's Medication Timeline + Mini Adherence Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Today's Medication Schedule (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <TodaySchedule onOpenAddMedication={onOpenAddMedication} />
        </div>

        {/* Right Column: Mini Adherence Chart & Quick Tools (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <MiniAdherenceCard onNavigateProgress={() => onTabChange('progress')} />

          {/* Quick Hub Card */}
          <div className="bg-slate-900/70 backdrop-blur-md rounded-3xl border border-slate-800/90 p-5 shadow-dark-card space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Core features
            </h4>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onTabChange('medicines')}
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-950/60 hover:bg-slate-800 border border-slate-800 transition-all text-xs font-bold text-slate-300 hover:text-teal-400 cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <Search className="w-4 h-4 text-teal-400" />
                  <span>Medicine library</span>
                </div>
                <span className="text-slate-500 group-hover:text-teal-400">→</span>
              </button>

              <button
                type="button"
                onClick={() => onTabChange('interactions')}
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-950/60 hover:bg-slate-800 border border-slate-800 transition-all text-xs font-bold text-slate-300 hover:text-teal-400 cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <AlertOctagon className="w-4 h-4 text-rose-400" />
                  <span>Safety checks</span>
                </div>
                <span className="text-slate-500 group-hover:text-teal-400">→</span>
              </button>

              <button
                type="button"
                onClick={() => onTabChange('medications')}
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-950/60 hover:bg-slate-800 border border-slate-800 transition-all text-xs font-bold text-slate-300 hover:text-teal-400 cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <TrendingUp className="w-4 h-4 text-purple-400" />
                  <span>Medication plan</span>
                </div>
                <span className="text-slate-500 group-hover:text-teal-400">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
