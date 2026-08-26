# MediMate 💊
> **Smart Medicine & Medication Companion**
> *A Modern Pharmacy Web Application (College Project)*

MediMate is a college pharmacy web application designed to help users explore medicines in simple language, manage daily medication schedules, analyze adherence trends with interactive charts, and check potential drug-drug interactions.

---

## 🌟 Key Features

1. **🏠 Home / Dashboard**
   - Time-aware greeting (`Good Morning / Afternoon / Evening 👋`)
   - 4 Dynamic Metric Cards (*Medicines Today*, *Doses Taken*, *Doses Remaining*, *Weekly Adherence Rate*)
   - Today's Medication Schedule with one-click **"Mark as Taken"** and **"Undo"** actions
   - Confetti celebration when completing 100% of today's doses
   - 7-Day Adherence Mini-Chart powered by Recharts
   - Proactive Low Supply warning banner

2. **🔎 Medicine Library (20+ Drugs)**
   - 21 detailed drug monographs across 7 major clinical categories (Pain Relief, Antibiotics, Cardiovascular, Respiratory, CNS, Gastrointestinal, Herbal)
   - Live multi-field search (by generic name, brand name, drug class, or therapeutic indications)
   - Category filtering chips & Favorites filter
   - Comprehensive monograph modal (Therapeutic Uses, Dosage Guides, Common vs Serious Side Effects, Contraindications, Precautions, Interactions, Storage)

3. **🤖 "Explain Simply" AI Companion Feature**
   - Side-by-side comparison translating complex pharmacological terminology into plain, everyday English
   - 3 key practical takeaway points
   - Designed with an abstraction service (`explainService.ts`) ready for future Gemini / OpenAI API integration without exposing API keys

4. **💊 My Medications & Schedule Manager**
   - Active medication schedule cards with stock tracking and duration calculation
   - **+ Add Medication** modal with pre-fill support from the medicine library, dosage form, custom frequency, daily intake times, and pill counter
   - Low supply refill modal to add stock units
   - Chronological Medication Intake History with filters (*Today*, *This Week*, *This Month*, *All Time*)

5. **📊 Progress & Adherence Analytics**
   - Overall adherence percentage calculation: $\text{Adherence} = \frac{\text{Taken Doses}}{\text{Scheduled Doses}} \times 100\%$
   - 7-day adherence breakdown bar chart (Mon–Sun)
   - Intake time-of-day distribution chart (Morning, Afternoon, Evening, Night)
   - Printable Patient Clinical Summary Report for doctor or pharmacist visits

6. **⚠️ Drug Interaction Checker**
   - Dual searchable medicine selectors
   - Instant safety analysis with severity ratings: **High Risk (Red)**, **Moderate (Amber)**, **Minor (Sky)**, **None (Green)**
   - Pharmacological mechanism explanations and clinical precaution guidance
   - 1-click Preset Interaction test buttons (e.g. *Ibuprofen + Aspirin*, *Sertraline + Ibuprofen*, *Doxycycline + Omeprazole*)

7. **🛡 Clinical Safety & Disclaimer**
   - Prominent educational notices adhering to academic pharmacy guidelines

8. **💾 LocalStorage & Demo Data Resetter**
   - Fully persistent offline-first state
   - In-app **"Reset Demo State"** button in Settings to instantly restore clean presentation data

---

## 🚀 Quick Start Instructions

```bash
# 1. Navigate to the project directory
cd "C:\Users\sinchana hebbar km\.gemini\antigravity\scratch\medimate"

# 2. Run the development server
npm run dev
```

Open your browser at `http://localhost:3000` (or the port displayed in terminal).

---

## 🎯 Recommended Presentation Demo Flow

1. **Dashboard**: Show the greeting, 4 metric cards, and today's schedule (Paracetamol taken, Amoxicillin taken, Cetirizine upcoming).
2. **Mark as Taken**: Click **"Mark as Taken"** on Cetirizine. Watch the adherence update to 100%, doses remaining change to 0, and confetti trigger!
3. **Medicine Library**: Go to **Medicines**, type "Paracetamol" in the search bar, open its details.
4. **Explain Simply**: Click **"Explain Simply"** to display the side-by-side technical vs everyday translation.
5. **Add to Schedule**: Click **"Add to My Schedule"** directly from the medicine modal to prefill the schedule form.
6. **Interaction Checker**: Go to **Interactions**, select *Ibuprofen* and *Aspirin* to demonstrate the High Risk warning and mechanism.
7. **Progress Page**: View the 7-day adherence chart and click **"Generate Doctor / Pharmacist Report"** to show the printable clinical summary.
