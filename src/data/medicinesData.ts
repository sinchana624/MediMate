import { Medicine } from '../types';

export const MEDICINES_DATA: Medicine[] = [
  {
    id: 'paracetamol',
    genericName: 'Paracetamol',
    brandNames: ['Tylenol', 'Panadol', 'Calpol', 'Crocin', 'Dolo 650'],
    drugClass: 'Analgesic & Antipyretic (Para-aminophenol derivative)',
    category: 'pain-relief',
    categoryLabel: 'Pain Relief',
    dosageForm: 'Oral Tablet / Capsule / Syrup',
    strength: '500 mg / 650 mg',
    uses: [
      'Mild to moderate pain relief (headache, toothache, muscle ache)',
      'Reduction of fever (antipyretic)',
      'Osteoarthritis pain management (first-line)',
      'Post-vaccination discomfort'
    ],
    generalDosage: 'Adults: 500 mg to 1000 mg every 4 to 6 hours as needed. Maximum 4000 mg (4 g) per 24-hour period.',
    route: 'Oral / Rectal / Intravenous',
    commonSideEffects: [
      'Nausea (mild)',
      'Headache (occasional)',
      'Constipation (mild/transient)'
    ],
    seriousAdverseEffects: [
      'Hepatotoxicity (liver damage with overdose or alcohol use)',
      'Severe cutaneous adverse reactions (Stevens-Johnson syndrome - rare)',
      'Anaphylaxis / acute allergic reaction'
    ],
    contraindications: [
      'Severe active hepatic impairment or acute liver disease',
      'Known hypersensitivity to paracetamol / acetaminophen'
    ],
    precautions: [
      'Do not exceed maximum daily dosage to prevent severe hepatotoxicity',
      'Avoid chronic alcohol consumption while taking this medication',
      'Check combined cold/flu medications to avoid accidental paracetamol double-dosing'
    ],
    drugInteractions: [
      'Warfarin (chronic high doses may enhance anticoagulation)',
      'Alcohol (increased hepatotoxicity risk)',
      'Isoniazid (increased risk of liver injury)'
    ],
    storage: 'Store below 25°C (77°F) in a dry place away from direct moisture and heat.',
    simpleExplanation: {
      technicalSummary: 'Paracetamol is a central analgesic and antipyretic agent that inhibits prostaglandin synthesis in the central nervous system and modulates cannabinoid/vanilloid receptors.',
      simpleLanguage: 'This medicine is a trusted everyday pain reliever and fever reducer. It works by telling your brain to lower fever and feel less pain.',
      keyTakeaways: [
        'Take with a full glass of water, with or without food',
        'Never take more than 4,000 mg in 24 hours to protect your liver',
        'Always check labels of cough/cold syrups to make sure they do not also contain paracetamol'
      ]
    }
  },
  {
    id: 'ibuprofen',
    genericName: 'Ibuprofen',
    brandNames: ['Advil', 'Motrin', 'Nurofen', 'Brufen'],
    drugClass: 'Nonsteroidal Anti-inflammatory Drug (NSAID)',
    category: 'pain-relief',
    categoryLabel: 'Pain Relief',
    dosageForm: 'Film-coated Tablet / Softgel Capsule',
    strength: '200 mg / 400 mg / 600 mg',
    uses: [
      'Inflammatory pain (arthritis, tendonitis, sprains)',
      'Dysmenorrhea (period cramps)',
      'Dental pain and post-surgical swelling',
      'Fever and headache'
    ],
    generalDosage: 'Adults: 200 mg to 400 mg every 4 to 6 hours after meals. Maximum 1200 mg (OTC) or 2400 mg (prescribed) daily.',
    route: 'Oral',
    commonSideEffects: [
      'Stomach upset or heartburn',
      'Nausea or abdominal pain',
      'Dizziness or mild lightheadedness'
    ],
    seriousAdverseEffects: [
      'Gastrointestinal ulceration or bleeding',
      'Renal impairment / acute kidney injury',
      'Increased cardiovascular thrombotic risk with long-term high dose'
    ],
    contraindications: [
      'Active peptic ulcer disease or history of GI bleeding',
      'Severe heart failure or severe renal failure',
      'Third trimester of pregnancy',
      'History of aspirin-exacerbated respiratory disease'
    ],
    precautions: [
      'Always take with food, milk, or immediately after a meal to protect the stomach',
      'Stay well-hydrated to protect kidney function',
      'Use the lowest effective dose for the shortest duration necessary'
    ],
    drugInteractions: [
      'Aspirin (interferes with cardioprotective antiplatelet effect of aspirin)',
      'Anticoagulants (e.g., Warfarin, Rivaroxaban - heightened bleeding risk)',
      'ACE inhibitors and Diuretics (reduced antihypertensive effect, increased renal stress)'
    ],
    storage: 'Store between 15°C and 30°C in a tightly closed container away from humidity.',
    simpleExplanation: {
      technicalSummary: 'Ibuprofen reversibly inhibits cyclooxygenase-1 (COX-1) and COX-2 enzymes, thereby blocking inflammatory prostaglandin cascades.',
      simpleLanguage: 'This is an anti-inflammatory pain reliever. It cools down swelling, calms aching joints and muscles, and helps with headaches and cramps.',
      keyTakeaways: [
        'Always take with or right after food to prevent stomach irritation',
        'Do not take together with Aspirin or other NSAID pain relievers unless advised by a doctor',
        'Drink plenty of fluids while taking this medicine'
      ]
    }
  },
  {
    id: 'amoxicillin',
    genericName: 'Amoxicillin',
    brandNames: ['Amoxil', 'Moxatag', 'Novamox', 'Augmentin (when + clavulanate)'],
    drugClass: 'Aminopenicillin Beta-lactam Antibiotic',
    category: 'antibiotics',
    categoryLabel: 'Antibiotics',
    dosageForm: 'Capsule / Oral Suspension / Dispersible Tablet',
    strength: '250 mg / 500 mg / 875 mg',
    uses: [
      'Bacterial respiratory tract infections (bronchitis, pneumonia)',
      'Acute otitis media (ear infections) & bacterial sinusitis',
      'Streptococcal pharyngitis (strep throat)',
      'Urinary tract and skin infections'
    ],
    generalDosage: 'Adults: 250 mg to 500 mg every 8 hours, or 500 mg to 875 mg every 12 hours for 5 to 10 days.',
    route: 'Oral',
    commonSideEffects: [
      'Mild diarrhea or loose stools',
      'Nausea and stomach discomfort',
      'Mild rash or itching'
    ],
    seriousAdverseEffects: [
      'Clostridioides difficile-associated severe colitis / diarrhea',
      'Severe allergic anaphylaxis (angioedema, bronchospasm)',
      'Erythema multiforme or Toxic Epidermal Necrolysis'
    ],
    contraindications: [
      'Confirmed history of severe hypersensitivity (anaphylaxis) to penicillins or beta-lactams',
      'Infectious mononucleosis (high risk of non-allergic maculopapular rash)'
    ],
    precautions: [
      'Complete the entire prescribed course even if symptoms resolve early',
      'Inform doctor immediately if persistent watery diarrhea develops',
      'Does not work against viral infections such as common cold or flu'
    ],
    drugInteractions: [
      'Methotrexate (reduced clearance leading to toxicity)',
      'Allopurinol (increased incidence of rash)',
      'Oral typhoid vaccine (diminished vaccine efficacy)'
    ],
    storage: 'Capsules: Room temperature (15–25°C). Reconstituted liquid suspension: Store in refrigerator (2–8°C) and discard after 14 days.',
    simpleExplanation: {
      technicalSummary: 'Amoxicillin inhibits bacterial cell wall biosynthesis by binding to penicillin-binding proteins (PBPs), causing cell lysis and death in susceptible bacteria.',
      simpleLanguage: 'This is a penicillin antibiotic that fights off bacterial infections by breaking down the protective walls of bacteria so your body can eliminate them.',
      keyTakeaways: [
        'Finish the full course of pills exactly as prescribed, even if you feel 100% better',
        'Taking a probiotic or eating yogurt may help prevent mild antibiotic-related tummy upset',
        'Call your doctor immediately if you develop a severe rash or difficulty breathing'
      ]
    }
  },
  {
    id: 'azithromycin',
    genericName: 'Azithromycin',
    brandNames: ['Zithromax', 'Z-Pak', 'Azee', 'Azithral'],
    drugClass: 'Macrolide Antibiotic (Azalide subclass)',
    category: 'antibiotics',
    categoryLabel: 'Antibiotics',
    dosageForm: 'Film-coated Tablet / Oral Suspension',
    strength: '250 mg / 500 mg',
    uses: [
      'Community-acquired pneumonia and exacerbation of COPD',
      'Acute bacterial sinusitis and tonsillitis',
      'Chlamydial genital infections and urethritis',
      'Skin and soft tissue bacterial infections'
    ],
    generalDosage: 'Adults: Commonly 500 mg single dose on Day 1, followed by 250 mg once daily on Days 2–5 (Standard 5-day Z-Pak).',
    route: 'Oral / Intravenous',
    commonSideEffects: [
      'Nausea, abdominal cramping, and diarrhea',
      'Vomiting',
      'Temporary alteration of taste'
    ],
    seriousAdverseEffects: [
      'QT interval prolongation and torsades de pointes arrhythmia',
      'Cholestatic jaundice and hepatic dysfunction',
      'Clostridioides difficile colitis'
    ],
    contraindications: [
      'Known hypersensitivity to azithromycin, erythromycin, or any macrolide',
      'Previous history of cholestatic jaundice or hepatic impairment associated with azithromycin'
    ],
    precautions: [
      'Caution in patients with known cardiac rhythm disorders or electrolyte abnormalities',
      'Space out antacids containing aluminum or magnesium by at least 2 hours'
    ],
    drugInteractions: [
      'QT-prolonging drugs (e.g., Amiodarone, Sotalol, Citalopram)',
      'Warfarin (monitor INR carefully due to potential enhanced bleeding)',
      'Digoxin (may elevate serum digoxin concentrations)'
    ],
    storage: 'Store tablets at 15°C to 30°C. Protect from moisture.',
    simpleExplanation: {
      technicalSummary: 'Azithromycin binds reversibly to the 50S ribosomal subunit of susceptible microorganisms, inhibiting RNA-dependent protein synthesis.',
      simpleLanguage: 'This is a fast-acting antibiotic that stops bacteria from producing the proteins they need to multiply and survive.',
      keyTakeaways: [
        'Can be taken once a day with or without food',
        'Do not take magnesium or aluminum antacids at the same time',
        'Always complete the prescribed 3 to 5 day regimen'
      ]
    }
  },
  {
    id: 'cetirizine',
    genericName: 'Cetirizine Hydrochloride',
    brandNames: ['Zyrtec', 'Cetzine', 'Alerid', 'Piriteze'],
    drugClass: 'Second-Generation H1-Antihistamine',
    category: 'respiratory',
    categoryLabel: 'Respiratory',
    dosageForm: 'Film-coated Tablet / Chewable Tablet / Syrup',
    strength: '5 mg / 10 mg',
    uses: [
      'Allergic rhinitis (hay fever, sneezing, runny nose, itchy eyes)',
      'Chronic idiopathic urticaria (hives and itchy skin wheals)',
      'Allergic conjunctivitis and pet dander allergy'
    ],
    generalDosage: 'Adults and children 6+: 5 mg to 10 mg once daily, preferably in the evening.',
    route: 'Oral',
    commonSideEffects: [
      'Mild drowsiness or fatigue (less than 1st generation antihistamines)',
      'Dry mouth',
      'Mild dizziness or headache'
    ],
    seriousAdverseEffects: [
      'Severe hypersensitivity reactions (rare)',
      'Urinary retention (in predisposed prostatic hypertrophy)',
      'Paradoxical CNS excitation (rare in children)'
    ],
    contraindications: [
      'End-stage renal disease (CrCl < 10 mL/min)',
      'Known allergy to cetirizine or hydroxyzine'
    ],
    precautions: [
      'May cause mild sedation; exercise caution when driving or operating machinery',
      'Avoid concomitant alcohol consumption',
      'Adjust dose in elderly or renal impairment'
    ],
    drugInteractions: [
      'Alcohol and CNS depressants (additive sedation and impairment)',
      'Theophylline (minor decrease in cetirizine clearance)'
    ],
    storage: 'Store at 20°C to 25°C. Keep bottle tightly closed.',
    simpleExplanation: {
      technicalSummary: 'Cetirizine selectively antagonizes peripheral H1 histamine receptors, suppressing histamine-mediated capillary permeability and flare responses.',
      simpleLanguage: 'This is a daily allergy tablet that blocks histamine, the natural body chemical that causes sneezing, runny nose, watery eyes, and itchy hives.',
      keyTakeaways: [
        'Works for a full 24 hours on a single 10 mg dose',
        'Best taken in the evening if you feel slight sleepiness',
        'Much less drowsy than older allergy pills'
      ]
    }
  },
  {
    id: 'omeprazole',
    genericName: 'Omeprazole',
    brandNames: ['Prilosec', 'Losec', 'Omez', 'Gasec'],
    drugClass: 'Proton Pump Inhibitor (PPI)',
    category: 'gastrointestinal',
    categoryLabel: 'Gastrointestinal',
    dosageForm: 'Delayed-release Capsule / Tablet',
    strength: '20 mg / 40 mg',
    uses: [
      'Gastroesophageal Reflux Disease (GERD) & heartburn relief',
      'Gastric and duodenal ulcer healing and maintenance',
      'Eradication of Helicobacter pylori (in combination with antibiotics)',
      'Zollinger-Ellison syndrome & prevention of NSAID-induced ulcers'
    ],
    generalDosage: 'Adults: 20 mg to 40 mg once daily in the morning, 30 to 60 minutes before breakfast.',
    route: 'Oral',
    commonSideEffects: [
      'Headache',
      'Abdominal pain, flatulence, and nausea',
      'Diarrhea or constipation'
    ],
    seriousAdverseEffects: [
      'Hypomagnesemia and vitamin B12 deficiency (with long-term use > 1 year)',
      'Increased risk of bone fractures (osteoporosis-related) with chronic therapy',
      'Acute interstitial nephritis (rare renal reaction)'
    ],
    contraindications: [
      'Concomitant use with Rilpivirine-containing antiretroviral regimens',
      'Known hypersensitivity to substituted benzimidazoles'
    ],
    precautions: [
      'Swallow capsules whole; do not crush or chew delayed-release pellets',
      'Long-term suppression of stomach acid may alter mineral and vitamin absorption',
      'Symptomatic response does not preclude the presence of gastric malignancy'
    ],
    drugInteractions: [
      'Clopidogrel (omeprazole inhibits CYP2C19, reducing active clopidogrel antiplatelet levels)',
      'Methotrexate (may elevate methotrexate blood concentrations)',
      'Ketoconazole/Itraconazole/Iron (reduced absorption due to raised gastric pH)'
    ],
    storage: 'Store between 15°C and 30°C in a dry place. Protect from moisture and light.',
    simpleExplanation: {
      technicalSummary: 'Omeprazole irreversibly inhibits the H+/K+ ATPase enzyme system (proton pump) in gastric parietal cells, significantly decreasing basal and stimulated gastric acid secretion.',
      simpleLanguage: 'This medicine turns down the acid pumps in your stomach to give your stomach lining and esophagus time to heal from heartburn and acid reflux.',
      keyTakeaways: [
        'Take in the morning 30–60 minutes before your first meal for maximum effect',
        'Swallow the capsule whole with water; do not crush or chew',
        'Use as directed by your doctor rather than continuous unmonitored years'
      ]
    }
  },
  {
    id: 'pantoprazole',
    genericName: 'Pantoprazole Sodium',
    brandNames: ['Protonix', 'Pantocid', 'Pan 40', 'Controloc'],
    drugClass: 'Proton Pump Inhibitor (PPI)',
    category: 'gastrointestinal',
    categoryLabel: 'Gastrointestinal',
    dosageForm: 'Delayed-release Tablet / IV Injection',
    strength: '20 mg / 40 mg',
    uses: [
      'Erosive esophagitis associated with GERD',
      'Maintenance of healing in erosive esophagitis',
      'Pathological hypersecretory conditions (Zollinger-Ellison syndrome)',
      'Prevention of stress-related mucosal bleeding in hospital settings'
    ],
    generalDosage: 'Adults: 40 mg once daily in the morning, 30 minutes before breakfast.',
    route: 'Oral / Intravenous',
    commonSideEffects: [
      'Headache',
      'Mild diarrhea or loose stools',
      'Gas / abdominal distention'
    ],
    seriousAdverseEffects: [
      'Clostridioides difficile-associated diarrhea',
      'Bone mineral density loss with chronic high-dose therapy',
      'Subacute cutaneous lupus erythematosus'
    ],
    contraindications: [
      'Co-administration with rilpivirine',
      'Hypersensitivity to pantoprazole or other benzimidazoles'
    ],
    precautions: [
      'Take 30 minutes before breakfast for optimal suppression of acid pumps',
      'Has lower CYP2C19 interaction potential than omeprazole, but caution remains',
      'Monitor magnesium levels during prolonged therapy'
    ],
    drugInteractions: [
      'Atazanavir and Nelfinavir (substantially reduced antiviral concentrations)',
      'Warfarin (monitor PT/INR occasionally)',
      'Mycophenolate mofetil (reduced exposure to active mycophenolic acid)'
    ],
    storage: 'Store at 20°C to 25°C (68°F to 77°F). Protect from excessive moisture.',
    simpleExplanation: {
      technicalSummary: 'Pantoprazole forms a covalent disulfide bond with cysteines on the gastric H+/K+-ATPase, blocking final gastric hydrochloric acid secretion.',
      simpleLanguage: 'A soothing acid-reducer that calms severe acid reflux, allowing irritated stomach and throat tissues to recover.',
      keyTakeaways: [
        'Take once daily in the morning before breakfast',
        'Do not split or crush the protective delayed-release tablet',
        'Generally well-tolerated with low drug interaction risk'
      ]
    }
  },
  {
    id: 'metformin',
    genericName: 'Metformin Hydrochloride',
    brandNames: ['Glucophage', 'Fortamet', 'Glycomet', 'Riomet'],
    drugClass: 'Biguanide Antihyperglycemic Agent',
    category: 'cns',
    categoryLabel: 'Metabolic & CNS',
    dosageForm: 'Immediate-release / Extended-release (ER) Tablet',
    strength: '500 mg / 850 mg / 1000 mg',
    uses: [
      'Type 2 Diabetes Mellitus glycemic management (first-line therapy)',
      'Prevention of type 2 diabetes in high-risk prediabetic patients',
      'Polycystic Ovary Syndrome (PCOS) insulin resistance management (off-label)'
    ],
    generalDosage: 'Adults: Start 500 mg twice daily with meals or 500–1000 mg ER once daily with evening dinner. Titrate gradually to max 2000–2500 mg daily.',
    route: 'Oral',
    commonSideEffects: [
      'Gastrointestinal distress: diarrhea, nausea, vomiting, flatulence',
      'Metallic taste in mouth',
      'Loss of appetite (mild weight reduction)'
    ],
    seriousAdverseEffects: [
      'Lactic acidosis (rare but life-threatening metabolic emergency)',
      'Vitamin B12 deficiency with long-term use (causing neuropathy/anemia)'
    ],
    contraindications: [
      'Severe renal impairment (eGFR < 30 mL/min/1.73 m²)',
      'Acute or chronic metabolic acidosis, including diabetic ketoacidosis',
      'Severe tissue hypoperfusion (decompensated heart failure, shock)'
    ],
    precautions: [
      'Always take with or immediately after meals to reduce stomach upset',
      'Temporarily discontinue before iodinated contrast radiographic procedures',
      'Avoid excessive alcohol consumption to prevent lactic acid buildup'
    ],
    drugInteractions: [
      'Iodinated Contrast Agents (risk of acute kidney injury and lactic acidosis)',
      'Alcohol (potentiates metformin effect on lactate metabolism)',
      'Cimetidine and Dolutegravir (increased metformin plasma levels)'
    ],
    storage: 'Store at 20°C to 25°C in a dry container. Keep out of reach of children.',
    simpleExplanation: {
      technicalSummary: 'Metformin decreases hepatic gluconeogenesis, reduces intestinal glucose absorption, and enhances peripheral insulin sensitivity by activating AMP-activated protein kinase (AMPK).',
      simpleLanguage: 'This is the gold-standard medicine for blood sugar control. It helps your body respond better to its own insulin and stops the liver from dumping excess sugar into your blood.',
      keyTakeaways: [
        'Always take with meals to protect your stomach from nausea or cramps',
        'Does not typically cause low blood sugar (hypoglycemia) when taken alone',
        'Have your kidney function and vitamin B12 levels checked periodically by your doctor'
      ]
    }
  },
  {
    id: 'amlodipine',
    genericName: 'Amlodipine Besylate',
    brandNames: ['Norvasc', 'Amlong', 'Istin', 'Amlovas'],
    drugClass: 'Dihydropyridine Calcium Channel Blocker',
    category: 'cardiovascular',
    categoryLabel: 'Cardiovascular',
    dosageForm: 'Oral Tablet',
    strength: '2.5 mg / 5 mg / 10 mg',
    uses: [
      'Essential hypertension (high blood pressure) management',
      'Chronic stable angina (exertional chest pain)',
      'Vasospastic (Prinzmetal\'s) angina',
      'Coronary artery disease risk reduction'
    ],
    generalDosage: 'Adults: 5 mg once daily, adjusted every 7 to 14 days to a maximum of 10 mg once daily. Elderly may start at 2.5 mg.',
    route: 'Oral',
    commonSideEffects: [
      'Peripheral edema (swelling of ankles and feet)',
      'Flushing or warm sensation',
      'Dizziness and headache',
      'Palpitations'
    ],
    seriousAdverseEffects: [
      'Severe hypotension (especially in aortic stenosis)',
      'Worsening angina or acute myocardial infarction upon initiation (rare paradoxical effect)',
      'Gingival hyperplasia (gum enlargement)'
    ],
    contraindications: [
      'Severe hypotension or cardiogenic shock',
      'Known hypersensitivity to amlodipine or other dihydropyridines'
    ],
    precautions: [
      'Take at the same time every day with or without food',
      'Notify doctor if ankle swelling becomes bothersome or severe',
      'Avoid sudden discontinuation to prevent rebound hypertension'
    ],
    drugInteractions: [
      'Simvastatin (limit simvastatin dose to 20 mg daily due to elevated myopathy risk)',
      'CYP3A4 inhibitors (e.g., Ketoconazole, Itraconazole, Diltiazem - increases amlodipine exposure)',
      'Cyclosporine and Tacrolimus (increased immunosuppressant levels)'
    ],
    storage: 'Store between 15°C and 30°C in a tight, light-resistant container.',
    simpleExplanation: {
      technicalSummary: 'Amlodipine selectively blocks the transmembrane influx of calcium ions into cardiac and vascular smooth muscle cells, causing peripheral arterial vasodilation.',
      simpleLanguage: 'This blood pressure tablet relaxes and widens your blood vessels so your heart can pump blood more easily throughout your body.',
      keyTakeaways: [
        'Take once daily, morning or night, at the same consistent time',
        'Watch for mild ankle or foot swelling and let your doctor know if it occurs',
        'Keep taking it regularly even when you feel completely fine, as high blood pressure often has no symptoms'
      ]
    }
  },
  {
    id: 'atorvastatin',
    genericName: 'Atorvastatin Calcium',
    brandNames: ['Lipitor', 'Atorva', 'Lipvas', 'Sortis'],
    drugClass: 'HMG-CoA Reductase Inhibitor (Statin)',
    category: 'cardiovascular',
    categoryLabel: 'Cardiovascular',
    dosageForm: 'Film-coated Tablet',
    strength: '10 mg / 20 mg / 40 mg / 80 mg',
    uses: [
      'Primary hypercholesterolemia and mixed dyslipidemia',
      'Reduction of LDL cholesterol and triglycerides; elevation of HDL',
      'Primary and secondary cardiovascular risk reduction (heart attack, stroke)',
      'Atherosclerotic cardiovascular disease management'
    ],
    generalDosage: 'Adults: 10 mg to 80 mg once daily, taken at any time of day with or without food.',
    route: 'Oral',
    commonSideEffects: [
      'Myalgia (mild muscle aches)',
      'Mild gastrointestinal symptoms (diarrhea, indigestion)',
      'Nasopharyngitis / joint discomfort'
    ],
    seriousAdverseEffects: [
      'Rhabdomyolysis (severe muscle breakdown with dark urine and kidney injury)',
      'Hepatotoxicity / clinically significant transaminase elevations',
      'Mild elevation of HbA1c / fasting blood sugar'
    ],
    contraindications: [
      'Active liver disease or unexplained persistent elevations of hepatic transaminases',
      'Pregnancy and breastfeeding (teratogenic potential)'
    ],
    precautions: [
      'Report unexplained muscle pain, tenderness, or weakness immediately',
      'Avoid large quantities of grapefruit juice (> 1 liter/day), which inhibits CYP3A4 metabolism',
      'Baseline liver function tests are recommended before starting'
    ],
    drugInteractions: [
      'Clarithromycin, Erythromycin, Itraconazole (potent CYP3A4 inhibitors greatly raise statin levels)',
      'Gemfibrozil and Fibrates (substantially increased rhabdomyolysis risk)',
      'Cyclosporine (limit atorvastatin dose)'
    ],
    storage: 'Store at controlled room temperature (20–25°C). Protect from moisture.',
    simpleExplanation: {
      technicalSummary: 'Atorvastatin competitively inhibits 3-hydroxy-3-methylglutaryl-coenzyme A (HMG-CoA) reductase, the rate-limiting enzyme in cholesterol biosynthesis.',
      simpleLanguage: 'This is a cholesterol-lowering tablet. It prevents your liver from making "bad" LDL cholesterol and helps protect your blood vessels from blockages.',
      keyTakeaways: [
        'Can be taken anytime of day, with or without food (try to keep the same daily hour)',
        'Report any unusual muscle aches or dark-colored urine to your doctor right away',
        'Avoid consuming large amounts of grapefruit juice while on this medication'
      ]
    }
  },
  {
    id: 'aspirin',
    genericName: 'Acetylsalicylic Acid (Aspirin)',
    brandNames: ['Bayer Aspirin', 'Ecotrin', 'Disprin', 'Cardiprin', 'Ecosprin'],
    drugClass: 'Salicylate / Antiplatelet Agent / NSAID',
    category: 'cardiovascular',
    categoryLabel: 'Cardiovascular & Pain',
    dosageForm: 'Enteric-coated Tablet / Chewable Tablet / Dispersible',
    strength: '75 mg / 81 mg (Low Dose) / 325 mg / 500 mg',
    uses: [
      'Secondary prevention of myocardial infarction (heart attack) and stroke (Low Dose 75–81 mg)',
      'Acute coronary syndrome and stent thrombosis prophylaxis',
      'Mild to moderate pain and headache (Higher doses 325–500 mg)',
      'Kawasaki disease and rheumatic fever (specialist management)'
    ],
    generalDosage: 'Cardiovascular protection: 75 mg to 100 mg once daily. Pain/fever: 325 mg to 650 mg every 4–6 hours (max 4 g/day).',
    route: 'Oral',
    commonSideEffects: [
      'Gastric irritation, dyspepsia, and nausea',
      'Slightly increased tendency to bruise or bleed from minor cuts'
    ],
    seriousAdverseEffects: [
      'Gastrointestinal bleeding and peptic ulceration',
      'Hemorrhagic stroke',
      'Reye\'s syndrome in children/adolescents recovering from viral infections',
      'Aspirin-induced asthma / bronchospasm'
    ],
    contraindications: [
      'Children under 16 years old with viral symptoms (Reye\'s syndrome risk)',
      'Active peptic ulceration or bleeding disorders (hemophilia, thrombocytopenia)',
      'Severe salicylate hypersensitivity'
    ],
    precautions: [
      'Use enteric-coated formulations to minimize direct stomach contact',
      'Inform dentists and surgeons before planned surgical procedures',
      'Avoid taking simultaneously with other NSAIDs like ibuprofen without medical guidance'
    ],
    drugInteractions: [
      'Ibuprofen (interferes with irreversible platelet COX-1 binding of low-dose aspirin)',
      'Warfarin / DOACs / Clopidogrel (additive bleeding risk)',
      'Methotrexate and SSRIs (increased toxicity and gastrointestinal bleeding risk)'
    ],
    storage: 'Store tightly closed in a cool, dry place. Discard if pills smell strongly of vinegar (acetic acid breakdown).',
    simpleExplanation: {
      technicalSummary: 'Aspirin irreversibly acetylates serine 529 of cyclooxygenase-1 (COX-1), blocking platelet thromboxane A2 synthesis for the entire 7–10 day lifespan of the platelet.',
      simpleLanguage: 'At low daily doses (75–81 mg), this acts as a "blood thinner" preventing platelets from clumping into dangerous clots that cause heart attacks or strokes.',
      keyTakeaways: [
        'Take low-dose aspirin with food or water to protect your stomach lining',
        'Do not give aspirin to children or teenagers with viral fevers',
        'Check with your doctor before taking other painkillers like ibuprofen at the same time'
      ]
    }
  },
  {
    id: 'salbutamol',
    genericName: 'Salbutamol (Albuterol)',
    brandNames: ['Ventolin', 'ProAir', 'Asthalin', 'Proventil'],
    drugClass: 'Short-Acting Beta-2 Adrenergic Agonist (SABA)',
    category: 'respiratory',
    categoryLabel: 'Respiratory',
    dosageForm: 'Metered Dose Inhaler (MDI) / Nebulizer / Syrup',
    strength: '100 mcg per actuation (puff)',
    uses: [
      'Quick relief (rescue) of acute bronchospasm in asthma and COPD',
      'Prevention of exercise-induced bronchospasm (EIB)',
      'Emergency management of severe acute asthma exacerbations'
    ],
    generalDosage: 'Acute relief: 1 to 2 puffs inhaled every 4 to 6 hours as needed. Exercise prevention: 2 puffs 15 minutes prior to exercise.',
    route: 'Inhalation',
    commonSideEffects: [
      'Fine tremor (especially hands)',
      'Tachycardia (fast heart rate) and palpitations',
      'Nervousness or mild headache'
    ],
    seriousAdverseEffects: [
      'Paradoxical bronchospasm (sudden tightening of airway after inhalation)',
      'Hypokalemia (low potassium with high or nebulized doses)',
      'Cardiac arrhythmias in susceptible individuals'
    ],
    contraindications: [
      'Known hypersensitivity to salbutamol or inhaler propellants'
    ],
    precautions: [
      'This is a rescue inhaler, not a daily preventive controller; frequent use (> 2 days/week) indicates need for stepped-up anti-inflammatory therapy',
      'Rinse mouth or shake canister thoroughly before each actuation',
      'Keep inhaler easily accessible at all times'
    ],
    drugInteractions: [
      'Non-selective Beta-blockers (e.g., Propranolol - antagonizes bronchodilator effect and may precipitate severe bronchospasm)',
      'Loop/Thiazide Diuretics (may worsen hypokalemia risk)',
      'MAO inhibitors and TCAs (increased cardiovascular stimulation)'
    ],
    storage: 'Store between 15°C and 25°C. Keep away from direct sunlight, frost, and punctured canisters.',
    simpleExplanation: {
      technicalSummary: 'Salbutamol stimulates beta-2 adrenergic receptors in bronchial smooth muscle, activating adenylate cyclase and increasing intracellular cAMP to produce rapid bronchodilation.',
      simpleLanguage: 'This is a quick-acting "rescue inhaler" that opens up tight airways in minutes when you experience shortness of breath, wheezing, or an asthma flare-up.',
      keyTakeaways: [
        'Carry your rescue inhaler with you wherever you go for unexpected breathing difficulty',
        'Shake well before each puff and breathe in slowly and deeply',
        'If you need your rescue inhaler more than twice a week, see your doctor to review your asthma control'
      ]
    }
  },
  {
    id: 'doxycycline',
    genericName: 'Doxycycline Hyclate / Monohydrate',
    brandNames: ['Vibramycin', 'Doryx', 'Doxicip', 'Monodox'],
    drugClass: 'Tetracycline Class Antibiotic',
    category: 'antibiotics',
    categoryLabel: 'Antibiotics',
    dosageForm: 'Oral Capsule / Film-coated Tablet',
    strength: '50 mg / 100 mg',
    uses: [
      'Atypical respiratory tract infections (Mycoplasma, Chlamydia pneumoniae)',
      'Moderate to severe acne vulgaris and rosacea',
      'Lyme disease (Borrelia burgdorferi) early treatment and prophylaxis',
      'Malaria prophylaxis in chloroquine-resistant areas'
    ],
    generalDosage: 'Adults: 100 mg every 12 hours on day 1, then 100 mg once or twice daily depending on infection severity.',
    route: 'Oral',
    commonSideEffects: [
      'Photosensitivity (exaggerated sunburn on sun-exposed skin)',
      'Nausea, vomiting, and epigastric burning',
      'Tooth discoloration in children under 8'
    ],
    seriousAdverseEffects: [
      'Esophageal ulceration and pill-induced esophagitis',
      'Benign intracranial hypertension (pseudotumor cerebri with headache/vision changes)',
      'Severe Clostridioides difficile colitis'
    ],
    contraindications: [
      'Pregnancy and nursing mothers (risk of fetal bone growth suppression and permanent tooth discoloration)',
      'Children under 8 years of age (except for anthrax or life-threatening spotted fever)'
    ],
    precautions: [
      'Always swallow with a full 250 mL glass of water and remain upright for at least 30 minutes to prevent pill sticking in esophagus',
      'Wear sunscreen and protective clothing outdoors to prevent severe sun reactions',
      'Avoid taking concurrently with calcium supplements, dairy milk, iron, or antacids'
    ],
    drugInteractions: [
      'Calcium, Iron, Magnesium, Aluminum supplements (chelate doxycycline, reducing absorption by up to 80%)',
      'Warfarin (enhanced anticoagulant effect)',
      'Isotretinoin (increased risk of intracranial hypertension - avoid combination)'
    ],
    storage: 'Store at 20°C to 25°C. Protect from light and excessive moisture.',
    simpleExplanation: {
      technicalSummary: 'Doxycycline binds to the 30S ribosomal subunit of bacteria, preventing aminoacyl-tRNA binding and halting bacterial protein synthesis.',
      simpleLanguage: 'A broad-spectrum antibiotic used for chest infections, severe skin acne, tick-borne Lyme disease, and travel malaria protection.',
      keyTakeaways: [
        'Drink a full glass of water and do NOT lie down for 30 minutes after taking to protect your throat',
        'Wear sunscreen outside because your skin will burn much faster in sunlight',
        'Wait at least 2 hours before or after drinking dairy milk or taking calcium/iron pills'
      ]
    }
  },
  {
    id: 'ciprofloxacin',
    genericName: 'Ciprofloxacin Hydrochloride',
    brandNames: ['Cipro', 'Cifran', 'Ciplox', 'Ciprobay'],
    drugClass: 'Second-Generation Fluoroquinolone Antibiotic',
    category: 'antibiotics',
    categoryLabel: 'Antibiotics',
    dosageForm: 'Film-coated Tablet / Ophthalmic / IV',
    strength: '250 mg / 500 mg / 750 mg',
    uses: [
      'Complicated urinary tract infections (UTIs) and pyelonephritis',
      'Infectious diarrhea (bacterial gastroenteritis, traveler\'s diarrhea)',
      'Bone and joint infections (osteomyelitis)',
      'Inhalation anthrax post-exposure prophylaxis'
    ],
    generalDosage: 'Adults: 250 mg to 750 mg every 12 hours for 3 to 14 days depending on infection nature.',
    route: 'Oral / IV / Topical (Eye/Ear)',
    commonSideEffects: [
      'Nausea, abdominal pain, diarrhea',
      'Dizziness, restlessness, mild insomnia',
      'Headache'
    ],
    seriousAdverseEffects: [
      'Tendinitis and tendon rupture (notably Achilles tendon - FDA Black Box Warning)',
      'Peripheral neuropathy (nerve tingling/numbness - potentially permanent)',
      'Central nervous system toxicities (seizures, hallucinations, anxiety)',
      'Aortic aneurysm dissection and QT interval prolongation'
    ],
    contraindications: [
      'Co-administration with tizanidine (causes severe hypotensive sedation)',
      'Known history of tendon disorders related to fluoroquinolone administration'
    ],
    precautions: [
      'Stop medication immediately and avoid exercise if tendon pain or swelling occurs',
      'Stay thoroughly hydrated to prevent crystalluria (crystal formation in urine)',
      'Reserve for complex infections where alternative antibiotics are unsuitable'
    ],
    drugInteractions: [
      'Tizanidine (profoundly increased tizanidine exposure leading to hypotension and coma)',
      'Theophylline (inhibits theophylline metabolism, risking dangerous theophylline toxicity)',
      'Antacids / Iron / Zinc (severely decrease ciprofloxacin absorption - space by 2–4 hours)'
    ],
    storage: 'Store between 15°C and 30°C in a tightly closed container.',
    simpleExplanation: {
      technicalSummary: 'Ciprofloxacin inhibits bacterial DNA gyrase (topoisomerase II) and topoisomerase IV, preventing bacterial DNA replication, transcription, and repair.',
      simpleLanguage: 'A strong, potent antibiotic reserved for serious urinary, stomach, or bone bacterial infections.',
      keyTakeaways: [
        'Drink plenty of water throughout the day while taking this medicine',
        'Stop taking and call your doctor if you experience sudden ankle or tendon pain',
        'Space out vitamins, iron, and antacids by at least 2 hours'
      ]
    }
  },
  {
    id: 'diclofenac',
    genericName: 'Diclofenac Sodium / Potassium',
    brandNames: ['Voltaren', 'Cataflam', 'Voveran', 'Cambia'],
    drugClass: 'NSAID (Phenylacetic acid derivative)',
    category: 'pain-relief',
    categoryLabel: 'Pain Relief',
    dosageForm: 'Enteric-coated Tablet / Topical Gel / Patch',
    strength: '25 mg / 50 mg / 75 mg / 1% Topical Gel',
    uses: [
      'Osteoarthritis and Rheumatoid Arthritis pain and inflammation',
      'Acute musculoskeletal injuries, sprains, and back pain',
      'Post-operative surgical and dental inflammatory pain',
      'Acute gouty arthritis'
    ],
    generalDosage: 'Oral: 50 mg two to three times daily after meals, or 75 mg twice daily. Topical: Apply 2 g to 4 g gel 3–4 times daily to affected joints.',
    route: 'Oral / Topical / Rectal / Intramuscular',
    commonSideEffects: [
      'Epigastric discomfort, nausea, indigestion',
      'Headache and mild fluid retention',
      'Local skin irritation with topical formulations'
    ],
    seriousAdverseEffects: [
      'Gastrointestinal bleeding and perforations',
      'Elevated cardiovascular thrombotic event risk (highest among traditional NSAIDs)',
      'Hepatotoxicity / transaminase elevation',
      'Acute renal insufficiency'
    ],
    contraindications: [
      'Established ischemic heart disease, peripheral arterial disease, or cerebrovascular disease',
      'Active peptic ulceration or GI bleeding',
      'Third trimester of pregnancy'
    ],
    precautions: [
      'Use lowest effective dose for shortest duration possible',
      'Topical formulation provides targeted joint relief with substantially lower systemic GI and cardiac risk',
      'Avoid in patients with recent heart bypass surgery (CABG)'
    ],
    drugInteractions: [
      'Anticoagulants / Antiplatelets (high bleeding risk)',
      'Lithium and Methotrexate (decreased renal excretion leading to toxicity)',
      'ACE inhibitors / ARBs (diminished antihypertensive action and elevated nephrotoxicity)'
    ],
    storage: 'Store below 30°C in a dry place. Protect from heat and moisture.',
    simpleExplanation: {
      technicalSummary: 'Diclofenac potently inhibits both COX-1 and COX-2 enzymes, suppressing inflammatory prostaglandins, leukotrienes, and arachidonic acid release.',
      simpleLanguage: 'A strong anti-inflammatory pain medicine available as tablets or soothing topical rub-on gels for aching joints, back pain, and arthritis.',
      keyTakeaways: [
        'When using tablets, always take with food to protect your stomach',
        'Topical gels (like Voltaren Gel) are gentle on the stomach and great for knee and hand joint pain',
        'Avoid taking with other anti-inflammatory pills at the same time'
      ]
    }
  },
  {
    id: 'losartan',
    genericName: 'Losartan Potassium',
    brandNames: ['Cozaar', 'Losar', 'Repace', 'Zaart'],
    drugClass: 'Angiotensin II Receptor Blocker (ARB)',
    category: 'cardiovascular',
    categoryLabel: 'Cardiovascular',
    dosageForm: 'Film-coated Tablet',
    strength: '25 mg / 50 mg / 100 mg',
    uses: [
      'Hypertension management (lowering blood pressure)',
      'Diabetic nephropathy in Type 2 Diabetes patients with proteinuria and hypertension',
      'Stroke risk reduction in patients with hypertension and left ventricular hypertrophy'
    ],
    generalDosage: 'Adults: Usually 50 mg once daily, increased to 100 mg once daily based on blood pressure response.',
    route: 'Oral',
    commonSideEffects: [
      'Dizziness or lightheadedness upon standing',
      'Nasal congestion / upper respiratory symptoms',
      'Fatigue'
    ],
    seriousAdverseEffects: [
      'Hyperkalemia (elevated blood potassium)',
      'Angioedema (swelling of face, lips, tongue, or airway - rare)',
      'Acute renal deterioration in renal artery stenosis',
      'Fetal toxicity and death during pregnancy (Black Box Warning)'
    ],
    contraindications: [
      'Pregnancy (second and third trimesters - severe fetal harm)',
      'Co-administration of aliskiren in patients with diabetes'
    ],
    precautions: [
      'Check kidney function and serum potassium periodically',
      'Avoid potassium-containing salt substitutes without medical advice',
      'Rise slowly from sitting or lying down to prevent dizziness'
    ],
    drugInteractions: [
      'Potassium-sparing diuretics & potassium supplements (risk of severe hyperkalemia)',
      'NSAIDs (can blunt antihypertensive response and impair kidney function)',
      'Lithium (may increase lithium levels and toxicity)'
    ],
    storage: 'Store between 15°C and 30°C. Protect from light and moisture.',
    simpleExplanation: {
      technicalSummary: 'Losartan competitively blocks the binding of angiotensin II to AT1 receptors, preventing vasoconstriction and aldosterone secretion.',
      simpleLanguage: 'This blood pressure medicine blocks the hormone that makes blood vessels tighten up, helping them stay relaxed and open so your blood pressure drops.',
      keyTakeaways: [
        'Take once daily at the same time, with or without food',
        'Does not cause the chronic dry cough often associated with older ACE inhibitors',
        'Avoid taking potassium supplements or salt substitutes without consulting your doctor'
      ]
    }
  },
  {
    id: 'montelukast',
    genericName: 'Montelukast Sodium',
    brandNames: ['Singulair', 'Montair', 'Montek', 'Telekast'],
    drugClass: 'Leukotriene Receptor Antagonist (LTRA)',
    category: 'respiratory',
    categoryLabel: 'Respiratory',
    dosageForm: 'Film-coated Tablet / Chewable Tablet / Granules',
    strength: '4 mg / 5 mg / 10 mg',
    uses: [
      'Prophylaxis and chronic treatment of asthma in adults and pediatric patients',
      'Prevention of exercise-induced bronchoconstriction (EIB)',
      'Relief of seasonal and perennial allergic rhinitis symptoms'
    ],
    generalDosage: 'Adults & adolescents 15+: 10 mg once daily in the evening. For EIB: 10 mg taken at least 2 hours before exercise.',
    route: 'Oral',
    commonSideEffects: [
      'Headache',
      'Abdominal discomfort or dyspepsia',
      'Mild upper respiratory infection symptoms'
    ],
    seriousAdverseEffects: [
      'Neuropsychiatric events (abnormal dreams, insomnia, anxiety, depression, suicidal ideation - FDA Black Box Warning)',
      'Systemic eosinophilia / Churg-Strauss vasculitis presentation',
      'Severe allergic reactions'
    ],
    contraindications: [
      'Hypersensitivity to montelukast or any component'
    ],
    precautions: [
      'Not indicated for the reversal of acute asthma bronchospasms (keep rescue inhaler available)',
      'Patients and caregivers should be alert for mood or behavioral changes and report immediately'
    ],
    drugInteractions: [
      'Phenobarbital and Rifampin (induce hepatic metabolism, lowering montelukast AUC)',
      'Gemfibrozil (may moderately increase montelukast levels)'
    ],
    storage: 'Store at 20°C to 25°C in original blister packaging to protect from moisture and light.',
    simpleExplanation: {
      technicalSummary: 'Montelukast selectively binds with high affinity to the CysLT1 receptor, inhibiting physiological actions of cysteinyl leukotrienes (LTC4, LTD4, LTE4).',
      simpleLanguage: 'A daily preventive allergy and asthma pill that blocks leukotrienes—chemicals that trigger airway inflammation, swelling, and mucus buildup.',
      keyTakeaways: [
        'Take once daily in the evening for asthma or allergies',
        'This is a daily maintainer; do not use it to stop a sudden, active asthma attack',
        'Tell your doctor if you notice unusual mood changes or sleep disturbances'
      ]
    }
  },
  {
    id: 'gabapentin',
    genericName: 'Gabapentin',
    brandNames: ['Neurontin', 'Gralise', 'Gabapin', 'Horizant'],
    drugClass: 'GABA Analogue / Alpha-2-Delta Ligand (Anticonvulsant)',
    category: 'cns',
    categoryLabel: 'Central Nervous System (CNS)',
    dosageForm: 'Capsule / Tablet / Oral Solution',
    strength: '100 mg / 300 mg / 600 mg / 800 mg',
    uses: [
      'Postherpetic neuralgia (nerve pain following shingles)',
      'Adjunctive therapy in partial onset seizures',
      'Diabetic peripheral neuropathy and neuropathic pain syndromes (widely used off-label)',
      'Restless legs syndrome'
    ],
    generalDosage: 'Adults: Titrated starting from 300 mg once daily on Day 1, up to 900–1800 mg/day divided into three equal daily doses.',
    route: 'Oral',
    commonSideEffects: [
      'Somnolence (drowsiness) and fatigue',
      'Dizziness and ataxia (clumsiness/unsteadiness)',
      'Peripheral edema (mild swelling of extremities)'
    ],
    seriousAdverseEffects: [
      'Respiratory depression (especially when combined with opioids or in COPD)',
      'Suicidal behavior or ideation',
      'Severe hypersensitivity / DRESS syndrome',
      'Withdrawal seizures upon abrupt discontinuation'
    ],
    contraindications: [
      'Known hypersensitivity to gabapentin'
    ],
    precautions: [
      'Do not stop taking abruptly; taper off over at least 1 week under medical supervision',
      'Space out antacids (aluminum/magnesium) by at least 2 hours',
      'Extreme caution when taken with opioids due to severe respiratory arrest risk'
    ],
    drugInteractions: [
      'Opioids (e.g., Morphine, Oxycodone - potentiation of central sedation and respiratory depression)',
      'Alcohol (additive CNS depression)',
      'Antacids (reduce gabapentin bioavailability by ~20%)'
    ],
    storage: 'Store at 25°C (77°F); excursions permitted between 15°C and 30°C. Protect from moisture.',
    simpleExplanation: {
      technicalSummary: 'Gabapentin binds with high affinity to the alpha-2-delta auxiliary subunit of voltage-gated calcium channels in the CNS, decreasing excitatory neurotransmitter release.',
      simpleLanguage: 'A specialized nerve-calming medicine that quiets overactive pain signals in damaged or irritated nerves (such as after shingles, sciatica, or diabetic nerve pain).',
      keyTakeaways: [
        'Usually started at a low dose and gradually increased to minimize initial dizziness or drowsiness',
        'Never stop taking suddenly; always taper down under your doctor\'s instructions',
        'Avoid taking with strong pain relievers like opioids without close doctor supervision'
      ]
    }
  },
  {
    id: 'sertraline',
    genericName: 'Sertraline Hydrochloride',
    brandNames: ['Zoloft', 'Daxid', 'Serlift', 'Lustral'],
    drugClass: 'Selective Serotonin Reuptake Inhibitor (SSRI)',
    category: 'cns',
    categoryLabel: 'Central Nervous System (CNS)',
    dosageForm: 'Film-coated Tablet / Oral Concentrate',
    strength: '25 mg / 50 mg / 100 mg',
    uses: [
      'Major Depressive Disorder (MDD)',
      'Obsessive-Compulsive Disorder (OCD)',
      'Panic Disorder and Social Anxiety Disorder (SAD)',
      'Post-Traumatic Stress Disorder (PTSD) and Premenstrual Dysphoric Disorder (PMDD)'
    ],
    generalDosage: 'Adults: Initial 50 mg once daily, taken in morning or evening. May be increased in 50 mg increments up to a maximum of 200 mg/day.',
    route: 'Oral',
    commonSideEffects: [
      'Nausea, diarrhea, and loose stools',
      'Insomnia or daytime sleepiness',
      'Sexual dysfunction (decreased libido, delayed orgasm)',
      'Dry mouth and tremors'
    ],
    seriousAdverseEffects: [
      'Serotonin syndrome (hyperthermia, rigidity, autonomic instability when combined with other serotonergic agents)',
      'Suicidal thoughts in children, adolescents, and young adults (Black Box Warning)',
      'Hyponatremia / SIADH (especially in elderly patients)',
      'Abnormal bleeding tendency'
    ],
    contraindications: [
      'Concomitant use of Monoamine Oxidase Inhibitors (MAOIs) or within 14 days of stopping MAOI',
      'Concomitant pimozide (increased QT prolongation risk)'
    ],
    precautions: [
      'Takes 2 to 6 weeks of continuous daily use for full therapeutic antidepressant benefits to appear',
      'Do not abruptly discontinue; taper slowly to avoid SSRI discontinuation syndrome (dizziness, electric shock sensations)',
      'Monitor for emerging anxiety, agitation, or changes in mood'
    ],
    drugInteractions: [
      'MAOIs, Linezolid, Methylene Blue (fatal Serotonin Syndrome risk)',
      'NSAIDs, Aspirin, Anticoagulants (increased upper gastrointestinal bleeding risk)',
      'St. John\'s Wort and Tramadol (elevated serotonin toxicity risk)'
    ],
    storage: 'Store at 20°C to 25°C (68°F to 77°F). Protect from excessive heat and moisture.',
    simpleExplanation: {
      technicalSummary: 'Sertraline selectively blocks the neuronal uptake of serotonin (5-HT) into the presynaptic terminal, enhancing serotonergic neurotransmission in the CNS.',
      simpleLanguage: 'A mood and anxiety balancing medication that boosts natural serotonin levels in your brain pathways to help lift depression, ease panic, and reduce anxious thoughts.',
      keyTakeaways: [
        'Take once daily with food at the same time every day',
        'It often takes 2 to 4 weeks of regular use before you notice the full positive effects',
        'Never stop taking it suddenly without discussing a gradual step-down plan with your doctor'
      ]
    }
  },
  {
    id: 'curcumin-ginger',
    genericName: 'Curcumin & Ginger Standardized Extract',
    brandNames: ['Turmeric Vitality', 'Curcuma-Gel', 'Zingiber Curcumin Plus'],
    drugClass: 'Herbal Supplement / Botanical Anti-inflammatory',
    category: 'herbal',
    categoryLabel: 'Herbal Medicines',
    dosageForm: 'Standardized Softgel / Herbal Capsule',
    strength: '500 mg (95% Curcuminoids + Gingerol extract)',
    uses: [
      'Complementary support for joint stiffness and mild osteoarthritis discomfort',
      'Digestive support for mild dyspepsia, bloating, and nausea',
      'Antioxidant cellular health support'
    ],
    generalDosage: 'Adults: 500 mg to 1000 mg daily with meals containing healthy fats (or with piperine/black pepper for enhanced bioavailability).',
    route: 'Oral',
    commonSideEffects: [
      'Mild stomach warmth or reflux',
      'Soft stools or mild nausea at higher doses'
    ],
    seriousAdverseEffects: [
      'Increased bleeding tendency when consumed in very high doses concurrently with prescription anticoagulants',
      'Gallbladder contractions (can trigger colic in patients with active gallstones)'
    ],
    contraindications: [
      'Biliary tract obstruction or acute gallstones',
      'Scheduled major surgery within 2 weeks'
    ],
    precautions: [
      'Herbal supplements are complementary and do not replace prescribed medical therapies',
      'Always inform your doctor and pharmacist about all herbal supplements you take'
    ],
    drugInteractions: [
      'Blood thinners (Warfarin, Aspirin, Clopidogrel - potential additive mild antiplatelet effects)',
      'Antidiabetic medications (may produce mild additive blood glucose lowering)'
    ],
    storage: 'Store in a cool, dry place away from direct sunlight and humidity.',
    simpleExplanation: {
      technicalSummary: 'Curcumin and gingerols downregulate nuclear factor-kappa B (NF-kB), reducing the transcription of inflammatory cytokines (TNF-alpha, IL-6) and cyclooxygenase-2.',
      simpleLanguage: 'A popular natural herbal combination made from turmeric and ginger root that provides gentle antioxidant support and calms mild joint stiffness and digestive sluggishness.',
      keyTakeaways: [
        'Best absorbed when taken with food containing healthy fats or black pepper',
        'Always tell your doctor and pharmacist before taking herbal supplements alongside prescription medications',
        'Stop taking 2 weeks before any planned surgery'
      ]
    }
  },
  {
    id: 'peppermint-oil',
    genericName: 'Peppermint Oil (Mentha piperita)',
    brandNames: ['Colpermin', 'Ibgard', 'Apercap', 'Mintec'],
    drugClass: 'Phytotherapeutic Smooth Muscle Spasmolytic',
    category: 'herbal',
    categoryLabel: 'Herbal Medicines',
    dosageForm: 'Enteric-coated Softgel Capsule',
    strength: '0.2 mL (187 mg)',
    uses: [
      'Symptomatic relief of irritable bowel syndrome (IBS) cramps, spasms, and bloating',
      'Relief of gastrointestinal gas, abdominal fullness, and discomfort'
    ],
    generalDosage: 'Adults: 1 to 2 enteric-coated capsules three times daily, 30 to 60 minutes before meals on an empty stomach with a cold drink.',
    route: 'Oral',
    commonSideEffects: [
      'Heartburn / acid reflux (if enteric coating breaks early)',
      'Perianal burning sensation (temporary during bowel movements)',
      'Minty taste or burping'
    ],
    seriousAdverseEffects: [
      'Severe allergic reaction / menthol hypersensitivity (rare)'
    ],
    contraindications: [
      'Severe liver disease or gallbladder inflammation (cholecystitis)',
      'Achlorhydria (lack of stomach acid)'
    ],
    precautions: [
      'Do not chew, break, or crush the capsules; the enteric coating ensures the oil reaches the intestine before dissolving',
      'Do not take immediately after meals or with warm drinks/antacids, which can dissolve the capsule coating in the stomach and cause heartburn'
    ],
    drugInteractions: [
      'Antacids, H2 blockers, and PPIs (raise stomach pH and may cause premature capsule release in stomach)',
      'CYP3A4 substrates (mild potential inhibition by concentrated menthol)'
    ],
    storage: 'Store below 25°C in original packaging. Protect from excessive heat.',
    simpleExplanation: {
      technicalSummary: 'Menthol in peppermint oil blocks calcium channels in gastrointestinal smooth muscle, exerting a direct local antispasmodic and carminative effect.',
      simpleLanguage: 'An enteric-coated natural mint oil capsule that relaxes tight, cramped muscles in the intestines to ease bloating and belly aches from IBS.',
      keyTakeaways: [
        'Swallow whole with a cool glass of water 30–60 minutes before meals',
        'Never chew or crush the capsule, or it will cause heartburn in your stomach',
        'Do not take antacids at the exact same time'
      ]
    }
  }
];
