import { DrugInteraction } from '../types';

export const DRUG_INTERACTIONS_DATA: DrugInteraction[] = [
  {
    id: 'ibuprofen-aspirin',
    drugA: 'ibuprofen',
    drugB: 'aspirin',
    drugAName: 'Ibuprofen',
    drugBName: 'Aspirin',
    severity: 'high',
    headline: 'High Risk of Gastrointestinal Bleeding & Blocked Heart Protection',
    description: 'Taking Ibuprofen simultaneously with Aspirin significantly increases the risk of stomach ulcers and internal gastrointestinal bleeding. Furthermore, Ibuprofen blocks low-dose Aspirin from binding irreversibly to platelets, cancelling out Aspirin\'s life-saving cardioprotective anti-clotting benefits.',
    mechanism: 'Ibuprofen competitively occupies the active site channel of platelet COX-1, preventing aspirin from accessing and irreversibly acetylating Serine 529. Combined dual inhibition of gastric mucosal COX-1 severely compromises mucosal prostaglandin protective barriers.',
    clinicalPrecaution: 'If both must be taken, take immediate-release Aspirin at least 30 to 60 minutes BEFORE taking Ibuprofen, or wait at least 8 hours after taking Ibuprofen before taking Aspirin. Alternatively, use Paracetamol for routine pain relief. Consult your cardiologist or pharmacist.'
  },
  {
    id: 'atorvastatin-clarithromycin',
    drugA: 'atorvastatin',
    drugB: 'azithromycin', // and macrolides
    drugAName: 'Atorvastatin',
    drugBName: 'Azithromycin / Macrolides',
    severity: 'moderate',
    headline: 'Moderate Risk: Potential Elevation of Statin Blood Levels & Muscle Pain',
    description: 'Certain macrolide antibiotics (such as Clarithromycin and to a milder extent Azithromycin) inhibit the liver enzyme (CYP3A4) responsible for breaking down Atorvastatin, causing statin blood concentrations to rise significantly.',
    mechanism: 'Inhibition of cytochrome P450 3A4 metabolism and OATP1B1 hepatic transporters leads to elevated systemic statin bioavailability, increasing the risk of myalgia, elevated creatine kinase, and rarely severe rhabdomyolysis.',
    clinicalPrecaution: 'Monitor closely for unexplained muscle tenderness, weakness, or brownish tea-colored urine. For short antibiotic courses, a temporary hold on the statin may be recommended by your prescriber.'
  },
  {
    id: 'omeprazole-clopidogrel',
    drugA: 'omeprazole',
    drugB: 'aspirin',
    drugAName: 'Omeprazole',
    drugBName: 'Aspirin / Blood Thinners',
    severity: 'mild',
    headline: 'Mild to Moderate Interaction: Stomach Acid Change',
    description: 'Omeprazole reduces stomach acid, which protects the stomach from aspirin irritation. However, with certain other antiplatelet agents like Clopidogrel, Omeprazole significantly reduces conversion to active drug.',
    mechanism: 'Omeprazole is a competitive inhibitor of CYP2C19. It protects against NSAID/Aspirin-induced gastric mucosal injury, which is a therapeutic benefit, but pH elevation may slightly modify the dissolution rate of enteric-coated tablets.',
    clinicalPrecaution: 'Generally safe and frequently co-prescribed for stomach protection with aspirin. Take Omeprazole 30 minutes before breakfast. If on clopidogrel, Pantoprazole is usually preferred over Omeprazole.'
  },
  {
    id: 'cetirizine-alcohol',
    drugA: 'cetirizine',
    drugB: 'gabapentin',
    drugAName: 'Cetirizine',
    drugBName: 'Gabapentin',
    severity: 'moderate',
    headline: 'Moderate Risk: Additive Drowsiness & Impaired Coordination',
    description: 'Combining an antihistamine like Cetirizine with a central nervous system agent like Gabapentin can multiply sedative effects, causing pronounced drowsiness, slowed reflexes, dizziness, and cognitive sluggishness.',
    mechanism: 'Synergistic central nervous system depression across peripheral H1 receptor blockage and central voltage-gated calcium channel alpha-2-delta modulation.',
    clinicalPrecaution: 'Do not drive, cycle, or operate machinery if taking both. Take Cetirizine at bedtime if sedation occurs. Never combine with alcohol or sleeping pills without doctor supervision.'
  },
  {
    id: 'salbutamol-propranolol',
    drugA: 'salbutamol',
    drugB: 'amlodipine',
    drugAName: 'Salbutamol Inhaler',
    drugBName: 'Cardiovascular Antihypertensives',
    severity: 'mild',
    headline: 'Mild Interaction: Heart Rate & Blood Pressure Monitoring',
    description: 'Salbutamol can cause mild temporary increases in heart rate or tremors, while blood pressure medications like Amlodipine lower vascular resistance. (Note: Non-selective beta-blockers like Propranolol carry a HIGH risk of blocking salbutamol).',
    mechanism: 'Amlodipine relaxes vascular smooth muscle via L-type calcium channels. Salbutamol acts on beta-2 receptors in airways. Co-administration is generally clinically safe with standard therapeutic doses.',
    clinicalPrecaution: 'Continue using your rescue inhaler as prescribed for acute wheezing or asthma flare-ups. Report any persistent palpitations to your healthcare provider.'
  },
  {
    id: 'paracetamol-alcohol',
    drugA: 'paracetamol',
    drugB: 'diclofenac',
    drugAName: 'Paracetamol',
    drugBName: 'Diclofenac',
    severity: 'mild',
    headline: 'Mild / Favorable Combination when Dosed Correctly',
    description: 'Paracetamol and Diclofenac work through different pain pathways and are often safely used together in multimodal pain management for severe acute pain, provided recommended daily limits are not exceeded.',
    mechanism: 'Paracetamol acts centrally while Diclofenac acts primarily on peripheral inflammatory COX pathways. Because they have different organ clearance routes (hepatic vs renal/gastric), they provide complementary pain relief without duplicating NSAID stomach damage.',
    clinicalPrecaution: 'Do not exceed 4,000 mg of Paracetamol per day. Always take Diclofenac with food. Avoid adding a third painkiller (like Ibuprofen) to this regimen.'
  },
  {
    id: 'metformin-contrast',
    drugA: 'metformin',
    drugB: 'losartan',
    drugAName: 'Metformin',
    drugBName: 'Losartan',
    severity: 'mild',
    headline: 'Mild / Synergistic Therapy for Diabetic Kidney Protection',
    description: 'Metformin and Losartan are frequently and safely prescribed together in patients with Type 2 Diabetes and hypertension to protect renal microvasculature.',
    mechanism: 'Metformin manages glycemic levels via hepatic AMPK activation, while Losartan selectively blocks the AT1 receptor, reducing intraglomerular pressure and proteinuria.',
    clinicalPrecaution: 'Have your kidney function (eGFR, serum creatinine, and potassium) tested annually by your doctor. Stay well-hydrated during hot weather or exercise.'
  },
  {
    id: 'doxycycline-calcium',
    drugA: 'doxycycline',
    drugB: 'omeprazole',
    drugAName: 'Doxycycline',
    drugBName: 'Omeprazole / Antacids',
    severity: 'moderate',
    headline: 'Moderate Risk: Reduced Antibiotic Absorption',
    description: 'Taking Doxycycline with calcium-containing antacids, iron, or stomach acid suppressants like Omeprazole can form insoluble chemical complexes (chelation) and decrease antibiotic absorption by up to 50–80%.',
    mechanism: 'Multivalent cations (Ca2+, Mg2+, Al3+, Fe2+) chelate the tetracycline ring structure, forming non-absorbable chelates in the digestive tract. Decreased gastric acidity from PPIs also slows tetracycline tablet dissolution.',
    clinicalPrecaution: 'Take Doxycycline with a full glass of water at least 2 hours BEFORE or 3 hours AFTER taking antacids, calcium supplements, or milk.'
  },
  {
    id: 'sertraline-nsaid',
    drugA: 'sertraline',
    drugB: 'ibuprofen',
    drugAName: 'Sertraline',
    drugBName: 'Ibuprofen',
    severity: 'moderate',
    headline: 'Moderate Risk: Increased Risk of Stomach Ulcers & Bleeding',
    description: 'Combining SSRI antidepressants (like Sertraline) with NSAIDs (like Ibuprofen) approximately doubles or triples the risk of upper gastrointestinal mucosal bleeding.',
    mechanism: 'Platelets depend on serotonin uptake from plasma for normal platelet aggregation and clot formation. SSRIs deplete platelet serotonin stores, impairing hemostasis while NSAIDs simultaneously inhibit COX-1 gastric protection and platelet thromboxane.',
    clinicalPrecaution: 'For mild aches or fever, Paracetamol is the preferred first-line alternative. If an NSAID is necessary, your doctor may add a protective acid-reducing agent (such as Omeprazole or Pantoprazole).'
  },
  {
    id: 'amoxicillin-methotrexate',
    drugA: 'amoxicillin',
    drugB: 'paracetamol',
    drugAName: 'Amoxicillin',
    drugBName: 'Paracetamol',
    severity: 'none',
    headline: 'No Known Significant Drug Interaction',
    description: 'Amoxicillin and Paracetamol have no known harmful interactions and can be safely taken together when treating bacterial infections accompanied by pain or fever.',
    mechanism: 'Amoxicillin is primarily excreted unchanged by renal tubular secretion, while Paracetamol undergoes hepatic glucuronidation and sulfation. Their metabolic pathways do not conflict.',
    clinicalPrecaution: 'Safe to take together as instructed. Remember to complete the full antibiotic course and observe the daily dosage maximum for Paracetamol.'
  }
];

