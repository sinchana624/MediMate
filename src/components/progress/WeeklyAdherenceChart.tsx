import React from 'react';
import { useMedication } from '../../context/MedicationContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell, 
  CartesianGrid 
} from 'recharts';
import { BarChart3 } from 'lucide-react';

export const WeeklyAdherenceChart: React.FC = () => {
  const { weeklyStats } = useMedication();

  const chartData = weeklyStats.days.map(d => ({
    day: d.dayName,
    fullDate: d.fullDate,
    adherence: d.adherencePercentage,
    scheduled: d.scheduled,
    taken: d.taken,
    target: 80,
  }));

  return (
    <div className="bg-slate-900/70 backdrop-blur-md rounded-3xl border border-slate-800/90 p-6 shadow-dark-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-teal-950 text-teal-400 border border-teal-800">
              <BarChart3 className="w-5 h-5" />
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Weekly Adherence Breakdown
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Daily compliance percentage calculated from recorded intake
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-md bg-teal-400 shadow-dark-glow" />
            <span className="text-slate-300">Actual Adherence</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-slate-600" />
            <span className="text-slate-500">Target (80%)</span>
          </div>
        </div>
      </div>

      {/* Main Bar Chart */}
      <div className="h-64 sm:h-72 w-full mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 11 }}
              unit="%"
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-[#020617] text-white p-3 rounded-2xl shadow-xl text-xs space-y-1 border border-slate-800">
                      <p className="font-bold text-teal-400">{label} ({data.fullDate})</p>
                      <p className="text-white font-extrabold text-sm">
                        {data.adherence}% Adherence
                      </p>
                      <p className="text-slate-400">
                        Taken: <span className="text-emerald-400 font-bold">{data.taken}</span> / {data.scheduled} doses
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="adherence" radius={[8, 8, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={
                    entry.adherence >= 95
                      ? '#14b8a6' // cyan/teal
                      : entry.adherence >= 80
                      ? '#06b6d4' // cyan
                      : '#f59e0b' // amber
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Day Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 pt-4 border-t border-slate-800">
        {chartData.map((d, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-2xl border text-center transition-all ${
              d.adherence >= 90
                ? 'bg-teal-950/40 border-teal-800/60 text-teal-200'
                : d.adherence >= 75
                ? 'bg-slate-950 border-slate-800 text-slate-300'
                : 'bg-amber-950/40 border-amber-800/60 text-amber-200'
            }`}
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {d.day}
            </p>
            <p className="text-lg font-black text-white my-0.5">
              {d.adherence}%
            </p>
            <p className="text-[10px] text-slate-400 font-semibold">
              {d.taken}/{d.scheduled} Doses
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
