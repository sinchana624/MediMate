import React from 'react';
import { Pill, Heart } from 'lucide-react';
import { NavTab } from './Navbar';

export const Footer: React.FC<{ onTabChange: (tab: NavTab) => void }> = ({ onTabChange }) => {
  return (
    <footer className="bg-[#090d16]/90 border-t border-slate-800/80 mt-16 py-6 pb-24 lg:pb-6 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center border border-teal-500/30">
            <Pill className="w-3.5 h-3.5 -rotate-45" />
          </div>
          <span className="font-bold text-slate-200">
            Medi<span className="text-teal-400">Mate</span>
          </span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-400">Smart Medicine &amp; Medication Companion</span>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={() => onTabChange('dashboard')}
            className="hover:text-teal-400 transition-colors"
          >
            Dashboard
          </button>
          <button
            onClick={() => onTabChange('medicines')}
            className="hover:text-teal-400 transition-colors"
          >
            Medicines
          </button>
          <button
            onClick={() => onTabChange('medications')}
            className="hover:text-teal-400 transition-colors"
          >
            My Medications
          </button>
          <button
            onClick={() => onTabChange('progress')}
            className="hover:text-teal-400 transition-colors"
          >
            Progress
          </button>
          <button
            onClick={() => onTabChange('interactions')}
            className="hover:text-teal-400 transition-colors"
          >
            Interactions
          </button>
        </div>
      </div>
    </footer>
  );
};
