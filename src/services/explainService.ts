import { Medicine } from '../types';

export interface SimpleExplanationResult {
  medicineName: string;
  drugClass: string;
  technicalSummary: string;
  simpleLanguage: string;
  keyTakeaways: string[];
  source: 'database' | 'ai-model';
  generatedAt: string;
}

/**
 * Service to simplify complex medical and pharmacological monographs into everyday plain language.
 * Designed with an extensible contract to plug into Gemini / OpenAI backend endpoints without modifying UI components.
 */
export const explainService = {
  async explainMedicine(medicine: Medicine): Promise<SimpleExplanationResult> {
    // Simulate brief processing for realistic UX feel
    await new Promise(resolve => setTimeout(resolve, 350));

    if (medicine.simpleExplanation) {
      return {
        medicineName: medicine.genericName,
        drugClass: medicine.drugClass,
        technicalSummary: medicine.simpleExplanation.technicalSummary,
        simpleLanguage: medicine.simpleExplanation.simpleLanguage,
        keyTakeaways: medicine.simpleExplanation.keyTakeaways,
        source: 'database',
        generatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
    }

    // Default fallback generator if a custom added medicine doesn't have custom text
    return {
      medicineName: medicine.genericName,
      drugClass: medicine.drugClass,
      technicalSummary: `${medicine.genericName} is categorized under ${medicine.drugClass} with therapeutic indications for ${medicine.uses.slice(0, 2).join(', ')}.`,
      simpleLanguage: `This medicine is used to treat ${medicine.uses.slice(0, 2).join(' and ')}. Follow your doctor or pharmacist's schedule and directions.`,
      keyTakeaways: [
        `Dosage form: ${medicine.dosageForm} (${medicine.strength})`,
        `Common route: ${medicine.route}`,
        `Storage: ${medicine.storage}`
      ],
      source: 'database',
      generatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  }
};
