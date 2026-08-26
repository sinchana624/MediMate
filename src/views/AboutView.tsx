import React from 'react';
import { Pill, ShieldAlert, Heart, BookOpen, Sparkles, Layers, Award, CheckCircle2 } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-teal-900 via-teal-800 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-soft-lg text-center space-y-3">
        <div className="w-14 h-14 rounded-3xl bg-white/10 backdrop-blur-md text-teal-300 mx-auto flex items-center justify-center border border-white/20">
          <Pill className="w-7 h-7 -rotate-45" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          About MediMate
        </h1>
        <p className="text-base text-teal-100/90 max-w-xl mx-auto font-medium">
          Smart Medicine & Medication Companion
        </p>
        <span className="inline-block px-3 py-1 bg-teal-500/20 text-teal-200 border border-teal-400/30 text-xs font-bold uppercase tracking-wider rounded-full">
          College Pharmacy Academic Project
        </span>
      </div>

      {/* Main Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Purpose */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Our Purpose</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            MediMate is designed to bridge the communication gap between complex pharmacological monographs and everyday patient health habits. By providing organized dosage schedules, dynamic adherence scoring, drug interaction warnings, and plain-English summaries, MediMate empowers users to safely navigate their medical regimens.
          </p>
        </div>

        {/* Explain Simply AI Architecture */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Explain Simply Feature</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Medical literature is filled with difficult technical jargon like <em>"anti-pyretic"</em>, <em>"HMG-CoA reductase inhibitor"</em>, and <em>"bronchodilator"</em>. MediMate translates these into clear, actionable, everyday concepts so patients know exactly what their medicine does, when to take it, and key safety precautions.
          </p>
        </div>
      </div>

      {/* Strict Medical Disclaimer Notice */}
      <div className="bg-gradient-to-br from-amber-500/10 via-amber-50 to-orange-50/20 border-2 border-amber-300 rounded-3xl p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2.5 text-amber-950 font-black text-base sm:text-lg">
          <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0" />
          <span>Important Medical & Educational Notice</span>
        </div>
        <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
          MediMate is an educational demonstration project developed for academic presentation. It is <strong>NOT</strong> a certified diagnostic medical device and does <strong>NOT</strong> prescribe or modify medical treatment. Never start, stop, or change any prescription or over-the-counter medicine without the direct advice of your physician, pharmacist, or licensed healthcare provider.
        </p>
      </div>

      {/* Feature Highlights Grid */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
          <Award className="w-5 h-5 text-teal-600" />
          Core Features Built for College Demonstration
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
          <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
            <div>
              <strong className="block text-slate-900 font-bold">20+ Medicine Monograph Database</strong>
              <span>Detailed uses, dosage guides, side effects, contraindications, and storage for major drug categories.</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
            <div>
              <strong className="block text-slate-900 font-bold">Dynamic Adherence Analytics</strong>
              <span>Real-time mathematical formula calculation of adherence percentage with interactive Recharts trends.</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
            <div>
              <strong className="block text-slate-900 font-bold">Drug-Drug Interaction Checker</strong>
              <span>Immediate analysis of drug pairings with severity categorization (High, Moderate, Minor, None).</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
            <div>
              <strong className="block text-slate-900 font-bold">Inventory & Refill Alerts</strong>
              <span>Automatic pill decrement upon dose completion and proactive low-stock warnings (≤3 doses).</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
