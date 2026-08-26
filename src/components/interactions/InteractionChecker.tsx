import React, { useState } from 'react';
import { MEDICINES_DATA } from '../../data/medicinesData';
import { findDrugInteraction, POPULAR_INTERACTION_PRESETS } from '../../data/interactionsData';
import { DrugInteraction } from '../../types';
import { InteractionResultCard } from './InteractionResultCard';
import { AlertOctagon, ArrowRightLeft, Search, Pill } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const InteractionChecker: React.FC = () => {
  const { showToast } = useToast();
  const [medAId, setMedAId] = useState<string>('ibuprofen');
  const [medBId, setMedBId] = useState<string>('aspirin');
  const [interactionResult, setInteractionResult] = useState<DrugInteraction | null>(() =>
    findDrugInteraction('ibuprofen', 'aspirin')
  );

  const medA = MEDICINES_DATA.find(m => m.id === medAId);
  const medB = MEDICINES_DATA.find(m => m.id === medBId);

  const handleCheck = () => {
    if (!medAId || !medBId) {
      showToast('Please select both medicines to run interaction check', 'warning');
      return;
    }
    if (medAId === medBId) {
      showToast('Please select two different medicines', 'warning');
      return;
    }
    const result = findDrugInteraction(medAId, medBId);
    setInteractionResult(result);
    if (result) {
      showToast(`Analyzed ${result.drugAName} + ${result.drugBName}: ${result.severity.toUpperCase()} risk found`, result.severity === 'high' ? 'error' : 'warning');
    } else {
      showToast('No known interaction found between selected drugs', 'success');
    }
  };

  const handleSwap = () => {
    const temp = medAId;
    setMedAId(medBId);
    setMedBId(temp);
    const result = findDrugInteraction(medBId, temp);
    setInteractionResult(result);
  };

  const handlePresetClick = (aId: string, bId: string) => {
    setMedAId(aId);
    setMedBId(bId);
    const result = findDrugInteraction(aId, bId);
    setInteractionResult(result);
    showToast(`Loaded: ${aId} + ${bId}`, 'info');
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-gradient-to-r from-[#0f172a] via-[#111e38] to-[#0c1a2e] border border-slate-800/80 rounded-3xl p-6 sm:p-8 text-white shadow-dark-card">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <AlertOctagon className="w-3.5 h-3.5 text-teal-400" />
            Safety Checker
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
          Drug Interaction Checker
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mt-1 leading-relaxed">
          Select two medicines to evaluate potential pharmacological conflicts, duplicate mechanism risks, and contraindications.
        </p>
      </div>

      {/* Selector Container */}
      <div className="bg-slate-900/70 backdrop-blur-md rounded-3xl border border-slate-800/90 p-6 shadow-dark-card space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
          {/* Medicine 1 */}
          <div className="md:col-span-5 space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Pill className="w-3.5 h-3.5 text-teal-400" />
              Medicine 1
            </label>
            <select
              value={medAId}
              onChange={e => {
                setMedAId(e.target.value);
                const res = findDrugInteraction(e.target.value, medBId);
                setInteractionResult(res);
              }}
              className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3 text-sm font-semibold text-white focus:outline-hidden focus:border-teal-500 transition-colors"
            >
              <option value="">Select First Medicine...</option>
              {MEDICINES_DATA.map(m => (
                <option key={m.id} value={m.id}>
                  {m.genericName} ({m.strength}) • {m.categoryLabel}
                </option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <div className="md:col-span-1 flex justify-center">
            <button
              type="button"
              onClick={handleSwap}
              title="Swap Medicines"
              className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all border border-slate-700 cursor-pointer active:scale-95"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Medicine 2 */}
          <div className="md:col-span-5 space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Pill className="w-3.5 h-3.5 text-teal-400" />
              Medicine 2
            </label>
            <select
              value={medBId}
              onChange={e => {
                setMedBId(e.target.value);
                const res = findDrugInteraction(medAId, e.target.value);
                setInteractionResult(res);
              }}
              className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3 text-sm font-semibold text-white focus:outline-hidden focus:border-teal-500 transition-colors"
            >
              <option value="">Select Second Medicine...</option>
              {MEDICINES_DATA.map(m => (
                <option key={m.id} value={m.id}>
                  {m.genericName} ({m.strength}) • {m.categoryLabel}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Check Button & Presets */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
              Quick Test:
            </span>
            {POPULAR_INTERACTION_PRESETS.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handlePresetClick(preset.drugAId, preset.drugBId)}
                className="text-[11px] font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white px-2.5 py-1 rounded-xl border border-slate-700 transition-colors cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCheck}
            className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 active:scale-98 text-slate-950 rounded-xl text-xs sm:text-sm font-extrabold shadow-dark-glow transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <Search className="w-4 h-4 stroke-[2.5]" />
            <span>Check Interaction</span>
          </button>
        </div>
      </div>

      {/* Results View */}
      <InteractionResultCard
        interaction={interactionResult}
        medAName={medA ? medA.genericName : 'Medicine 1'}
        medBName={medB ? medB.genericName : 'Medicine 2'}
      />
    </div>
  );
};
