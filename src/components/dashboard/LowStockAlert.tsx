import React from 'react';
import { useMedication } from '../../context/MedicationContext';
import { MedicationSchedule } from '../../types';
import { AlertTriangle, Package } from 'lucide-react';

interface LowStockAlertProps {
  onRefill: (schedule: MedicationSchedule) => void;
  onNavigateMedications: () => void;
}

export const LowStockAlert: React.FC<LowStockAlertProps> = ({
  onRefill,
  onNavigateMedications,
}) => {
  const { lowStockMedications } = useMedication();

  if (lowStockMedications.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-slate-900/60 border border-amber-500/50 rounded-3xl p-5 shadow-amber-glow">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-amber-glow font-bold">
            <AlertTriangle className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-extrabold text-amber-200">
                Low Medication Supply Alert
              </h4>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold">
                {lowStockMedications.length} {lowStockMedications.length === 1 ? 'Medication' : 'Medications'} Low
              </span>
            </div>
            <p className="text-xs text-amber-200/80 mt-0.5 leading-relaxed">
              {lowStockMedications.map(m => `${m.medicineName} (${m.currentStock} doses remaining)`).join(', ')}. Please refill your supply to avoid missing scheduled doses.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => onRefill(lowStockMedications[0])}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 active:scale-98 text-slate-950 rounded-xl text-xs font-bold shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Package className="w-3.5 h-3.5" />
            <span>Refill {lowStockMedications[0].medicineName}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
