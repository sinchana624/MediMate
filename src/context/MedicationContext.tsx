import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, ReactNode } from 'react';
import { MedicationSchedule, MedicationLog, DayAdherence, DoseStatus } from '../types';
import { storageService } from '../services/storage';

export interface TodayDoseItem {
  id: string; // log id or synthetic id
  scheduleId: string;
  medicineName: string;
  genericName?: string;
  strength: string;
  dose: string;
  time: string; // Display format (e.g. "08:00 AM" or "8:00 AM")
  rawTime: string; // 24hr format "08:00"
  status: DoseStatus;
  instructions?: string;
  currentStock: number;
}

interface MedicationContextType {
  schedules: MedicationSchedule[];
  logs: MedicationLog[];
  favorites: string[];
  todayDoses: TodayDoseItem[];
  todayStats: {
    scheduled: number;
    taken: number;
    remaining: number;
    adherenceRate: number;
  };
  weeklyStats: {
    days: DayAdherence[];
    overallAdherence: number;
    streak: number;
  };
  monthlyAdherenceRate: number;
  lowStockMedications: MedicationSchedule[];
  addSchedule: (schedule: Omit<MedicationSchedule, 'id' | 'createdAt'>) => void;
  updateSchedule: (id: string, updated: Partial<MedicationSchedule>) => void;
  deleteSchedule: (id: string) => void;
  refillStock: (scheduleId: string, amount: number) => void;
  markDoseAsTaken: (scheduleId: string, time: string, logId?: string) => void;
  undoDoseStatus: (scheduleId: string, time: string) => void;
  toggleFavorite: (medicineId: string) => void;
  isFavorite: (medicineId: string) => boolean;
  resetAllData: () => void;
}

const MedicationContext = createContext<MedicationContextType | undefined>(undefined);

// Helper to format 24hr "08:00" into "8:00 AM"
export function formatTimeString(time24: string): string {
  if (!time24) return '';
  if (time24.includes('AM') || time24.includes('PM')) return time24;
  const parts = time24.split(':');
  if (parts.length < 2) return time24;
  let hour = parseInt(parts[0], 10);
  const min = parts[1];
  const ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12;
  if (hour === 0) hour = 12;
  return `${hour}:${min} ${ampm}`;
}