export const POPULAR_INTERACTION_PRESETS = [
  { drugAId: 'ibuprofen', drugBId: 'aspirin', label: 'Ibuprofen + Aspirin (High Risk)' },
  { drugAId: 'sertraline', drugBId: 'ibuprofen', label: 'Sertraline + Ibuprofen (GI Bleed Risk)' },
  { drugAId: 'doxycycline', drugBId: 'omeprazole', label: 'Doxycycline + Omeprazole (Absorption)' },
  { drugAId: 'cetirizine', drugBId: 'gabapentin', label: 'Cetirizine + Gabapentin (Sedation)' },
  { drugAId: 'amoxicillin', drugBId: 'paracetamol', label: 'Amoxicillin + Paracetamol (Safe Pair)' },
];

export function findDrugInteraction(medAId: string, medBId: string): DrugInteraction | null {
  if (!medAId || !medBId || medAId === medBId) return null;
  const a = medAId.toLowerCase().trim();
  const b = medBId.toLowerCase().trim();

  // Search direct match in database
  const found = DRUG_INTERACTIONS_DATA.find(
    item =>
      (item.drugA.includes(a) || a.includes(item.drugA)) &&
      (item.drugB.includes(b) || b.includes(item.drugB)) ||
      (item.drugA.includes(b) || b.includes(item.drugA)) &&
      (item.drugB.includes(a) || a.includes(item.drugB))
  );

  if (found) return found;

  return null;
}
