import React, { useState, useMemo } from 'react';
import { MEDICINES_DATA } from '../data/medicinesData';
import { Medicine } from '../types';
import { CategoryFilter, type CategoryFilterType } from '../components/medicines/CategoryFilter';
import { MedicineCard } from '../components/medicines/MedicineCard';
import { useMedication } from '../context/MedicationContext';
import { Search, Pill, X } from 'lucide-react';

interface MedicinesViewProps {
  onSelectMedicine: (medicine: Medicine) => void;
  onExplainMedicine: (medicine: Medicine) => void;
  onAddToSchedule: (medicine: Medicine) => void;
}

export const MedicinesView: React.FC<MedicinesViewProps> = ({
  onSelectMedicine,
  onExplainMedicine,
  onAddToSchedule,
}) => {
  const { favorites } = useMedication();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilterType>('all');

  const filteredMedicines = useMemo(() => {
    return MEDICINES_DATA.filter(med => {
      // Category filter
      if (selectedCategory === 'favorites') {
        if (!favorites.includes(med.id)) return false;
      } else if (selectedCategory !== 'all') {
        if (med.category !== selectedCategory) return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesGeneric = med.genericName.toLowerCase().includes(q);
        const matchesBrand = med.brandNames.some(b => b.toLowerCase().includes(q));
        const matchesClass = med.drugClass.toLowerCase().includes(q);
        const matchesUses = med.uses.some(u => u.toLowerCase().includes(q));
        const matchesStrength = med.strength.toLowerCase().includes(q);
        return matchesGeneric || matchesBrand || matchesClass || matchesUses || matchesStrength;
      }

      return true;
    });
  }, [searchQuery, selectedCategory, favorites]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0f172a] via-[#111e38] to-[#0c1a2e] border border-slate-800/80 rounded-3xl p-6 sm:p-8 text-white shadow-dark-card">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Pill className="w-3.5 h-3.5 text-teal-400" />
            20+ Medicines
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
          Medicine Library
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mt-1 leading-relaxed">
          Search commonly used medicines, indications, side effects, contraindications, and simplified explanations.
        </p>

        {/* Big Dark Search Bar */}
        <div className="mt-6 relative max-w-2xl">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search medicine, generic name, brand (e.g. Tylenol, Advil, Lipitor), or indication..."
            className="w-full bg-slate-950 text-white placeholder:text-slate-500 text-xs sm:text-sm font-medium rounded-2xl pl-12 pr-10 py-3.5 shadow-dark-card border border-slate-700/80 focus:outline-hidden focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="space-y-2">
        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          favoritesCount={favorites.length}
        />
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <p>
          Showing <strong className="text-white">{filteredMedicines.length}</strong> of{' '}
          {MEDICINES_DATA.length} medicines
        </p>
        {(searchQuery || selectedCategory !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="text-teal-400 hover:underline font-semibold cursor-pointer"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Medicines Cards Grid */}
      {filteredMedicines.length === 0 ? (
        <div className="text-center py-16 px-4 bg-slate-900/40 rounded-3xl border border-dashed border-slate-800">
          <Pill className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <h4 className="text-base font-bold text-slate-200">No medicines match your search</h4>
          <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-4">
            Try checking spelling or clearing filters to see all medicines in the database.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 rounded-xl text-xs font-bold shadow-dark-glow transition-all cursor-pointer"
          >
            Reset Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMedicines.map(med => (
            <MedicineCard
              key={med.id}
              medicine={med}
              onSelect={onSelectMedicine}
              onExplain={onExplainMedicine}
              onAddToSchedule={onAddToSchedule}
            />
          ))}
        </div>
      )}
    </div>
  );
};
