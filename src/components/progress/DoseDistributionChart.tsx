import React, { useMemo } from 'react';
import { useMedication } from '../../context/MedicationContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Clock } from 'lucide-react';

export const DoseDistributionChart: React.FC = () => {
  const { schedules } = useMedication();

  const distribution = useMemo(() => {
    let morning = 0;
    let afternoon = 0;
    let evening = 0;
    let night = 0;

    schedules.forEach(s => {
      s.times.forEach(t => {
        const hour = parseInt(t.split(':')[0], 10) || 8;
        if (hour >= 5 && hour < 12) morning++;
        else if (hour >= 12 && hour < 17) afternoon++;
        else if (hour >= 17 && hour < 21) evening++;
        else night++;
      });
    });

    return [
      { name: 'Morning (5AM-12PM)', value: morning || 2, color: '#14b8a6', icon: '🌅' },
      { name: 'Afternoon (12PM-5PM)', value: afternoon || 1, color: '#06b6d4', icon: '☀️' },
      { name: 'Evening (5PM-9PM)', value: evening || 1, color: '#f59e0b', icon: '🌆' },
      { name: 'Night (9PM-5AM)', value: night || 1, color: '#a855f7', icon: '🌙' },
    ];
  }, [schedules]);

  return (
    <div className="bg-slate-900/70 backdrop-blur-md rounded-3xl border border-slate-800/90 p-6 shadow-dark-card flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="p-1.5 rounded-xl bg-sky-950 text-sky-400 border border-sky-800">
            <Clock className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              Intake Time Distribution
            </h3>
            <p className="text-xs text-slate-400">
              Daily dose scheduling across times of day
            </p>
          </div>
        </div>

        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={distribution}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {distribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val: any) => [`${val} Scheduled Doses`, 'Frequency']}
                contentStyle={{
                  backgroundColor: '#020617',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                  border: '1px solid #1e293b'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-2">
          {distribution.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 bg-slate-950/60 border border-slate-800/80 p-2 rounded-xl text-xs">
              <span className="text-base">{item.icon}</span>
              <div>
                <p className="font-semibold text-slate-200 leading-none">{item.name.split(' ')[0]}</p>
                <p className="text-[10px] text-slate-400 font-bold mt-0.5">{item.value} daily doses</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
