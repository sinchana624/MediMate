import { MedicationSchedule, MedicationLog } from '../types';

export const INITIAL_SCHEDULES: MedicationSchedule[] = [
  {
    id: 'sched-1',
    medicineId: 'paracetamol',
    medicineName: 'Paracetamol',
    genericName: 'Paracetamol 500 mg',
    strength: '500 mg',
    dose: '1 tablet',
    frequency: 'Twice daily',
    times: ['08:00', '20:00'],
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 10 * 86400000).toISOString().split('T')[0],
    currentStock: 16,
    initialStock: 20,
    instructions: 'Take with water after meals',
    colorTheme: 'teal',
    createdAt: new Date().toISOString()
  },
  {
    id: 'sched-2',
    medicineId: 'amoxicillin',
    medicineName: 'Amoxicillin',
    genericName: 'Amoxicillin 500 mg',
    strength: '500 mg',
    dose: '1 capsule',
    frequency: 'Three times daily',
    times: ['08:00', '14:00', '20:00'],
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 12 * 86400000).toISOString().split('T')[0],
    currentStock: 12,
    initialStock: 21,
    instructions: 'Complete the full prescribed course',
    colorTheme: 'blue',
    createdAt: new Date().toISOString()
  },
  {
    id: 'sched-3',
    medicineId: 'cetirizine',
    medicineName: 'Cetirizine',
    genericName: 'Cetirizine 10 mg',
    strength: '10 mg',
    dose: '1 tablet',
    frequency: 'Once daily',
    times: ['21:00'],
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
    currentStock: 5,
    initialStock: 30,
    instructions: 'Take at bedtime with water',
    colorTheme: 'purple',
    createdAt: new Date().toISOString()
  },
  {
    id: 'sched-4',
    medicineId: 'vitamin-d',
    medicineName: 'Vitamin D',
    genericName: 'Vitamin D3 1000 IU',
    strength: '1000 IU',
    dose: '1 softgel',
    frequency: 'Twice daily',
    times: ['09:00', '21:00'],
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 20 * 86400000).toISOString().split('T')[0],
    currentStock: 14,
    initialStock: 30,
    instructions: 'Take with food for best absorption',
    colorTheme: 'amber',
    createdAt: new Date().toISOString()
  }
];

