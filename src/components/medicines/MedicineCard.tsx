import React from 'react';
import { Medicine } from '../../types';
import { Badge } from '../common/Badge';
import { Heart, Sparkles, ChevronRight, Plus } from 'lucide-react';
import { useMedication } from '../../context/MedicationContext';

interface MedicineCardProps {
  medicine: Medicine;
  onSelect: (medicine: Medicine) => void;
  onExplain: (medicine: Medicine) => void;
  onAddToSchedule: (medicine: Medicine) => void;
}

export const MedicineCard: React.FC<MedicineCardProps> = ({
  medicine,
  onSelect,
  onExplain,
  onAddToSchedule,
}) => {
  const { isFavorite, toggleFavorite } = useMedication();
  const favorite = isFavorite(medicine.id);

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'pain-relief': return 'primary';
      case 'antibiotics': return 'purple';
      case 'cardiovascular': return 'danger';
      case 'respiratory': return 'info';
      case 'cns': return 'warning';
      case 'gastrointestinal': return 'success';
      case 'herbal': return 'success';
      default: return 'secondary';
    }
  };

  return (
    <div className="group relative bg-slate-900/70 backdrop-blur-md rounded-3xl border border-slate-800/90 p-5 shadow-dark-card hover:shadow-2xl hover:border-teal-500/50 transition-all flex flex-col justify-between">
      <div>
        {/* Top bar: Category + Favorite button */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <Badge variant={getCategoryColor(medicine.category)} size="sm">
            {medicine.categoryLabel}
          </Badge>

          <button
            type="button"
            onClick={e => {
              e.stopPropagation();
              toggleFavorite(medicine.id);
            }}
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              favorite
                ? 'text-rose-400 bg-rose-950/60 hover:bg-rose-900/80'
                : 'text-slate-500 hover:text-rose-400 hover:bg-slate-800'
            }`}
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={`w-4 h-4 ${favorite ? 'fill-rose-400' : ''}`} />
          </button>
        </div>

        {/* Title and Form */}
        <div className="cursor-pointer" onClick={() => onSelect(medicine)}>
          <h3 className="text-lg font-bold text-white group-hover:text-teal-400 transition-colors">
            {medicine.genericName}
          </h3>

          <p className="text-xs text-teal-400 font-semibold mb-2">
            {medicine.strength} • {medicine.dosageForm}
          </p>

          <p className="text-xs text-slate-400 line-clamp-1 mb-3">
            <span className="font-semibold text-slate-300">Brands:</span> {medicine.brandNames.join(', ')}
          </p>

          {/* Uses preview */}
          <div className="space-y-1 mb-4 bg-slate-950/40 rounded-2xl p-2.5 border border-slate-800/80">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Primary Indications
            </p>
            <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
              {medicine.uses.join(' • ')}
            </p>
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onExplain(medicine)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-300 bg-purple-950/60 hover:bg-purple-900/80 border border-purple-800/80 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>Explain Simply</span>
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onAddToSchedule(medicine)}
            title="Add to My Medications"
            className="p-1.5 text-slate-400 hover:text-teal-400 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onSelect(medicine)}
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-300 hover:text-teal-400 p-1.5 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <span>Details</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
