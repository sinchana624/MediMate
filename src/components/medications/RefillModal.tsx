import React, { useState } from 'react';
import { MedicationSchedule } from '../../types';
import { Modal } from '../common/Modal';
import { useMedication } from '../../context/MedicationContext';
import { useToast } from '../../context/ToastContext';
import { Package, Check } from 'lucide-react';

interface RefillModalProps {
  schedule: MedicationSchedule | null;
  isOpen: boolean;
  onClose: () => void;
}

export const RefillModal: React.FC<RefillModalProps> = ({ schedule, isOpen, onClose }) => {
  const { refillStock } = useMedication();
  const { showToast } = useToast();
  const [amount, setAmount] = useState<number>(30);

  if (!schedule) return null;

  const handleRefill = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0) return;
    refillStock(schedule.id, amount);
    showToast(`Added ${amount} doses to ${schedule.medicineName} stock!`, 'success');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="md"
      title={
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-950/70 text-amber-400 border border-amber-800 flex items-center justify-center font-bold">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <span className="text-lg font-bold text-white">Refill Medication</span>
            <p className="text-xs text-slate-400 font-normal">
              {schedule.medicineName} ({schedule.strength})
            </p>
          </div>
        </div>
      }
    >
      <form onSubmit={handleRefill} className="space-y-4 pt-1 text-slate-200">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs">
          <div className="flex justify-between items-center mb-1">
            <span className="text-slate-400">Current Stock:</span>
            <span className="font-extrabold text-white text-sm">
              {schedule.currentStock} units
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">New Total after refill:</span>
            <span className="font-extrabold text-teal-400 text-sm">
              {schedule.currentStock + amount} units
            </span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
            Doses to Add
          </label>
          <div className="flex items-center gap-2">
            {[10, 20, 30, 60].map(val => (
              <button
                key={val}
                type="button"
                onClick={() => setAmount(val)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  amount === val
                    ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 border-transparent shadow-dark-glow'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                +{val}
              </button>
            ))}
          </div>

          <div className="mt-3">
            <input
              type="number"
              min="1"
              max="500"
              value={amount}
              onChange={e => setAmount(parseInt(e.target.value, 10) || 0)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-hidden focus:border-teal-500"
              placeholder="Or enter custom amount..."
            />
          </div>
        </div>

        <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 shadow-dark-glow transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span>Confirm Refill</span>
          </button>
        </div>
      </form>
    </Modal>
  );
};
