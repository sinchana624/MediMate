import React from 'react';
import { MedicineCategory } from '../../types';

export type CategoryFilterType = 'all' | 'favorites' | MedicineCategory;

interface CategoryFilterProps {
  selectedCategory: CategoryFilterType;
  onSelectCategory: (category: CategoryFilterType) => void;
  favoritesCount: number;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  favoritesCount,
}) => {
  const categories: { id: CategoryFilterType; label: string; icon: string }[] = [
    { id: 'all', label: 'All Medicines', icon: '🔍' },
    { id: 'favorites', label: `Favorites (${favoritesCount})`, icon: '❤️' },
    { id: 'pain-relief', label: 'Pain Relief', icon: '💊' },
    { id: 'antibiotics', label: 'Antibiotics', icon: '🦠' },
    { id: 'cardiovascular', label: 'Cardiovascular', icon: '❤️' },
    { id: 'respiratory', label: 'Respiratory', icon: '🫁' },
    { id: 'cns', label: 'CNS & Mental Health', icon: '🧠' },
    { id: 'gastrointestinal', label: 'Gastrointestinal', icon: '🩺' },
    { id: 'herbal', label: 'Herbal Medicines', icon: '🌿' },
  ];

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar no-scrollbar">
      {categories.map(cat => {
        const isSelected = selectedCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all shadow-xs cursor-pointer ${
              isSelected
                ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 shadow-dark-glow font-bold scale-[1.02]'
                : 'bg-slate-900/70 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
};
