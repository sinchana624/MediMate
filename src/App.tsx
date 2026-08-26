import React, { useState } from 'react';
import { ToastProvider } from './context/ToastContext';
import { MedicationProvider } from './context/MedicationContext';
import { Navbar, NavTab } from './components/layout/Navbar';
import { MobileNav } from './components/layout/MobileNav';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/common/Toast';

import { DashboardView } from './views/DashboardView';
import { MedicinesView } from './views/MedicinesView';
import { MyMedicationsView } from './views/MyMedicationsView';
import { ProgressView } from './views/ProgressView';
import { InteractionsView } from './views/InteractionsView';
import { StockView } from './views/StockView';

import { MedicineDetailModal } from './components/medicines/MedicineDetailModal';
import { ExplainSimplyModal } from './components/medicines/ExplainSimplyModal';
import { AddMedicationModal } from './components/medications/AddMedicationModal';
import { RefillModal } from './components/medications/RefillModal';
import { PrintReportModal } from './components/progress/PrintReportModal';
import { Medicine, MedicationSchedule } from './types';

export const MediMateApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark');

  // Modal States
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);
  const [explainMedicine, setExplainMedicine] = useState<Medicine | null>(null);
  const [isAddMedicationOpen, setIsAddMedicationOpen] = useState(false);
  const [prefillMedicine, setPrefillMedicine] = useState<Medicine | null>(null);
  const [editingSchedule, setEditingSchedule] = useState<MedicationSchedule | null>(null);
  const [refillSchedule, setRefillSchedule] = useState<MedicationSchedule | null>(null);
  const [isPrintReportOpen, setIsPrintReportOpen] = useState(false);

  const handleOpenAddMedication = (medicine?: Medicine | null) => {
    setEditingSchedule(null);
    setPrefillMedicine(medicine || null);
    setIsAddMedicationOpen(true);
  };

  const handleEditMedication = (schedule: MedicationSchedule) => {
    setPrefillMedicine(null);
    setEditingSchedule(schedule);
    setIsAddMedicationOpen(true);
  };

  const handleOpenRefill = (schedule: MedicationSchedule) => {
    setRefillSchedule(schedule);
  };

  return (
    <div data-theme={themeMode} className="app-shell min-h-screen flex flex-col selection:bg-teal-500/30 selection:text-teal-200">
      <Navbar
        activeTab={activeTab}
        onTabChange={tab => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAddMedication={() => handleOpenAddMedication()}
        onOpenReport={() => setIsPrintReportOpen(true)}
        themeMode={themeMode}
        onThemeModeChange={setThemeMode}
      />

      {/* 2. Main Body Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'dashboard' && (
          <DashboardView
            onTabChange={tab => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAddMedication={() => handleOpenAddMedication()}
            onOpenRefill={handleOpenRefill}
          />
        )}

        {activeTab === 'medicines' && (
          <MedicinesView
            onSelectMedicine={med => setSelectedMedicine(med)}
            onExplainMedicine={med => setExplainMedicine(med)}
            onAddToSchedule={med => handleOpenAddMedication(med)}
          />
        )}

        {activeTab === 'medications' && (
          <MyMedicationsView
            onOpenAddMedication={() => handleOpenAddMedication()}
            onEditMedication={handleEditMedication}
            onRefillMedication={handleOpenRefill}
          />
        )}

        {activeTab === 'progress' && <ProgressView />}

        {activeTab === 'stock' && <StockView />}

        {activeTab === 'interactions' && <InteractionsView />}
      </main>

      {/* 3. Sleek Minimal Dark Footer */}
      <Footer
        onTabChange={tab => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 4. Mobile Bottom Nav */}
      <MobileNav
        activeTab={activeTab}
        onTabChange={tab => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 5. Global Modals */}
      <MedicineDetailModal
        medicine={selectedMedicine}
        isOpen={!!selectedMedicine}
        onClose={() => setSelectedMedicine(null)}
        onExplain={med => setExplainMedicine(med)}
        onAddToSchedule={med => handleOpenAddMedication(med)}
      />

      <ExplainSimplyModal
        medicine={explainMedicine}
        isOpen={!!explainMedicine}
        onClose={() => setExplainMedicine(null)}
        onAddToSchedule={med => handleOpenAddMedication(med)}
      />

      <AddMedicationModal
        isOpen={isAddMedicationOpen}
        onClose={() => {
          setIsAddMedicationOpen(false);
          setPrefillMedicine(null);
          setEditingSchedule(null);
        }}
        initialMedicine={prefillMedicine}
        editingSchedule={editingSchedule}
      />

      <RefillModal
        schedule={refillSchedule}
        isOpen={!!refillSchedule}
        onClose={() => setRefillSchedule(null)}
      />

      <PrintReportModal
        isOpen={isPrintReportOpen}
        onClose={() => setIsPrintReportOpen(false)}
      />

      {/* 6. Toast Container */}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <ToastProvider>
      <MedicationProvider>
        <MediMateApp />
      </MedicationProvider>
    </ToastProvider>
  );
}
