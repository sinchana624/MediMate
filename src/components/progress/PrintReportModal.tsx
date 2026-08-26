import React, { useMemo, useState } from 'react';
import { useMedication, formatTimeString } from '../../context/MedicationContext';
import { Modal } from '../common/Modal';
import { Printer, Pill, Download, ClipboardCheck, AlertTriangle } from 'lucide-react';

interface PrintReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrintReportModal: React.FC<PrintReportModalProps> = ({ isOpen, onClose }) => {
  const { schedules, weeklyStats, monthlyAdherenceRate } = useMedication();
  const [patientName, setPatientName] = useState('');
  const [patientDateOfBirth, setPatientDateOfBirth] = useState('');
  const [clinicianName, setClinicianName] = useState('');
  const [clinicalNotes, setClinicalNotes] = useState('');

  const handlePrint = () => {
    window.print();
  };

  const currentDate = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const reportPeriod = useMemo(() => {
    const end = new Date();
    const start = new Date(Date.now() - 6 * 86400000);
    return `${start.toLocaleDateString()} - ${end.toLocaleDateString()}`;
  }, []);

  const lowStockCount = schedules.filter(schedule => schedule.currentStock <= 3).length;

  const handleDownload = () => {
    const medicationRows = schedules.map(schedule => `
      <tr>
        <td><strong>${schedule.medicineName}</strong><br><small>${schedule.genericName || ''}</small></td>
        <td>${schedule.strength} (${schedule.dose})</td>
        <td>${schedule.frequency}</td>
        <td>${schedule.times.map(formatTimeString).join(', ')}<br><small>${schedule.instructions || ''}</small></td>
        <td>${schedule.currentStock} units${schedule.currentStock <= 3 ? ' - LOW' : ''}</td>
      </tr>`).join('');
    const reportHtml = `<!doctype html><html><head><meta charset="utf-8"><title>MediMate Clinical Medication Report</title>
      <style>body{font-family:Arial,sans-serif;color:#172033;max-width:980px;margin:40px auto;line-height:1.45}h1{margin-bottom:4px}h2{font-size:16px;border-bottom:2px solid #14b8a6;padding-bottom:6px;margin-top:28px}p{margin:5px 0}.meta{display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#f1f5f9;padding:16px}.metrics{display:flex;gap:12px}.metric{flex:1;background:#f8fafc;padding:12px;text-align:center}.metric strong{display:block;font-size:24px;color:#0f766e}table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #cbd5e1;padding:9px;text-align:left;vertical-align:top}th{background:#e2e8f0}small{color:#64748b}.note{white-space:pre-wrap;background:#f8fafc;border-left:4px solid #14b8a6;padding:12px}.warning{color:#b45309}</style></head><body>
      <h1>MediMate Clinical Medication Report</h1><p>Generated ${currentDate} | Reporting period: ${reportPeriod}</p>
      <div class="meta"><p><strong>Patient:</strong> ${patientName || 'Not provided'}</p><p><strong>Date of birth:</strong> ${patientDateOfBirth || 'Not provided'}</p><p><strong>Prepared for:</strong> ${clinicianName || 'Healthcare professional'}</p><p><strong>Source:</strong> Patient-reported medication tracker</p></div>
      <h2>Adherence Summary</h2><div class="metrics"><div class="metric">7-day adherence<strong>${weeklyStats.overallAdherence}%</strong></div><div class="metric">30-day estimate<strong>${monthlyAdherenceRate}%</strong></div><div class="metric">Current streak<strong>${weeklyStats.streak} days</strong></div></div>
      <h2>Active Medication Regimen</h2><table><thead><tr><th>Medication</th><th>Strength & dose</th><th>Frequency</th><th>Administration times & instructions</th><th>Stock</th></tr></thead><tbody>${medicationRows || '<tr><td colspan="5">No active medications recorded.</td></tr>'}</tbody></table>
      <h2>Clinical Notes</h2><div class="note">${clinicalNotes || 'No additional notes provided.'}</div>
      <p style="margin-top:28px;font-size:11px;color:#64748b">This report is based on user-entered medication schedules and dose confirmations. Verify prescriptions, allergies, diagnoses, laboratory values, and dispensing records before making clinical decisions.</p>
    </body></html>`;
    const blob = new Blob([reportHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `medimate-clinical-report-${new Date().toISOString().slice(0, 10)}.html`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="3xl"
      title={
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
            <Printer className="w-5 h-5" />
          </div>
          <div>
            <span className="text-lg font-bold text-slate-900">Medication & Adherence Report</span>
            <p className="text-xs text-slate-500 font-normal">
              Clinical summary for physician or pharmacist consultation
            </p>
          </div>
        </div>
      }
    >
      <div className="space-y-6 pt-1 text-slate-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <label className="text-xs font-bold text-slate-600">Patient name
            <input value={patientName} onChange={event => setPatientName(event.target.value)} placeholder="Enter patient name" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-teal-500" />
          </label>
          <label className="text-xs font-bold text-slate-600">Date of birth
            <input type="date" value={patientDateOfBirth} onChange={event => setPatientDateOfBirth(event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-teal-500" />
          </label>
          <label className="text-xs font-bold text-slate-600 sm:col-span-2">Clinician / clinic
            <input value={clinicianName} onChange={event => setClinicianName(event.target.value)} placeholder="Optional" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-teal-500" />
          </label>
        </div>

        {/* Printable Report Header */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold text-slate-900">MediMate Patient Summary</span>
              <span className="text-[10px] font-bold uppercase bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full">
                Active
              </span>
            </div>
              <p className="text-xs text-slate-500 mt-0.5">Generated: {currentDate} · 7-day reporting period</p>
          </div>

          <div className="text-right">
            <p className="text-xs text-slate-400 font-semibold uppercase">Overall Adherence</p>
            <p className="text-2xl font-black text-teal-700">{weeklyStats.overallAdherence}%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex items-start gap-2 rounded-xl border border-teal-200 bg-teal-50 p-3 text-xs text-teal-900">
            <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
            <span><strong>Adherence status:</strong> {weeklyStats.overallAdherence >= 80 ? 'Generally consistent' : 'Needs review'} based on confirmed doses.</span>
          </div>
          <div className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${lowStockCount ? 'border-amber-200 bg-amber-50 text-amber-900' : 'border-slate-200 bg-slate-50 text-slate-700'}`}>
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span><strong>Stock review:</strong> {lowStockCount ? `${lowStockCount} medication${lowStockCount > 1 ? 's' : ''} at or below 3 units.` : 'No low-stock medications reported.'}</span>
          </div>
        </div>

        {/* Current Active Regimen Table */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2.5 flex items-center gap-1.5">
            <Pill className="w-4 h-4 text-teal-600" />
            Current Medication Schedule ({schedules.length} Active)
          </h4>
          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">Medication</th>
                  <th className="py-2.5 px-3">Strength & Dose</th>
                  <th className="py-2.5 px-3">Frequency</th>
                  <th className="py-2.5 px-3">Times</th>
                  <th className="py-2.5 px-3">Stock Left</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {schedules.map(s => (
                  <tr key={s.id}>
                    <td className="py-2.5 px-3 font-bold text-slate-900">{s.medicineName}</td>
                    <td className="py-2.5 px-3">{s.strength} ({s.dose})</td>
                    <td className="py-2.5 px-3">{s.frequency}</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-700">
                      {s.times.map(formatTimeString).join(', ')}
                    </td>
                    <td className={`py-2.5 px-3 font-semibold ${s.currentStock <= 3 ? 'text-amber-700' : 'text-slate-700'}`}>{s.currentStock} units{s.currentStock <= 3 ? ' · Low' : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <label className="block text-xs font-bold text-slate-600">Notes for clinician
          <textarea value={clinicalNotes} onChange={event => setClinicalNotes(event.target.value)} rows={3} placeholder="Add symptoms, side effects, missed-dose context, or questions for the clinician" className="mt-1.5 w-full resize-y rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal text-slate-900 outline-none focus:border-teal-500" />
        </label>

        {/* Compliance Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-center">
            <p className="text-[10px] font-bold uppercase text-slate-400">Weekly Adherence</p>
            <p className="text-xl font-bold text-slate-900 mt-1">{weeklyStats.overallAdherence}%</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-center">
            <p className="text-[10px] font-bold uppercase text-slate-400">Monthly Adherence</p>
            <p className="text-xl font-bold text-slate-900 mt-1">{monthlyAdherenceRate}%</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-center">
            <p className="text-[10px] font-bold uppercase text-slate-400">Current Streak</p>
            <p className="text-xl font-bold text-teal-600 mt-1">{weeklyStats.streak} Days</p>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-[11px] text-slate-400 italic bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">
          * Educational Pharmacy Summary: This record is user-reported and intended to support clinical discussion with healthcare practitioners. It does not replace electronic health records or official pharmacy dispensing data.
        </p>

        {/* Actions */}
        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print or Save as PDF</span>
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Report</span>
          </button>
        </div>
      </div>
    </Modal>
  );
};
