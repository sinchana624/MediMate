import React from 'react';
import { useMedication } from '../../context/MedicationContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BarChart3, TrendingUp, ArrowUpRight } from 'lucide-react';

interface MiniAdherenceCardProps {
  onNavigateProgress: () => void;
}

export const MiniAdherenceCard: React.FC<MiniAdherenceCardProps> = ({ onNavigateProgress }) => {
  const { weeklyStats } = useMedication();

  const chartData = weeklyStats.days.map(d => ({
    name: d.dayName,
    adherence: d.adherencePercentage,
    scheduled: d.scheduled,
    taken: d.taken,
  }));

  return (
    <div className="bg-slate-900/70 backdrop-blur-md rounded-3xl border border-slate-800/90 p-5 sm:p-6 shadow-dark-card flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Weekly Adherence
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-950/70 text-emerald-300 border border-emerald-800/80 text-[10px] font-bold">
                {weeklyStats.overallAdherence}% Overall
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-white mt-1">
              7-Day Trend
            </h3>
          </div>

          <button
            type="button"
            onClick={onNavigateProgress}
            className="p-2 text-slate-400 hover:text-teal-400 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
            title="View Full Analytics"
          >
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        {/* Adherence Score Spotlight */}
        <div className="flex items-baseline gap-3 mb-4 bg-teal-950/30 p-3 rounded-2xl border border-teal-800/50">
          <div className="text-3xl font-black text-teal-300 tracking-tight">
            {weeklyStats.overallAdherence}%
          </div>
          <p className="text-xs text-teal-200/90 font-medium">
            {weeklyStats.overallAdherence >= 80 
              ? 'Excellent adherence! Your routine is well on target.'
              : 'Log all doses to keep your adherence on track.'}
          </p>
        </div>

        {/* Recharts Bar Chart */}
        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
              />
              <YAxis
                domain={[0, 100]}
                ticks={[0, 50, 100]}
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 10 }}
                unit="%"
              />
              <Tooltip
                formatter={(val: any) => [`${val}%`, 'Adherence']}
                labelFormatter={(label: any) => `Day: ${label}`}
                contentStyle={{
                  backgroundColor: '#020617',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                  border: '1px solid #1e293b',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
                }}
              />
              <Bar dataKey="adherence" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.adherence >= 90 ? '#14b8a6' : entry.adherence >= 70 ? '#06b6d4' : '#f59e0b'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
        <span className="text-slate-400 font-medium">Based on scheduled vs taken doses</span>
        <button
          type="button"
          onClick={onNavigateProgress}
          className="text-teal-400 font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
        >
          View Full Breakdown →
        </button>
      </div>
    </div>
  );
};
