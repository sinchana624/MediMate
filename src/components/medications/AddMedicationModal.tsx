import React, { useState, useEffect } from 'react';
import { MedicationSchedule, Medicine } from '../../types';
import { MEDICINES_DATA } from '../../data/medicinesData';
import { Modal } from '../common/Modal';
import { useMedication, formatTimeString } from '../../context/MedicationContext';
import { useToast } from '../../context/ToastContext';
import { Pill, Clock, Calendar, Plus, Trash2 } from 'lucide-react';

interface AddMedicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMedicine?: Medicine | null;
  editingSchedule?: MedicationSchedule | null;
}

export const AddMedicationModal: React.FC<AddMedicationModalProps> = ({
  isOpen,
  onClose,
  initialMedicine,
  editingSchedule,
}) => {
  const { addSchedule, updateSchedule } = useMedication();
  const { showToast } = useToast();

  const [selectedMedicineId, setSelectedMedicineId] = useState<string>('');
  const [customName, setCustomName] = useState<string>('');
  const [strength, setStrength] = useState<string>('500 mg');
  const [dose, setDose] = useState<string>('1 tablet');
  const [frequency, setFrequency] = useState<string>('Twice daily');
  const [times, setTimes] = useState<string[]>(['08:00', '20:00']);
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState<string>('');
  const [currentStock, setCurrentStock] = useState<number>(20);
  const [instructions, setInstructions] = useState<string>('Take with water after meals');

  // Prepopulate when modal opens
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (editingSchedule) {
      setSelectedMedicineId(editingSchedule.medicineId || 'custom');
      setCustomName(editingSchedule.medicineName);
      setStrength(editingSchedule.strength);
      setDose(editingSchedule.dose);
      setFrequency(editingSchedule.frequency);
      setTimes(editingSchedule.times);
      setStartDate(editingSchedule.startDate || today);
      setEndDate(editingSchedule.endDate || '');
      setCurrentStock(editingSchedule.currentStock);
      setInstructions(editingSchedule.instructions || '');
    } else if (initialMedicine) {
      setSelectedMedicineId(initialMedicine.id);
      setCustomName(initialMedicine.genericName);
      setStrength(initialMedicine.strength.split('/')[0].trim());
      setDose(`1 ${initialMedicine.dosageForm.toLowerCase().includes('capsule') ? 'capsule' : initialMedicine.dosageForm.toLowerCase().includes('inhaler') ? 'puff' : 'tablet'}`);
      setFrequency('Twice daily');
      setTimes(['08:00', '20:00']);
      setStartDate(today);
      setEndDate(new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]);
      setCurrentStock(20);
      setInstructions('Take with water after meals');
    } else {
      setSelectedMedicineId('paracetamol');
      const med = MEDICINES_DATA.find(m => m.id === 'paracetamol');
      setCustomName(med ? med.genericName : 'Paracetamol');
      setStrength('500 mg');
      setDose('1 tablet');
      setFrequency('Twice daily');
      setTimes(['08:00', '20:00']);
      setStartDate(today);
      setEndDate(new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]);
      setCurrentStock(20);
      setInstructions('Take with water after meals');
    }
  }, [initialMedicine, editingSchedule, isOpen]);

  const handleFrequencyChange = (newFreq: string) => {
    setFrequency(newFreq);
    switch (newFreq) {
      case 'Once daily':
        setTimes(['08:00']);
        break;
      case 'Twice daily':
        setTimes(['08:00', '20:00']);
        break;
      case 'Three times daily':
        setTimes(['08:00', '14:00', '20:00']);
        break;
      case 'Four times daily':
        setTimes(['08:00', '12:00', '16:00', '20:00']);
        break;
      case 'As needed':
        setTimes(['08:00']);
        break;
      default:
        break;
    }
  };

  const handleMedicineSelect = (id: string) => {
    setSelectedMedicineId(id);
    if (id === 'custom') {
      setCustomName('');
    } else {
      const found = MEDICINES_DATA.find(m => m.id === id);
      if (found) {
        setCustomName(found.genericName);
        setStrength(found.strength.split('/')[0].trim());
        setDose(`1 ${found.dosageForm.toLowerCase().includes('capsule') ? 'capsule' : found.dosageForm.toLowerCase().includes('inhaler') ? 'puff' : 'tablet'}`);
      }
    }
  };

  const handleTimeChange = (index: number, value: string) => {
    const updated = [...times];
    updated[index] = value;
    setTimes(updated);
  };

  const handleAddTime = () => {
    setTimes([...times, '12:00']);
  };

  const handleRemoveTime = (index: number) => {
    if (times.length <= 1) return;
    setTimes(times.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) {
      showToast('Please enter a medicine name', 'warning');
      return;
    }

    if (editingSchedule) {
      updateSchedule(editingSchedule.id, {
        medicineName: customName,
        strength,
        dose,
        frequency,
        times,
        startDate,
        endDate: endDate || undefined,
        currentStock,
        instructions
      });
      showToast(`${customName} schedule updated`, 'success', 'Updated');
    } else {
      addSchedule({
        medicineId: selectedMedicineId !== 'custom' ? selectedMedicineId : undefined,
        medicineName: customName,
        genericName: customName,
        strength,
        dose,
        frequency,
        times,
        startDate,
        endDate: endDate || undefined,
        currentStock,
        initialStock: currentStock,
        instructions
      });
      showToast(`${customName} added to schedule`, 'success', 'Medication Added');
    }

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="2xl"
      title={
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-teal-950/70 text-teal-400 border border-teal-800 flex items-center justify-center font-bold">
            <Pill className="w-5 h-5 -rotate-45" />
          </div>
          <div>
            <span className="text-lg font-bold text-white">
              {editingSchedule ? 'Edit Medication Schedule' : 'Add New Medication'}
            </span>
            <p className="text-xs text-slate-400 font-normal">
              Set dosage, daily schedule times, and inventory tracking
            </p>
          </div>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4 pt-1 text-slate-200">
        {/* Medicine Selector */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
            Select Medicine or Custom
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <select
              value={selectedMedicineId}
              onChange={e => handleMedicineSelect(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium text-white focus:outline-hidden focus:border-teal-500 transition-colors"
            >
              <option value="custom">✏️ Custom Medicine...</option>
              <optgroup label="Medicines Database (20+ Drugs)">
                {MEDICINES_DATA.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.genericName} ({m.categoryLabel})
                  </option>
                ))}
              </optgroup>
            </select>

            <input
              type="text"
              required
              placeholder="Medicine Name (e.g. Paracetamol)"
              value={customName}
              onChange={e => setCustomName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium text-white focus:outline-hidden focus:border-teal-500 transition-colors placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Strength and Dose */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Strength
            </label>
            <input
              type="text"
              placeholder="e.g. 500 mg, 10 mg"
              value={strength}
              onChange={e => setStrength(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-hidden focus:border-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Dose per intake
            </label>
            <input
              type="text"
              placeholder="e.g. 1 tablet, 2 puffs, 5 ml"
              value={dose}
              onChange={e => setDose(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-hidden focus:border-teal-500"
            />
          </div>
        </div>

        {/* Frequency */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
            Frequency
          </label>
          <select
            value={frequency}
            onChange={e => handleFrequencyChange(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm font-medium text-white focus:outline-hidden focus:border-teal-500"
          >
            <option value="Once daily">Once daily (1x per day)</option>
            <option value="Twice daily">Twice daily (2x per day - morning &amp; evening)</option>
            <option value="Three times daily">Three times daily (3x per day)</option>
            <option value="Four times daily">Four times daily (4x per day)</option>
            <option value="As needed">As needed (PRN)</option>
          </select>
        </div>

        {/* Times */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-3.5">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-teal-400" />
              Scheduled Intake Times
            </label>
            <button
              type="button"
              onClick={handleAddTime}
              className="text-[11px] font-bold text-teal-400 hover:text-teal-300 inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3 h-3" /> Add Time
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {times.map((t, idx) => (
              <div key={idx} className="flex items-center gap-1 bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1">
                <input
                  type="time"
                  value={t}
                  onChange={e => handleTimeChange(idx, e.target.value)}
                  className="text-xs font-semibold text-white bg-transparent focus:outline-hidden"
                />
                <span className="text-[10px] text-slate-400 font-medium">
                  ({formatTimeString(t)})
                </span>
                {times.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveTime(idx)}
                    className="text-slate-500 hover:text-rose-400 p-0.5 rounded-sm cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Start Date & End Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-teal-400" /> Start Date
            </label>
            <input
              type="date"
              required
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-hidden focus:border-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-teal-400" /> End Date (Optional)
            </label>
            <input
              type="date"
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-hidden focus:border-teal-500"
            />
          </div>
        </div>

        {/* Stock tracking */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Current Stock (Units)
            </label>
            <input
              type="number"
              min="0"
              value={currentStock}
              onChange={e => setCurrentStock(parseInt(e.target.value, 10) || 0)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-hidden focus:border-teal-500"
            />
            <p className="text-[10px] text-slate-400 mt-1">
              Low-stock alert triggers at ≤3 doses.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Instructions (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Take with food, Take before bedtime"
              value={instructions}
              onChange={e => setInstructions(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-hidden focus:border-teal-500 placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Modal Buttons */}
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
            className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 shadow-dark-glow transition-all cursor-pointer"
          >
            {editingSchedule ? 'Save Changes' : 'Save Medication'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
