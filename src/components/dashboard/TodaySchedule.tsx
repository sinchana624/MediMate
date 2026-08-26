import React from 'react';
import { useMedication, TodayDoseItem } from '../../context/MedicationContext';
import { StatusBadge } from '../common/Badge';
import { Pill, CheckCircle2, Clock, Check, Plus, RotateCcw } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import confetti from 'canvas-confetti';

interface TodayScheduleProps {
  onOpenAddMedication: () => void;
}

export const TodaySchedule: React.FC<TodayScheduleProps> = ({ onOpenAddMedication }) => {
  const { todayDoses, markDoseAsTaken, undoDoseStatus, todayStats } = useMedication();
  const { showToast } = useToast();

  const handleTakeDose = (dose: TodayDoseItem) => {
    markDoseAsTaken(dose.scheduleId, dose.time, dose.id);
    showToast(`Dose recorded: ${dose.medicineName} (${dose.time})`, 'success');

    // Trigger celebration confetti if this completes all today's doses
    if (todayStats.remaining === 1) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#14b8a6', '#06b6d4', '#2dd4bf', '#38bdf8', '#fbbf24']
      });
      showToast('🎉 All scheduled doses for today completed!', 'success');
    }
  };

  const handleUndo = (dose: TodayDoseItem) => {
    undoDoseStatus(dose.scheduleId, dose.time);
    showToast(`Reset ${dose.medicineName} back to upcoming`, 'info');
  };

  return (
    <div className="bg-slate-900/70 backdrop-blur-md rounded-3xl border border-slate-800/90 p-5 sm:p-6 shadow-dark-card">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-teal-400" />
            Today's Medication Schedule
          </h2>
          <p className="text-xs text-slate-400 font-medium">
            Track and record your scheduled doses for today
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAddMedication}
          className="text-xs font-bold text-teal-300 hover:text-white bg-teal-950/60 hover:bg-teal-900/80 px-3 py-1.5 rounded-xl border border-teal-800/80 transition-colors flex items-center gap-1 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Dose</span>
        </button>
      </div>

      {todayDoses.length === 0 ? (
        <div className="text-center py-12 px-4 bg-slate-950/40 rounded-2xl border border-dashed border-slate-800">
          <div className="w-12 h-12 rounded-2xl bg-teal-950/60 text-teal-400 mx-auto flex items-center justify-center mb-3 border border-teal-800/60">
            <Pill className="w-6 h-6 -rotate-45" />
          </div>
          <h4 className="text-sm font-bold text-slate-200 mb-1">No medications scheduled for today</h4>
          <p className="text-xs text-slate-400 max-w-sm mx-auto mb-4">
            Add your active medicines or daily supplements to start tracking doses and building your adherence streak.
          </p>
          <button
            type="button"
            onClick={onOpenAddMedication}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 rounded-xl text-xs font-bold shadow-dark-glow transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add First Medication</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {todayDoses.map((dose, idx) => {
            const isTaken = dose.status === 'taken';
            const isUpcoming = dose.status === 'upcoming';
            const isMissed = dose.status === 'missed';

            return (
              <div
                key={`${dose.scheduleId}-${dose.time}-${idx}`}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl border transition-all ${
                  isTaken
                    ? 'bg-emerald-950/25 border-emerald-800/60 text-slate-200'
                    : isMissed
                    ? 'bg-amber-950/25 border-amber-800/60 text-slate-200'
                    : 'bg-slate-950/40 border-slate-800 hover:border-teal-500/50 shadow-dark-sm'
                }`}
              >
                {/* Left info */}
                <div className="flex items-start sm:items-center gap-3.5">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border font-bold ${
                      isTaken
                        ? 'bg-emerald-900/40 text-emerald-400 border-emerald-700/60'
                        : isMissed
                        ? 'bg-amber-900/40 text-amber-400 border-amber-700/60'
                        : 'bg-teal-950/60 text-teal-400 border-teal-800/60'
                    }`}
                  >
                    {isTaken ? (
                      <Check className="w-5 h-5 stroke-[2.5]" />
                    ) : (
                      <Pill className="w-5 h-5 -rotate-45" />
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-extrabold text-white leading-snug">
                        {dose.medicineName}
                      </h4>
                      <StatusBadge status={dose.status} />
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400 font-medium mt-0.5">
                      <span className="font-semibold text-teal-400">{dose.strength} • {dose.dose}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 font-bold text-slate-300">
                        <Clock className="w-3 h-3 text-teal-400" />
                        {dose.time}
                      </span>
                    </div>

                    {dose.instructions && (
                      <p className="text-[11px] text-slate-400 mt-1 italic">
                        ℹ️ {dose.instructions}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Actions */}
                <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800/60">
                  {isTaken ? (
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-800/60 inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Completed
                      </span>
                      <button
                        type="button"
                        onClick={() => handleUndo(dose)}
                        title="Undo taken status"
                        className="p-1.5 text-slate-500 hover:text-amber-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleTakeDose(dose)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 active:scale-98 text-slate-950 px-4 py-2 rounded-xl text-xs font-extrabold shadow-dark-glow transition-all cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Mark as Taken</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
