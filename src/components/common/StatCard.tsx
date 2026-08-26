import React, { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  trend?: {
    text: string;
    isPositive?: boolean;
  };
  colorTheme?: 'teal' | 'emerald' | 'blue' | 'purple' | 'amber';
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  colorTheme = 'teal',
  onClick,
}) => {
  const themeStyles = {
    teal: {
      iconBg: 'bg-teal-950/70 text-teal-400 border-teal-800/80 shadow-dark-glow',
      borderHover: 'hover:border-teal-500/60 group-hover:text-teal-400',
    },
    emerald: {
      iconBg: 'bg-emerald-950/70 text-emerald-400 border-emerald-800/80 shadow-dark-glow',
      borderHover: 'hover:border-emerald-500/60 group-hover:text-emerald-400',
    },
    blue: {
      iconBg: 'bg-sky-950/70 text-sky-400 border-sky-800/80 shadow-cyan-glow',
      borderHover: 'hover:border-sky-500/60 group-hover:text-sky-400',
    },
    purple: {
      iconBg: 'bg-purple-950/70 text-purple-400 border-purple-800/80 shadow-purple-glow',
      borderHover: 'hover:border-purple-500/60 group-hover:text-purple-400',
    },
    amber: {
      iconBg: 'bg-amber-950/70 text-amber-400 border-amber-800/80 shadow-amber-glow',
      borderHover: 'hover:border-amber-500/60 group-hover:text-amber-400',
    },
  };

  const selectedTheme = themeStyles[colorTheme];

  return (
    <div
      onClick={onClick}
      className={`group relative bg-slate-900/70 backdrop-blur-md border border-slate-800/90 rounded-3xl p-5 shadow-dark-card hover:shadow-2xl transition-all duration-200 ${
        onClick ? 'cursor-pointer' : ''
      } ${selectedTheme.borderHover}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            {title}
          </p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {value}
            </h3>
            {subtitle && (
              <span className="text-xs text-slate-400 font-medium">{subtitle}</span>
            )}
          </div>
        </div>

        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-transform group-hover:scale-105 ${selectedTheme.iconBg}`}
        >
          {icon}
        </div>
      </div>

      {trend && (
        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-xs">
          <span
            className={`font-semibold ${
              trend.isPositive !== false ? 'text-emerald-400' : 'text-amber-400'
            }`}
          >
            {trend.text}
          </span>
        </div>
      )}
    </div>
  );
};
