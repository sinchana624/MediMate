import React from 'react';
import { useMedication } from '../../context/MedicationContext';
import { StatCard } from '../common/StatCard';
import { Award, Flame, CalendarCheck, TrendingUp } from 'lucide-react';

export const AdherenceOverview: React.FC = () => {
  const { weeklyStats, todayStats, monthlyAdherenceRate } = useMedication();

  return (
    <div className="space-y-6">
      {/* Top Hero Banner */}
      <div className="bg-gradient-to-r from-[#0f172a] via-[#111e38] to-[#0c1a2e] border border-slate-800/80 rounded-3xl p-6 sm:p-8 text-white shadow-dark-card relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-teal-400" />
              Medication Adherence
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              {weeklyStats.streak} Day Streak
            </span>
          </div>

          <div className="flex items-baseline gap-4 pt-1">
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
              {weeklyStats.overallAdherence}%
            </h2>
            <span className="text-teal-400 text-sm font-semibold">
              Weekly Adherence Score
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed pt-1">
            {weeklyStats.overallAdherence >= 90
              ? 'Excellent adherence! Consistently taking your medication at scheduled times ensures maximum treatment effectiveness.'
              : weeklyStats.overallAdherence >= 75
              ? 'Good progress! Sticking to your daily routine will help you achieve 100% adherence.'
              : 'Keep logging your scheduled doses to improve routine consistency.'}
          </p>
        </div>
      </div>

      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Today's Adherence"
          value={`${todayStats.adherenceRate}%`}
          subtitle={`${todayStats.taken} of ${todayStats.scheduled} doses`}
          icon={<CalendarCheck className="w-6 h-6" />}
          colorTheme="teal"
          trend={{ text: `${todayStats.remaining} remaining today`, isPositive: todayStats.remaining === 0 }}
        />

        <StatCard
          title="Weekly Adherence"
          value={`${weeklyStats.overallAdherence}%`}
          subtitle="Past 7 days"
          icon={<TrendingUp className="w-6 h-6" />}
          colorTheme="emerald"
          trend={{ text: 'Target: ≥80%', isPositive: weeklyStats.overallAdherence >= 80 }}
        />

        <StatCard
          title="Adherence Streak"
          value={`${weeklyStats.streak} Days`}
          subtitle="Continuous compliance"
          icon={<Flame className="w-6 h-6" />}
          colorTheme="amber"
          trend={{ text: 'Streak active', isPositive: true }}
        />
      </div>
    </div>
  );
};
