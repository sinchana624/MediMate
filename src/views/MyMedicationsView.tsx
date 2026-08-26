import React from 'react';
import { useMedication } from '../context/MedicationContext';
import { MedicationCard } from '../components/medications/MedicationCard';
import { MedicationHistory } from '../components/medications/MedicationHistory';
import { LowStockAlert } from '../components/dashboard/LowStockAlert';
import { Pill, Plus, Calendar } from 'lucide-react';
import { MedicationSchedule } from '../types';

interface MyMedicationsViewProps {
  onOpenAddMedication: () => void;
  onEditMedication: (schedule: MedicationSchedule) => void;
  onRefillMedication: (schedule: MedicationSchedule) => void;
}

export const MyMedicationsView: React.FC<MyMedicationsViewProps> = ({
  onOpenAddMedication,
  onEditMedication,
  onRefillMedication,
}) => {
  const { schedules } = useMedication();

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#0f172a] via-[#111e38] to-[#0c1a2e] border border-slate-800/80 rounded-3xl p-6 sm:p-8 text-white shadow-dark-card">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Pill className="w-3.5 h-3.5 text-teal-400" />
              Active Regimen
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            My Medications
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Manage your daily doses, track inventory counts, review intake logs, and stay on schedule.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAddMedication}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 active:scale-98 text-slate-950 px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold shadow-dark-glow transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>+ Add Medication</span>
        </button>
      </div>

      {/* Low Stock Warning */}
      <LowStockAlert
        onRefill={onRefillMedication}
        onNavigateMedications={() => {}}
      />

      {/* Active Schedules Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/50 px-4 py-3">
          <div>
            <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-400" />
              Active Medications ({schedules.length})
            </h2>
            <p className="text-xs text-slate-400 font-medium">
              Track stock, edit doses, and remove medications anytime.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAddMedication}
            className="inline-flex items-center gap-2 rounded-xl border border-teal-500/40 bg-teal-500/10 px-3 py-2 text-[11px] font-bold text-teal-300 hover:bg-teal-500/20 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add new
          </button>
        </div>

        {schedules.length === 0 ? (
          <div className="text-center py-16 px-4 bg-slate-900/40 rounded-3xl border border-dashed border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-teal-950/60 text-teal-400 mx-auto flex items-center justify-center mb-3 border border-teal-800">
              <Pill className="w-6 h-6 -rotate-45" />
            </div>
            <h4 className="text-base font-bold text-slate-200">No active medications configured</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-4">
              Add your first medicine or daily supplement to start managing schedules.
            </p>
            <button
              type="button"
              onClick={onOpenAddMedication}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 rounded-xl text-xs font-extrabold shadow-dark-glow transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Medication</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {schedules.map(schedule => (
              <MedicationCard
                key={schedule.id}
                schedule={schedule}
                onEdit={onEditMedication}
                onRefill={onRefillMedication}
              />
            ))}
          </div>
        )}
      </div>

      {/* Medication Intake History Section */}
      <div className="pt-4">
        <MedicationHistory />
      </div>
    </div>
  );
};
