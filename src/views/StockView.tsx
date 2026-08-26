import React from 'react';
import { AlertTriangle, Boxes, CheckCircle2, PackagePlus } from 'lucide-react';
import { useMedication } from '../context/MedicationContext';
import { MEDICINES_DATA } from '../data/medicinesData';

export const StockView: React.FC = () => {
  const { schedules, lowStockMedications } = useMedication();

  const totalUnits = schedules.reduce((total, schedule) => total + schedule.currentStock, 0);
  const outOfStockCount = schedules.filter(schedule => schedule.currentStock === 0).length;

  return (
    <section className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-teal-400">Inventory overview</p>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Medicine stock</h1>
          <p className="mt-2 max-w-xl text-sm text-slate-400">
            See every medicine in the library. Scheduled medicines show live quantities that update when a dose is taken or stock is refilled.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-teal-500/20 bg-teal-500/10 px-4 py-3 text-sm font-semibold text-teal-200">
          <Boxes className="h-5 w-5" />
          {totalUnits} total units remaining
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-dark-card">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Medicines tracked</p>
          <p className="mt-2 text-2xl font-black text-white">{MEDICINES_DATA.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-dark-card">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Low stock</p>
          <p className="mt-2 text-2xl font-black text-amber-300">{lowStockMedications.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-dark-card">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Out of stock</p>
          <p className="mt-2 text-2xl font-black text-rose-300">{outOfStockCount}</p>
        </div>
      </div>

      {MEDICINES_DATA.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900/40 px-6 py-14 text-center">
          <PackagePlus className="mx-auto h-10 w-10 text-slate-500" />
          <h2 className="mt-4 text-lg font-bold text-white">No medicines added yet</h2>
          <p className="mt-1 text-sm text-slate-400">Add a medication to start tracking its stock.</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {MEDICINES_DATA.map(medicine => {
            const schedule = schedules.find(item =>
              item.medicineId === medicine.id ||
              item.genericName?.toLowerCase() === medicine.genericName.toLowerCase()
            );
            const isTracked = !!schedule;
            const isOut = isTracked && schedule.currentStock === 0;
            const isLow = isTracked && schedule.currentStock <= 3;
            const stockPercent = schedule && schedule.initialStock > 0
              ? Math.min(100, Math.round((schedule.currentStock / schedule.initialStock) * 100))
              : 0;

            return (
              <article key={medicine.id} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-dark-card transition-colors hover:border-teal-500/30 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${isOut ? 'bg-rose-500/15 text-rose-300' : isLow ? 'bg-amber-500/15 text-amber-300' : 'bg-teal-500/15 text-teal-300'}`}>
                      {isOut ? <AlertTriangle className="h-5 w-5" /> : <Boxes className="h-5 w-5" />}
                    </div>
                    <div className="min-w-0">
                      <h2 className="truncate text-base font-bold text-white">{medicine.genericName}</h2>
                      <p className="truncate text-xs text-slate-400">{schedule ? `${schedule.strength} · ${schedule.dose} · ${schedule.frequency}` : `${medicine.strength} · ${medicine.dosageForm}`}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:text-right">
                    <div>
                      <p className={`text-2xl font-black ${!isTracked ? 'text-slate-400' : isOut ? 'text-rose-300' : isLow ? 'text-amber-300' : 'text-teal-300'}`}>{isTracked ? schedule.currentStock : '—'}</p>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{isTracked ? 'units left' : 'not tracked'}</p>
                    </div>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${!isTracked ? 'bg-slate-500/15 text-slate-400' : isOut ? 'bg-rose-500/15 text-rose-300' : isLow ? 'bg-amber-500/15 text-amber-300' : 'bg-teal-500/15 text-teal-300'}`}>
                      {!isTracked ? <PackagePlus className="h-3 w-3" /> : isOut ? <AlertTriangle className="h-3 w-3" /> : <CheckCircle2 className="h-3 w-3" />}
                      {!isTracked ? 'Not tracked' : isOut ? 'Empty' : isLow ? 'Low stock' : 'Available'}
                    </span>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="mb-1.5 flex justify-between text-[10px] font-semibold text-slate-500">
                    <span>{isTracked ? `Remaining from ${schedule.initialStock} units` : 'Add to schedule to track stock'}</span>
                    <span>{isTracked ? `${stockPercent}%` : '—'}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div className={`h-full rounded-full transition-all duration-500 ${isOut ? 'bg-rose-400' : isLow ? 'bg-amber-400' : 'bg-teal-400'}`} style={{ width: `${stockPercent}%` }} />
                  </div>
                </div>
                {schedule?.instructions && <p className="mt-3 text-xs text-slate-400">Instruction: {schedule.instructions}</p>}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
