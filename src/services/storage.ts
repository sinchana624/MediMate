import { MedicationSchedule, MedicationLog } from '../types';
import { INITIAL_SCHEDULES, generateInitialLogs } from '../data/initialSeedData';

const STORAGE_KEYS = {
  SCHEDULES: 'medimate_schedules_v1',
  LOGS: 'medimate_logs_v1',
  FAVORITES: 'medimate_favorites_v1',
  REFILL_NOTIFIED: 'medimate_refill_notified_v1',
  LAST_SEEDED: 'medimate_last_seeded_v1',
};

export const storageService = {
  getSchedules(): MedicationSchedule[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SCHEDULES);
      if (!data) {
        const fallback = INITIAL_SCHEDULES;
        this.saveSchedules(fallback);
        return fallback;
      }
      return JSON.parse(data);
    } catch (e) {
      console.error('Failed to load schedules from localStorage', e);
      return INITIAL_SCHEDULES;
    }
  },

  saveSchedules(schedules: MedicationSchedule[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SCHEDULES, JSON.stringify(schedules));
    } catch (e) {
      console.error('Failed to save schedules to localStorage', e);
    }
  },

  getLogs(): MedicationLog[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LOGS);
      if (!data) {
        const initialLogs = generateInitialLogs();
        this.saveLogs(initialLogs);
        return initialLogs;
      }
      return JSON.parse(data);
    } catch (e) {
      console.error('Failed to load logs from localStorage', e);
      return generateInitialLogs();
    }
  },

  saveLogs(logs: MedicationLog[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
    } catch (e) {
      console.error('Failed to save logs to localStorage', e);
    }
  },

  getFavorites(): string[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return data ? JSON.parse(data) : ['paracetamol', 'amoxicillin', 'ibuprofen'];
    } catch (e) {
      console.error('Failed to get favorites', e);
      return ['paracetamol', 'amoxicillin'];
    }
  },

  saveFavorites(favorites: string[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    } catch (e) {
      console.error('Failed to save favorites', e);
    }
  },

  toggleFavorite(medicineId: string): string[] {
    const current = this.getFavorites();
    const index = current.indexOf(medicineId);
    let updated: string[];
    if (index >= 0) {
      updated = current.filter(id => id !== medicineId);
    } else {
      updated = [...current, medicineId];
    }
    this.saveFavorites(updated);
    return updated;
  },

  isFavorite(medicineId: string): boolean {
    return this.getFavorites().includes(medicineId);
  },

  resetDemoData(): { schedules: MedicationSchedule[]; logs: MedicationLog[]; favorites: string[] } {
    const initialLogs = generateInitialLogs();
    const initialFavorites = ['paracetamol', 'amoxicillin', 'ibuprofen'];
    this.saveSchedules(INITIAL_SCHEDULES);
    this.saveLogs(initialLogs);
    this.saveFavorites(initialFavorites);
    return {
      schedules: INITIAL_SCHEDULES,
      logs: initialLogs,
      favorites: initialFavorites
    };
  }
};