export function generateInitialLogs(): MedicationLog[] {
  const logs: MedicationLog[] = [];
  const todayStr = new Date().toISOString().split('T')[0];

  const pastDays = [6, 5, 4, 3, 2, 1];

  const dayPatterns: Record<number, { taken: string[]; missed: string[] }> = {
    6: { taken: ['sched-1-08:00','sched-1-20:00','sched-2-08:00','sched-2-14:00','sched-2-20:00','sched-3-21:00','sched-4-09:00','sched-4-21:00'], missed: [] },
    5: { taken: ['sched-1-08:00','sched-1-20:00','sched-2-08:00','sched-2-14:00','sched-2-20:00','sched-3-21:00','sched-4-09:00','sched-4-21:00'], missed: [] },
    4: { taken: ['sched-1-08:00','sched-1-20:00','sched-2-08:00','sched-2-14:00','sched-2-20:00','sched-3-21:00','sched-4-09:00','sched-4-21:00'], missed: [] },
    3: { taken: ['sched-1-08:00','sched-1-20:00','sched-2-08:00','sched-2-14:00','sched-2-20:00','sched-3-21:00','sched-4-09:00','sched-4-21:00'], missed: [] },
    2: { taken: ['sched-1-08:00','sched-1-20:00','sched-2-08:00','sched-2-14:00','sched-2-20:00','sched-3-21:00','sched-4-09:00'], missed: ['sched-4-21:00'] },
    1: { taken: ['sched-1-08:00','sched-1-20:00','sched-2-08:00','sched-2-14:00','sched-2-20:00','sched-4-09:00'], missed: ['sched-3-21:00','sched-4-21:00'] }
  };

  const scheduleMap = {
    'sched-1-08:00': { scheduleId: 'sched-1', medicineName: 'Paracetamol', strength: '500 mg', dose: '1 tablet', time: '08:00' },
    'sched-1-20:00': { scheduleId: 'sched-1', medicineName: 'Paracetamol', strength: '500 mg', dose: '1 tablet', time: '20:00' },
    'sched-2-08:00': { scheduleId: 'sched-2', medicineName: 'Amoxicillin', strength: '500 mg', dose: '1 capsule', time: '08:00' },
    'sched-2-14:00': { scheduleId: 'sched-2', medicineName: 'Amoxicillin', strength: '500 mg', dose: '1 capsule', time: '14:00' },
    'sched-2-20:00': { scheduleId: 'sched-2', medicineName: 'Amoxicillin', strength: '500 mg', dose: '1 capsule', time: '20:00' },
    'sched-3-21:00': { scheduleId: 'sched-3', medicineName: 'Cetirizine', strength: '10 mg', dose: '1 tablet', time: '21:00' },
    'sched-4-09:00': { scheduleId: 'sched-4', medicineName: 'Vitamin D', strength: '1000 IU', dose: '1 softgel', time: '09:00' },
    'sched-4-21:00': { scheduleId: 'sched-4', medicineName: 'Vitamin D', strength: '1000 IU', dose: '1 softgel', time: '21:00' }
  } as const;

  pastDays.forEach(daysAgo => {
    const d = new Date(Date.now() - daysAgo * 86400000);
    const dateStr = d.toISOString().split('T')[0];
    const pattern = dayPatterns[daysAgo];

    [...pattern.taken, ...pattern.missed].forEach((key, index) => {
      const meta = scheduleMap[key as keyof typeof scheduleMap];
      const isTaken = pattern.taken.includes(key);
      const actualTime = isTaken ? `${dateStr}T${meta.time}:05:00Z` : undefined;

      logs.push({
        id: `log-${dateStr}-${meta.scheduleId}-${meta.time}`,
        scheduleId: meta.scheduleId,
        medicineName: meta.medicineName,
        strength: meta.strength,
        dose: meta.dose,
        scheduledTime: meta.time,
        scheduledDate: dateStr,
        actualTimestamp: actualTime,
        status: isTaken ? 'taken' : 'missed'
      });
    });
  });

  const todayDoseMap = {
    'sched-1-08:00': { scheduleId: 'sched-1', medicineName: 'Paracetamol', strength: '500 mg', dose: '1 tablet', time: '08:00' },
    'sched-1-20:00': { scheduleId: 'sched-1', medicineName: 'Paracetamol', strength: '500 mg', dose: '1 tablet', time: '20:00' },
    'sched-2-08:00': { scheduleId: 'sched-2', medicineName: 'Amoxicillin', strength: '500 mg', dose: '1 capsule', time: '08:00' },
    'sched-2-14:00': { scheduleId: 'sched-2', medicineName: 'Amoxicillin', strength: '500 mg', dose: '1 capsule', time: '14:00' },
    'sched-2-20:00': { scheduleId: 'sched-2', medicineName: 'Amoxicillin', strength: '500 mg', dose: '1 capsule', time: '20:00' },
    'sched-3-21:00': { scheduleId: 'sched-3', medicineName: 'Cetirizine', strength: '10 mg', dose: '1 tablet', time: '21:00' },
    'sched-4-09:00': { scheduleId: 'sched-4', medicineName: 'Vitamin D', strength: '1000 IU', dose: '1 softgel', time: '09:00' },
    'sched-4-21:00': { scheduleId: 'sched-4', medicineName: 'Vitamin D', strength: '1000 IU', dose: '1 softgel', time: '21:00' }
  } as const;

  const todayTaken = ['sched-1-08:00', 'sched-2-08:00', 'sched-4-09:00'];
  const todayUpcoming = ['sched-1-20:00', 'sched-2-14:00', 'sched-2-20:00', 'sched-3-21:00', 'sched-4-21:00'];

  [...todayTaken, ...todayUpcoming].forEach((key) => {
    const meta = todayDoseMap[key as keyof typeof todayDoseMap];
    logs.push({
      id: `log-today-${meta.scheduleId}-${meta.time}`,
      scheduleId: meta.scheduleId,
      medicineName: meta.medicineName,
      strength: meta.strength,
      dose: meta.dose,
      scheduledTime: meta.time,
      scheduledDate: todayStr,
      actualTimestamp: todayTaken.includes(key) ? `${todayStr}T${meta.time}:05:00Z` : undefined,
      status: todayTaken.includes(key) ? 'taken' : 'upcoming'
    });
  });

  return logs;
}
