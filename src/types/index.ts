export type MedicineCategory = 
  | 'pain-relief'
  | 'antibiotics'
  | 'cardiovascular'
  | 'respiratory'
  | 'cns'
  | 'gastrointestinal'
  | 'herbal';

export interface Medicine {
  id: string;
  genericName: string;
  brandNames: string[];
  drugClass: string;
  category: MedicineCategory;
  categoryLabel: string;
  dosageForm: string; // e.g. Tablet, Capsule, Inhaler, Syrup
  strength: string; // e.g. 500 mg, 10 mg, 100 mcg
  uses: string[];
  generalDosage: string;
  route: string; // Oral, Inhalation, Topical, etc.
  commonSideEffects: string[];
  seriousAdverseEffects: string[];
  contraindications: string[];
  precautions: string[];
  drugInteractions: string[];
  storage: string;
  simpleExplanation: {
    technicalSummary: string;
    simpleLanguage: string;
    keyTakeaways: string[];
  };
  iconName?: string;
}

export type DoseStatus = 'taken' | 'upcoming' | 'missed';

export interface MedicationSchedule {
  id: string;
  medicineId?: string;
  medicineName: string;
  genericName?: string;
  strength: string;
  dose: string; // e.g. 1 tablet, 2 puffs, 5 ml
  frequency: string; // Once daily, Twice daily, Three times daily, As needed
  times: string[]; // e.g. ["08:00", "20:00"]
  startDate: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  currentStock: number; // units remaining
  initialStock: number;
  instructions?: string; // e.g. Take with food, Take before bedtime
  colorTheme?: string;
  createdAt: string;
}

export interface MedicationLog {
  id: string;
  scheduleId: string;
  medicineName: string;
  strength: string;
  dose: string;
  scheduledTime: string; // e.g. "08:00"
  scheduledDate: string; // YYYY-MM-DD
  actualTimestamp?: string; // ISO string when taken
  status: DoseStatus;
}

export type InteractionSeverity = 'high' | 'moderate' | 'mild' | 'none';

export interface DrugInteraction {
  id: string;
  drugA: string; // generic or canonical name lowercase
  drugB: string; // generic or canonical name lowercase
  drugAName: string; // display name
  drugBName: string; // display name
  severity: InteractionSeverity;
  headline: string;
  description: string;
  mechanism: string;
  clinicalPrecaution: string;
}

export interface DayAdherence {
  dayName: string; // Mon, Tue, etc.
  fullDate: string; // YYYY-MM-DD
  scheduled: number;
  taken: number;
  adherencePercentage: number;
}
