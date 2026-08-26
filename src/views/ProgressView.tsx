import React from 'react';
import { AdherenceOverview } from '../components/progress/AdherenceOverview';
import { WeeklyAdherenceChart } from '../components/progress/WeeklyAdherenceChart';
import { DoseDistributionChart } from '../components/progress/DoseDistributionChart';
import { HeartHandshake } from 'lucide-react';

export const ProgressView: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* 1. Adherence Overview Banner & Stat Cards */}
      <AdherenceOverview />

      {/* 2. Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Weekly Adherence 7-day Bar Chart (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <WeeklyAdherenceChart />
        </div>

        {/* Dose Distribution Pie (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <DoseDistributionChart />

          {/* Adherence Tip Card */}
          <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/90 rounded-3xl p-5 shadow-dark-card space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-300 flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4 text-teal-400" />
              Adherence Insights
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Maintaining steady medication adherence helps achieve optimal therapeutic results and ensures active ingredients remain at balanced levels in your body.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
