import React, { useState } from 'react';
import { Pill, Home, Search, AlertOctagon, Plus, Settings, Sparkles, Bell, Download, MoonStar, SunMedium, HeartPulse, Boxes } from 'lucide-react';
import { useMedication } from '../../context/MedicationContext';
import { Modal } from '../common/Modal';
import { useToast } from '../../context/ToastContext';

export type NavTab = 'dashboard' | 'medicines' | 'medications' | 'stock' | 'progress' | 'interactions';

interface NavbarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  onOpenAddMedication: () => void;
  onOpenReport: () => void;
  themeMode: 'dark' | 'light';
  onThemeModeChange: (mode: 'dark' | 'light') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  onOpenAddMedication,
  onOpenReport,
  themeMode,
  onThemeModeChange,
}) => {
  const { lowStockMedications, resetAllData } = useMedication();
  const { showToast } = useToast();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const navItems = [
    { id: 'dashboard' as NavTab, label: 'Home', icon: <Home className="w-4 h-4" /> },
    { id: 'medicines' as NavTab, label: 'Medicines', icon: <Search className="w-4 h-4" /> },
    { id: 'medications' as NavTab, label: 'Schedule', icon: <Pill className="w-4 h-4" /> },
    { id: 'stock' as NavTab, label: 'Stock', icon: <Boxes className="w-4 h-4" /> },
    { id: 'interactions' as NavTab, label: 'Safety', icon: <AlertOctagon className="w-4 h-4" /> },
  ];

  const handleResetDemo = () => {
    resetAllData();
    setIsSettingsOpen(false);
    showToast('App data reset to default presentation state', 'success', 'Data Refreshed');
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#090d16]/85 backdrop-blur-md border-b border-slate-800/80 shadow-dark-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">
            {/* Logo */}
            <div
              onClick={() => onTabChange('dashboard')}
              className="flex items-center gap-3 cursor-pointer select-none group"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-500 via-cyan-400 to-sky-500 flex items-center justify-center text-slate-950 shadow-dark-glow group-hover:scale-105 transition-transform">
                <HeartPulse className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-black tracking-tight text-white">
                    Medi<span className="text-teal-400">Mate</span>
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium hidden md:block leading-none">
                  Smart Medicine &amp; Medication Companion
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1.5 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800/80">
              {navItems.map(item => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onTabChange(item.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-teal-500/15 text-teal-300 border border-teal-500/30 shadow-dark-glow font-bold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={onOpenReport}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-[11px] font-bold text-slate-200 hover:border-teal-500/40 hover:text-teal-300 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Report</span>
              </button>

              {lowStockMedications.length > 0 && (
                <button
                  type="button"
                  onClick={() => onTabChange('medications')}
                  title={`${lowStockMedications.length} low stock reminder`}
                  className="relative inline-flex items-center gap-2 rounded-xl border border-amber-500/60 bg-amber-950/40 px-2.5 py-2 text-[11px] font-bold text-amber-300 transition-colors cursor-pointer"
                >
                  <Bell className="w-3.5 h-3.5" />
                  <span>{lowStockMedications.length}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsSettingsOpen(true)}
                title="Settings & Reset Data"
                className="p-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800 transition-colors cursor-pointer"
              >
                <Settings className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenAddMedication}
                className="flex items-center gap-1.5 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 active:scale-98 text-slate-950 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl text-xs sm:text-sm font-extrabold shadow-dark-glow transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span className="hidden sm:inline">Add Medication</span>
                <span className="sm:hidden">Add</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Settings Modal */}
      <Modal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        title="Application Settings"
        subtitle="Manage LocalStorage and active session"
        maxWidth="md"
      >
        <div className="space-y-5">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
            <h4 className="text-sm font-bold text-slate-200 mb-1 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-400" />
              Reset Application State
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Reset active medications, today's schedule, and adherence logs back to the default configuration.
            </p>
            <button
              type="button"
              onClick={handleResetDemo}
              className="w-full py-2.5 px-4 bg-slate-800 hover:bg-teal-500/10 border border-slate-700 hover:border-teal-500/50 text-slate-200 hover:text-teal-300 font-semibold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              🔄 Reset to Default State
            </button>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              System Environment
            </h4>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onThemeModeChange('dark')}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                  themeMode === 'dark'
                    ? 'border-teal-500/50 bg-teal-500/10 text-teal-300'
                    : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-600'
                }`}
              >
                <MoonStar className="w-3.5 h-3.5" />
                Dark
              </button>

              <button
                type="button"
                onClick={() => onThemeModeChange('light')}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                  themeMode === 'light'
                    ? 'border-amber-500/50 bg-amber-500/10 text-amber-300'
                    : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-600'
                }`}
              >
                <SunMedium className="w-3.5 h-3.5" />
                Light
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-300 p-2.5 bg-slate-900/60 rounded-xl border border-slate-800">
              <span>Theme Mode</span>
              <span className="font-semibold text-teal-300 bg-teal-950/60 border border-teal-800 px-2 py-0.5 rounded-md">
                {themeMode === 'dark' ? 'Dark' : 'Light'}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300 p-2.5 bg-slate-900/60 rounded-xl border border-slate-800">
              <span>Storage</span>
              <span className="font-semibold text-cyan-300 bg-cyan-950/60 border border-cyan-800 px-2 py-0.5 rounded-md">
                Offline LocalStorage
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 flex justify-end">
            <button
              type="button"
              onClick={() => setIsSettingsOpen(false)}
              className="px-4 py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
