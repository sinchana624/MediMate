import React, { useState, useMemo } from 'react';
import { useMedication, formatTimeString } from '../../context/MedicationContext';
import { StatusBadge } from '../common/Badge';
import { History, RotateCcw } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const MedicationHistory: React.FC = () => {
  const { logs, undoDoseStatus } = useMedication();
  const { showToast } = useToast();
  const [filter, setFilter] = useState<'today' | 'recent'>('today');

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  const filteredLogs = useMemo(() => {
    let result = logs;
    if (filter === 'today') {
      result = logs.filter(l => l.scheduledDate === todayStr);
    }

    return [...result].sort((a, b) => {
      const dateCmp = b.scheduledDate.localeCompare(a.scheduledDate);
      if (dateCmp !== 0) return dateCmp;
      return b.scheduledTime.localeCompare(a.scheduledTime);
    });
  }, [logs, filter, todayStr]);

  const handleUndo = (scheduleId: string, time: string, medicineName: string) => {
    undoDoseStatus(scheduleId, time);
    showToast(`Status reset for ${medicineName}`, 'info');
  };

  const formatDateLabel = (dateStr: string) => {
    if (dateStr === todayStr) return 'Today';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
      return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
    }
    return dateStr;
  };

  return (
    <div className="bg-slate-900/70 backdrop-blur-md rounded-3xl border border-slate-800/90 p-5 sm:p-6 shadow-dark-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <History className="w-5 h-5 text-teal-400" />
            Medication Intake Log
          </h3>
          <p className="text-xs text-slate-400">
            Recorded doses and timeline
          </p>
        </div>

        {/* Simplified Today / Recent Filter */}
        <div className="flex items-center bg-slate-950 p-1 rounded-2xl border border-slate-800 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setFilter('today')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              filter === 'today'
                ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Today's Log
          </button>
          <button
            type="button"
            onClick={() => setFilter('recent')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              filter === 'recent'
                ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Recent 7 Days
          </button>
        </div>
      </div>

      {/* History Table */}
      {filteredLogs.length === 0 ? (
        <div className="text-center py-10 bg-slate-950/40 rounded-2xl border border-dashed border-slate-800">
          <History className="w-8 h-8 text-slate-600 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-300">No medication logs found</p>
          <p className="text-xs text-slate-500 mt-1">Doses marked as taken appear here automatically</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-950/60 border-b border-slate-800">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">Medicine</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Scheduled Time</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Recorded At</th>
                <th className="py-3 px-4 rounded-r-xl text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredLogs.map(log => (
                <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-white">
                    <div>
                      <span>{log.medicineName}</span>
                      <span className="text-slate-400 font-normal text-[11px] ml-1.5">
                        {log.strength} • {log.dose}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 font-medium text-slate-400">
                    {formatDateLabel(log.scheduledDate)}
                  </td>
                  <td className="py-3.5 px-3 font-semibold text-slate-200">
                    {formatTimeString(log.scheduledTime)}
                  </td>
                  <td className="py-3.5 px-3">
                    <StatusBadge status={log.status} />
                  </td>
                  <td className="py-3.5 px-3 text-slate-400 text-[11px]">
                    {log.actualTimestamp
                      ? new Date(log.actualTimestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                      : '—'}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    {log.status === 'taken' && (
                      <button
                        type="button"
                        onClick={() => handleUndo(log.scheduleId, log.scheduledTime, log.medicineName)}
                        title="Reset back to upcoming"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-amber-400 p-1 rounded-md hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span className="hidden sm:inline">Undo</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
