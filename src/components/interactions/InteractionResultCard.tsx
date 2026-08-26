import React from 'react';
import { DrugInteraction } from '../../types';
import { SeverityBadge } from '../common/Badge';
import { AlertTriangle, ShieldAlert, CheckCircle2, Info, BookOpen, AlertOctagon } from 'lucide-react';

interface InteractionResultCardProps {
  interaction: DrugInteraction | null;
  medAName: string;
  medBName: string;
}

export const InteractionResultCard: React.FC<InteractionResultCardProps> = ({
  interaction,
  medAName,
  medBName,
}) => {
  if (!medAName || !medBName) {
    return (
      <div className="bg-slate-900/40 border-2 border-dashed border-slate-800 rounded-3xl p-8 text-center text-slate-400">
        <AlertOctagon className="w-10 h-10 text-slate-600 mx-auto mb-3" />
        <h4 className="text-base font-bold text-slate-200">Select Two Medicines to Check</h4>
        <p className="text-xs text-slate-400 max-w-md mx-auto mt-1">
          Choose Medicine 1 and Medicine 2 from the dropdowns above to analyze potential interactions, risks, and precautions.
        </p>
      </div>
    );
  }

  if (!interaction) {
    return (
      <div className="bg-emerald-950/20 border border-emerald-800/60 rounded-3xl p-6 sm:p-8 shadow-dark-card">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0 shadow-dark-glow font-bold">
            <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950/80 border border-emerald-700/80 px-2.5 py-0.5 rounded-full">
                No Known Interaction
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold text-white">
              {medAName} + {medBName}
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              No documented major drug-drug interactions found between <strong>{medAName}</strong> and <strong>{medBName}</strong> in the reference database. Standard therapeutic doses are compatible.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const severityConfigs = {
    high: {
      border: 'border-rose-500/60 bg-rose-950/25 shadow-rose-900/30',
      iconBg: 'bg-rose-500 text-slate-950 shadow-rose-500/30',
      icon: <ShieldAlert className="w-6 h-6 stroke-[2.5]" />,
      badge: 'High Risk Interaction',
    },
    moderate: {
      border: 'border-amber-500/60 bg-amber-950/25 shadow-amber-900/30',
      iconBg: 'bg-amber-500 text-slate-950 shadow-amber-500/30',
      icon: <AlertTriangle className="w-6 h-6 stroke-[2.5]" />,
      badge: 'Moderate Interaction',
    },
    mild: {
      border: 'border-sky-500/60 bg-sky-950/25 shadow-cyan-glow',
      iconBg: 'bg-sky-500 text-slate-950 shadow-sky-500/30',
      icon: <Info className="w-6 h-6 stroke-[2.5]" />,
      badge: 'Minor / Complementary Regimen',
    },
    none: {
      border: 'border-emerald-500/60 bg-emerald-950/25 shadow-emerald-900/30',
      iconBg: 'bg-emerald-500 text-slate-950 shadow-emerald-500/30',
      icon: <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />,
      badge: 'Compatible Regimen',
    },
  };

  const config = severityConfigs[interaction.severity] || severityConfigs.moderate;

  return (
    <div className={`rounded-3xl border ${config.border} p-6 sm:p-8 shadow-dark-card transition-all space-y-6 bg-slate-900/80 backdrop-blur-md`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 font-bold ${config.iconBg}`}>
            {config.icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-black text-white">
                {interaction.drugAName} &amp; {interaction.drugBName}
              </span>
              <SeverityBadge severity={interaction.severity} />
            </div>
            <p className="text-xs text-slate-400 mt-0.5 font-medium">
              Interaction Safety Report
            </p>
          </div>
        </div>
      </div>

      {/* Headline & Clinical Description */}
      <div className="space-y-2 bg-slate-950/50 p-4 rounded-2xl border border-slate-800">
        <h4 className="text-sm sm:text-base font-extrabold text-white leading-snug">
          {interaction.headline}
        </h4>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {interaction.description}
        </p>
      </div>

      {/* Mechanism & Clinical Precaution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-950/40 rounded-2xl border border-slate-800 p-4 space-y-1.5">
          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-teal-400" />
            Mechanism
          </h5>
          <p className="text-xs text-slate-300 leading-relaxed">
            {interaction.mechanism}
          </p>
        </div>

        <div className="bg-teal-950/30 rounded-2xl border border-teal-800/60 p-4 space-y-1.5">
          <h5 className="text-xs font-bold uppercase tracking-wider text-teal-300 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-teal-400" />
            Clinical Guidance
          </h5>
          <p className="text-xs text-teal-200/90 font-medium leading-relaxed">
            {interaction.clinicalPrecaution}
          </p>
        </div>
      </div>
    </div>
  );
};
