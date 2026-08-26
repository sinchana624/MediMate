import React, { useState, useEffect } from 'react';
import { Medicine } from '../../types';
import { Modal } from '../common/Modal';
import { explainService, SimpleExplanationResult } from '../../services/explainService';
import { Sparkles, CheckCircle2, Copy, Check, Plus, BookOpen, Lightbulb } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

interface ExplainSimplyModalProps {
  medicine: Medicine | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToSchedule?: (medicine: Medicine) => void;
}

export const ExplainSimplyModal: React.FC<ExplainSimplyModalProps> = ({
  medicine,
  isOpen,
  onClose,
  onAddToSchedule,
}) => {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<SimpleExplanationResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (medicine && isOpen) {
      setLoading(true);
      explainService.explainMedicine(medicine)
        .then(res => {
          setResult(res);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [medicine, isOpen]);

  if (!medicine) return null;

  const handleCopy = () => {
    if (!result) return;
    const textToCopy = `Explain Simply: ${result.medicineName}\n\nSimple Summary: ${result.simpleLanguage}\n\nKey Points:\n${result.keyTakeaways.map(k => `• ${k}`).join('\n')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    showToast('Explanation copied to clipboard', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="2xl"
      title={
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-950/80 text-purple-400 border border-purple-800 flex items-center justify-center shadow-purple-glow">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-white">Explain Simply</span>
              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded-full">
                AI Companion
              </span>
            </div>
            <p className="text-xs text-slate-400 font-normal">
              Translating complex terminology into plain language
            </p>
          </div>
        </div>
      }
    >
      {loading ? (
        <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-10 h-10 border-3 border-purple-900 border-t-purple-400 rounded-full animate-spin shadow-purple-glow" />
          <p className="text-xs font-semibold text-slate-300">
            Translating pharmacological data for {medicine.genericName}...
          </p>
        </div>
      ) : result ? (
        <div className="space-y-5">
          {/* Side by side / Comparison Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Technical View */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                  <span>Technical Medical Terms</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "{result.technicalSummary}"
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-800 text-[11px] text-slate-500 font-medium">
                Drug Class: {result.drugClass}
              </div>
            </div>

            {/* Plain English View */}
            <div className="bg-gradient-to-br from-purple-950/40 via-slate-900 to-teal-950/30 border border-purple-500/40 rounded-2xl p-4 shadow-purple-glow flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-purple-300 uppercase tracking-wider mb-2">
                  <Lightbulb className="w-4 h-4 text-purple-400" />
                  <span>Plain-English Meaning</span>
                </div>
                <p className="text-sm font-semibold text-white leading-relaxed">
                  {result.simpleLanguage}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-purple-900/60 text-[11px] text-teal-300 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                <span>Easy to understand</span>
              </div>
            </div>
          </div>

          {/* Key Practical Takeaways */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-400 shadow-dark-glow" />
              What You Need To Know
            </h4>
            <div className="space-y-2">
              {result.keyTakeaways.map((point, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 bg-slate-950/50 p-2.5 rounded-xl border border-slate-800 text-xs text-slate-300 font-medium"
                >
                  <span className="w-5 h-5 rounded-lg bg-teal-950 text-teal-300 border border-teal-800 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-snug">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded-xl transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Summary'}</span>
            </button>

            {onAddToSchedule && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAddToSchedule(medicine);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 px-4 py-2 rounded-xl shadow-dark-glow transition-all cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 stroke-[3]" />
                <span>Add {medicine.genericName} to Schedule</span>
              </button>
            )}
          </div>
        </div>
      ) : null}
    </Modal>
  );
};