export const MedicationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [schedules, setSchedules] = useState<MedicationSchedule[]>(() => storageService.getSchedules());
  const [logs, setLogs] = useState<MedicationLog[]>(() => storageService.getLogs());
  const [favorites, setFavorites] = useState<string[]>(() => storageService.getFavorites());

  // Save changes to localStorage
  useEffect(() => {
    storageService.saveSchedules(schedules);
  }, [schedules]);

  useEffect(() => {
    storageService.saveLogs(logs);
  }, [logs]);

  useEffect(() => {
    storageService.saveFavorites(favorites);
  }, [favorites]);

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  // Compute today's scheduled doses merged with logs
  const todayDoses: TodayDoseItem[] = useMemo(() => {
    const items: TodayDoseItem[] = [];
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    schedules.forEach(schedule => {
      // Check if today is within active date range
      if (schedule.startDate > todayStr) return;
      if (schedule.endDate && schedule.endDate < todayStr) return;

      schedule.times.forEach(time24 => {
        // Find existing log for today and this schedule/time
        const existingLog = logs.find(
          l => l.scheduleId === schedule.id && 
               l.scheduledDate === todayStr && 
               (l.scheduledTime === time24 || formatTimeString(l.scheduledTime) === formatTimeString(time24))
        );

        let status: DoseStatus = 'upcoming';

        if (existingLog) {
          status = existingLog.status;
        } else {
          // Parse time24 (e.g. "08:00") to check if past
          const [h, m] = time24.split(':').map(Number);
          if (!isNaN(h) && !isNaN(m)) {
            const doseMinutes = h * 60 + m;
            // If scheduled time was more than 30 mins ago and not marked taken, show missed or upcoming
            if (currentMinutes > doseMinutes + 30) {
              status = 'upcoming'; // Default to upcoming unless explicit
            }
          }
        }

        items.push({
          id: existingLog ? existingLog.id : `synthetic-${schedule.id}-${time24}`,
          scheduleId: schedule.id,
          medicineName: schedule.medicineName,
          genericName: schedule.genericName,
          strength: schedule.strength,
          dose: schedule.dose,
          time: formatTimeString(time24),
          rawTime: time24,
          status,
          instructions: schedule.instructions,
          currentStock: schedule.currentStock
        });
      });
    });

    // Sort chronologically by rawTime
    return items.sort((a, b) => a.rawTime.localeCompare(b.rawTime));
  }, [schedules, logs, todayStr]);

  // Today's summary statistics
  const todayStats = useMemo(() => {
    const scheduled = todayDoses.length;
    const taken = todayDoses.filter(d => d.status === 'taken').length;
    const remaining = scheduled - taken;
    const adherenceRate = scheduled > 0 ? Math.round((taken / scheduled) * 100) : 100;
    return { scheduled, taken, remaining, adherenceRate };
  }, [todayDoses]);

  // Weekly Adherence calculation (Past 7 days)
  const weeklyStats = useMemo(() => {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const days: DayAdherence[] = [];
    let totalScheduled = 0;
    let totalTaken = 0;

    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000);
      const dateStr = d.toISOString().split('T')[0];
      const dayName = dayNames[d.getDay()];

      const scheduleCountForDay = schedules.reduce((count, schedule) => {
        if (schedule.startDate > dateStr) return count;
        if (schedule.endDate && schedule.endDate < dateStr) return count;
        return count + schedule.times.length;
      }, 0);

      const dayLogs = logs.filter(l => l.scheduledDate === dateStr);
      const dayTaken = dayLogs.filter(l => l.status === 'taken').length;
      const dayScheduled = scheduleCountForDay || dayLogs.length || 1;

      const adherencePercentage = dayScheduled > 0
        ? Math.min(100, Math.round((dayTaken / dayScheduled) * 100))
        : 100;

      totalScheduled += dayScheduled;
      totalTaken += dayTaken;

      days.push({
        dayName,
        fullDate: dateStr,
        scheduled: dayScheduled,
        taken: dayTaken,
        adherencePercentage
      });
    }

    const overallAdherence = totalScheduled > 0
      ? Math.round((totalTaken / totalScheduled) * 100)
      : 92;

    let streak = 0;
    for (let i = days.length - 1; i >= 0; i--) {
      if (days[i].adherencePercentage >= 75) {
        streak++;
      } else {
        break;
      }
    }

    return { days, overallAdherence, streak: Math.max(1, streak) };
  }, [logs, schedules, todayStr]);

  const monthlyAdherenceRate = useMemo(() => {
    return Math.min(100, Math.round(weeklyStats.overallAdherence * 0.98));
  }, [weeklyStats]);

  // Low stock medications (<= 3 doses remaining)
  const lowStockMedications = useMemo(() => {
    return schedules.filter(s => s.currentStock <= 3);
  }, [schedules]);

  // Action: Add new schedule
  const addSchedule = useCallback((newSchedData: Omit<MedicationSchedule, 'id' | 'createdAt'>) => {
    const id = `sched-${Date.now()}`;
    const newSchedule: MedicationSchedule = {
      ...newSchedData,
      id,
      createdAt: new Date().toISOString()
    };
    setSchedules(prev => [newSchedule, ...prev]);
  }, []);

  // Action: Update schedule
  const updateSchedule = useCallback((id: string, updated: Partial<MedicationSchedule>) => {
    setSchedules(prev => prev.map(s => s.id === id ? { ...s, ...updated } : s));
  }, []);

  // Action: Delete schedule
  const deleteSchedule = useCallback((id: string) => {
    setSchedules(prev => prev.filter(s => s.id !== id));
    // Also remove today's logs for this schedule
    setLogs(prev => prev.filter(l => l.scheduleId !== id));
  }, []);

  // Action: Refill stock
  const refillStock = useCallback((scheduleId: string, amount: number) => {
    setSchedules(prev => prev.map(s => {
      if (s.id === scheduleId) {
        return { ...s, currentStock: s.currentStock + amount };
      }
      return s;
    }));
  }, []);

  // Action: Mark dose as taken
  const markDoseAsTaken = useCallback((scheduleId: string, time: string, logId?: string) => {
    const schedule = schedules.find(s => s.id === scheduleId);
    if (!schedule) return;

    // Decrement stock if stock > 0
    setSchedules(prev => prev.map(s => {
      if (s.id === scheduleId) {
        const updatedStock = Math.max(0, s.currentStock - 1);
        return { ...s, currentStock: updatedStock };
      }
      return s;
    }));

    // Update or insert log
    setLogs(prev => {
      const existingIdx = prev.findIndex(
        l => l.scheduleId === scheduleId && 
             l.scheduledDate === todayStr && 
             (l.scheduledTime === time || formatTimeString(l.scheduledTime) === formatTimeString(time))
      );

      if (existingIdx >= 0) {
        const copy = [...prev];
        copy[existingIdx] = {
          ...copy[existingIdx],
          status: 'taken',
          actualTimestamp: new Date().toISOString()
        };
        return copy;
      } else {
        const newLog: MedicationLog = {
          id: logId || `log-${Date.now()}`,
          scheduleId,
          medicineName: schedule.medicineName,
          strength: schedule.strength,
          dose: schedule.dose,
          scheduledTime: time,
          scheduledDate: todayStr,
          actualTimestamp: new Date().toISOString(),
          status: 'taken'
        };
        return [...prev, newLog];
      }
    });
  }, [schedules, todayStr]);

  // Action: Undo dose status (mark back to upcoming)
  const undoDoseStatus = useCallback((scheduleId: string, time: string) => {
    // Re-increment stock
    setSchedules(prev => prev.map(s => {
      if (s.id === scheduleId) {
        return { ...s, currentStock: s.currentStock + 1 };
      }
      return s;
    }));

    setLogs(prev => {
      return prev.map(l => {
        if (
          l.scheduleId === scheduleId &&
          l.scheduledDate === todayStr &&
          (l.scheduledTime === time || formatTimeString(l.scheduledTime) === formatTimeString(time))
        ) {
          return { ...l, status: 'upcoming', actualTimestamp: undefined };
        }
        return l;
      });
    });
  }, [todayStr]);

  // Action: Toggle favorite
  const toggleFavorite = useCallback((medicineId: string) => {
    const updated = storageService.toggleFavorite(medicineId);
    setFavorites(updated);
  }, []);

  const isFavorite = useCallback((medicineId: string) => {
    return favorites.includes(medicineId);
  }, [favorites]);

  // Action: Reset all demo data
  const resetAllData = useCallback(() => {
    const reset = storageService.resetDemoData();
    setSchedules(reset.schedules);
    setLogs(reset.logs);
    setFavorites(reset.favorites);
  }, []);

  return (
    <MedicationContext.Provider
      value={{
        schedules,
        logs,
        favorites,
        todayDoses,
        todayStats,
        weeklyStats,
        monthlyAdherenceRate,
        lowStockMedications,
        addSchedule,
        updateSchedule,
        deleteSchedule,
        refillStock,
        markDoseAsTaken,
        undoDoseStatus,
        toggleFavorite,
        isFavorite,
        resetAllData
      }}
    >
      {children}
    </MedicationContext.Provider>
  );
};

export const useMedication = (): MedicationContextType => {
  const context = useContext(MedicationContext);
  if (!context) {
    throw new Error('useMedication must be used within a MedicationProvider');
  }
  return context;
};
