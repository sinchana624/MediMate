import React from 'react';
import { Medicine } from '../../types';
import { Modal } from '../common/Modal';
import { Badge } from '../common/Badge';
import { 
  Heart, 
  Sparkles, 
  Plus, 
  Pill, 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2
} from 'lucide-react';
import { useMedication } from '../../context/MedicationContext';

interface MedicineDetailModalProps {
  medicine: Medicine | null;
  isOpen: boolean;
  onClose: () => void;
  onExplain: (medicine: Medicine) => void;
  onAddToSchedule: (medicine: Medicine) => void;
}

export const MedicineDetailModal: React.FC<MedicineDetailModalProps> = ({
  medicine,
  isOpen,
  onClose,
  onExplain,
  onAddToSchedule,
}) => {
  const { isFavorite, toggleFavorite } = useMedication();

  if (!medicine) return null;

  const favorite = isFavorite(medicine.id);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="3xl"
      title={
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-teal-950/70 text-teal-400 border border-teal-800/80 flex items-center justify-center font-bold">
            <Pill className="w-5 h-5 -rotate-45" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold text-white">
                {medicine.genericName}
              </span>
              <Badge variant="primary" size="sm">
                {medicine.categoryLabel}
              </Badge>
            </div>
            <p className="text-xs text-slate-400 font-normal">
              {medicine.drugClass}
            </p>
          </div>
        </div>
      }
    >
      <div className="space-y-6 pb-2 text-slate-200">
        {/* Top Quick Overview Banner */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-900/80 border border-slate-800 rounded-2xl p-4 text-xs">
          <div>
            <p className="text-slate-400 font-semibold uppercase text-[10px]">Dosage Form</p>
            <p className="font-bold text-white mt-0.5">{medicine.dosageForm}</p>
          </div>
          <div>
            <p className="text-slate-400 font-semibold uppercase text-[10px]">Strength</p>
            <p className="font-bold text-white mt-0.5">{medicine.strength}</p>
          </div>
          <div>
            <p className="text-slate-400 font-semibold uppercase text-[10px]">Route</p>
            <p className="font-bold text-white mt-0.5">{medicine.route}</p>
          </div>
          <div>
            <p className="text-slate-400 font-semibold uppercase text-[10px]">Brand Names</p>
            <p className="font-bold text-white mt-0.5 truncate" title={medicine.brandNames.join(', ')}>
              {medicine.brandNames.slice(0, 2).join(', ')}...
            </p>
          </div>
        </div>

        {/* Action Buttons Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-900/60 rounded-2xl border border-slate-800">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleFavorite(medicine.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                favorite
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'bg-slate-800 text-slate-300 hover:bg-rose-950/40 hover:text-rose-400 border border-slate-700'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${favorite ? 'fill-white' : ''}`} />
              <span>{favorite ? 'Favorited' : 'Add to Favorites'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onExplain(medicine);
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white shadow-purple-glow transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Explain Simply</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onAddToSchedule(medicine);
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 shadow-dark-glow transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>Add to My Schedule</span>
          </button>
        </div>

        {/* 1. Uses Section */}
        <div className="bg-slate-900/70 rounded-2xl border border-slate-800 p-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-3">
            <span className="p-1 rounded-lg bg-teal-950/70 text-teal-400 border border-teal-800/80">💊</span>
            Therapeutic Uses &amp; Indications
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
            {medicine.uses.map((use, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{use}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 2. Dosage & Administration */}
        <div className="bg-slate-900/70 rounded-2xl border border-slate-800 p-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-2">
            <span className="p-1 rounded-lg bg-sky-950/70 text-sky-400 border border-sky-800/80">📋</span>
            Dosage &amp; Administration
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed bg-sky-950/30 p-3 rounded-xl border border-sky-900/50">
            {medicine.generalDosage}
          </p>
        </div>

        {/* 3. Side Effects (Common vs Serious) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Common */}
          <div className="bg-amber-950/20 rounded-2xl border border-amber-800/50 p-4">
            <h4 className="text-xs font-bold text-amber-300 flex items-center gap-1.5 mb-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Common Side Effects
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {medicine.commonSideEffects.map((se, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>{se}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Serious Adverse */}
          <div className="bg-rose-950/20 rounded-2xl border border-rose-800/50 p-4">
            <h4 className="text-xs font-bold text-rose-300 flex items-center gap-1.5 mb-2.5">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              Serious Adverse Effects
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {medicine.seriousAdverseEffects.map((sae, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  <span>{sae}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4. Contraindications & Precautions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-slate-900/70 rounded-2xl border border-slate-800 p-4">
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5 mb-2">
              <span className="text-rose-400">🚫</span> Contraindications
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {medicine.contraindications.map((c, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold">•</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-900/70 rounded-2xl border border-slate-800 p-4">
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5 mb-2">
              <span className="text-teal-400">🛡</span> Key Precautions
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {medicine.precautions.map((p, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-teal-400 font-bold">•</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 5. Drug Interactions & Storage */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-slate-900/70 rounded-2xl border border-slate-800 p-4">
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5 mb-2">
              <span className="text-purple-400">🔄</span> Potential Interactions
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {medicine.drugInteractions.map((inter, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-purple-400 font-bold">•</span>
                  <span>{inter}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-900/70 rounded-2xl border border-slate-800 p-4">
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5 mb-2">
              <span className="text-amber-400">📦</span> Storage Instructions
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {medicine.storage}
            </p>
          </div>
        </div>
      </div>
    </Modal>
  );
};
