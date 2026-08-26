import React from 'react';
import { MedicationSchedule } from '../../types';
import { formatTimeString, useMedication } from '../../context/MedicationContext';
import { Pill, Clock, Edit2, Trash2, PlusCircle, AlertTriangle, CheckCircle2, Calendar } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

interface MedicationCardProps {
  schedule: MedicationSchedule;
  onEdit: (schedule: MedicationSchedule) => void;
  onRefill: (schedule: MedicationSchedule) => void;
}

export const MedicationCard: React.FC<MedicationCardProps> = ({
  schedule,
  onEdit,
  onRefill,
}) => {
  const { deleteSchedule, markDoseAsTaken } = useMedication();
  const { showToast } = useToast();

  const isLowStock = schedule.currentStock <= 3;
  const isOutOfStock = schedule.currentStock <= 0;

  const availability = isOutOfStock
    ? { label: 'Out of stock', tone: 'bg-rose-950/60 text-rose-300 border border-rose-800/70' }
    : isLowStock
    ? { label: 'Low stock', tone: 'bg-amber-950/60 text-amber-300 border border-amber-800/70' }
    : { label: 'In stock', tone: 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/70' };

  const calculateDaysRemaining = (): string => {
    if (schedule.endDate) {
      const today = new Date();
      const end = new Date(schedule.endDate);
      const diffTime = end.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays <= 0) return 'Course ended';
      return `${diffDays} days remaining`;
    }
    const dailyDoses = schedule.times.length || 1;
    const daysByStock = Math.floor(schedule.currentStock / dailyDoses);
    return `~${daysByStock} days of stock`;
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to remove ${schedule.medicineName} from your schedule?`)) {
      deleteSchedule(schedule.id);
      showToast(`${schedule.medicineName} removed from schedule`, 'info');
    }
  };

  const handleQuickTake = () => {
    if (schedule.times.length > 0) {
      markDoseAsTaken(schedule.id, schedule.times[0]);
      showToast(`Dose of ${schedule.medicineName} marked as taken! 💊`, 'success');
    }
  };

  const getTimeIcon = (timeStr: string) => {
    const raw = timeStr.includes(':') ? parseInt(timeStr.split(':')[0], 10) : 12;
    if (raw >= 5 && raw < 12) return '🌅';
    if (raw >= 12 && raw < 17) return '☀️';
    if (raw >= 17 && raw < 21) return '🌆';
    return '🌙';
  };

  return (
    <div className={`relative overflow-hidden bg-slate-900/70 backdrop-blur-md rounded-[28px] border ${isLowStock ? 'border-amber-500/60 shadow-amber-glow' : 'border-slate-800/90'} p-5 shadow-dark-card hover:shadow-2xl transition-all flex flex-col justify-between`}>
      <div className={`absolute inset-x-0 top-0 h-1 ${isLowStock ? 'bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-400' : 'bg-gradient-to-r from-teal-400 via-cyan-500 to-blue-500'}`} />
      <div>
        {/* Top bar: Medicine Name + Actions */}
        <div className="flex items-start justify-between gap-2 mb-3 pt-1">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center font-bold ${isLowStock ? 'bg-amber-950/70 text-amber-400 border-amber-800/80' : 'bg-teal-950/70 text-teal-400 border-teal-800/80'}`}>
              <Pill className="w-5 h-5 -rotate-45" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                {schedule.medicineName}
              </h3>
              <p className="text-xs text-teal-400 font-semibold">
                {schedule.strength} • {schedule.dose}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onEdit(schedule)}
              title="Edit Medication"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-950/50 px-2.5 py-1.5 text-[10px] font-bold text-slate-300 hover:border-teal-500/60 hover:text-teal-300 transition-colors cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5" />
              Edit
            </button>
            <button
              type="button"
              onClick={handleDelete}
              title="Delete Medication"
              className="inline-flex items-center gap-1 rounded-xl border border-rose-800/70 bg-rose-950/30 px-2.5 py-1.5 text-[10px] font-bold text-rose-300 hover:bg-rose-900/40 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete
            </button>
          </div>
        </div>

        {/* Times chips */}
        <div className="mb-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-400" /> Daily Schedule ({schedule.frequency})
          </p>
          <div className="flex flex-wrap gap-1.5">
            {schedule.times.map((t, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-950 border border-slate-800 rounded-xl text-xs font-semibold text-slate-200"
              >
                <span>{getTimeIcon(t)}</span>
                <span>{formatTimeString(t)}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Instructions */}
        {schedule.instructions && (
          <p className="text-xs text-slate-400 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/80 mb-3 leading-relaxed">
            ℹ️ {schedule.instructions}
          </p>
        )}
      </div>

      {/* Card Footer: Stock & Duration */}
      <div className="pt-3 border-t border-slate-800 space-y-3">
        <div className="flex items-center justify-between text-xs gap-2">
          <div className="flex items-center gap-1.5 text-slate-400 font-medium min-w-0">
            <Calendar className="w-3.5 h-3.5 text-teal-400 shrink-0" />
            <span className="truncate">{calculateDaysRemaining()}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className={`inline-flex items-center font-bold px-2 py-0.5 rounded-md text-[11px] ${availability.tone}`}>
              {availability.label}
            </span>
            <span className="font-bold text-slate-200 text-[11px]">
              {schedule.currentStock} doses
            </span>
          </div>
        </div>

        {/* Low stock notice banner */}
        {isLowStock && (
          <div className="bg-amber-950/40 border border-amber-700/60 rounded-xl p-2.5 flex items-center justify-between text-xs text-amber-200">
            <div className="flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="font-semibold text-[11px]">Low Supply ({schedule.currentStock} left)</span>
            </div>
            <button
              type="button"
              onClick={() => onRefill(schedule)}
              className="text-[11px] font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 px-2 py-1 rounded-lg transition-colors cursor-pointer"
            >
              Refill Stock
            </button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => onRefill(schedule)}
            className="text-xs font-semibold text-slate-300 hover:text-teal-300 inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-slate-700 bg-slate-950/50 hover:border-teal-500/50 transition-colors cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Refill</span>
          </button>

          <button
            type="button"
            onClick={handleQuickTake}
            className="flex-1 text-xs font-extrabold bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 py-2.5 px-3 rounded-xl shadow-dark-glow transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
          >
            <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Mark Dose Taken</span>
          </button>
        </div>
      </div>
    </div>
  );
};
