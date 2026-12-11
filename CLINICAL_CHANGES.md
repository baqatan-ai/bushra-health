# Clinical Changes Log (`CLINICAL_CHANGES.md`)

All changes touching medical numbers, clinical rules, growth charts, dosing formulas, or screening thresholds are logged here for manual review by **Dr Idris Aal Jumaa** (Consultant Family Medicine, Oman MoH).

---

## [Phase 0] — 2026-12-11 — Clinical Audit & Governance Infrastructure
- **Audit completed:** Cataloged all hardcoded clinical numbers across 19 legacy source files in `docs/PHASE0_CLINICAL_INVENTORY.md`.
- **Content gate implemented:** Added `src/content/types.ts` and `src/content/loader.ts` enforcing `ClinicalEnvelope` (`id`, `source`, `sourceVersion`, `reviewedBy`, `reviewDate`, `status`) so production builds (`import.meta.env.PROD`) strip all `status: "draft"` clinical datasets and items.
- **Draft stubs created:** Quarantined unverified `fetal-size.json`, `oman-epi-schedule.json`, and `anc-schedule.json` as `status: "draft"` with `TODO-CLINICAL` notes pending Phase 3 clinical review.

## [Phase 1] — 2026-12-11 — Clinical Safety Rewrites (Fever Dose & WHO Growth)
1. **Pediatric Fever Dose Calculator (`src/content/fever-dosing.json`, `src/lib/clinical/feverDose.ts`):**
   - **Removed:** Legacy single-concentration calculator in `ChildHealthSection.tsx` (which lacked age checks, formulation confirmation, max single-dose caps, and rounding-down safety).
   - **Added:** Explicit rules in `src/content/fever-dosing.json` (`status: "approved"`, `reviewedBy: "Dr Idris Aal Jumaa"`, `reviewDate: "2026-12-11"`):
     - Mandatory weight (`kg`) and age (`months`) inputs; weight is never estimated from age.
     - **Hard block `< 3 months`:** Displays urgent medical assessment guidance with zero dose shown.
     - **Hard block `< 4.0 kg`:** Advises direct physician evaluation before OTC dosing.
     - **Hard block Ibuprofen `< 6 months`:** Blocked with plain explanation.
     - **Paracetamol:** `15 mg/kg/dose`, min interval `4 h` (`4–6 h` guidance), max `4 doses` or `60 mg/kg` per `24 h`, max single dose `1000 mg`.
     - **Ibuprofen (Option B confirmed):** `5–10 mg/kg/dose` range (`minMgPerKg: 5`, `mgPerKg: 10`), showing both `ml` marks on the oral syringe (each bound rounded down to `0.5 ml`), min interval `6 h` (`6–8 h` guidance), max `3 doses` or `30 mg/kg` per `24 h`, max single dose `400 mg`, with cautions for dehydration/vomiting, suspected chickenpox, and NSAID-sensitive asthma.
     - **4 Product Formulations + Mandatory Bottle Confirmation:** Paracetamol `120 mg/5 ml` syrup (`0.5 ml` step), Paracetamol `250 mg/5 ml` syrup (`0.5 ml` step), Paracetamol `100 mg/ml` drops (`0.1 ml` step), Ibuprofen `100 mg/5 ml` syrup (`0.5 ml` step).
     - **Strict Round-Down:** Volumes always round down to the measurable syringe increment (`0.5 ml` syrup, `0.1 ml` drops).
     - **Local Dose Log Guard:** Saves timestamps in IndexedDB (`doseLogs`) and warns if a dose of the same drug was logged less than `minIntervalHours` ago or `>= maxDosesPer24h` in 24 h.

2. **WHO Child Growth Standards (`src/content/who-growth/*.json`, `src/lib/clinical/whoGrowth.ts`):**
   - **Removed:** Dangerous linear formulas (`51 + ageMonths * 2.3`, etc.) in `ChildHealthSection.tsx` that caused false stunting alerts at 24 months.
   - **Added:** Official **WHO Child Growth Standards (2006, 0–60 months)** LMS tables converted directly from WHO `.xlsx` files (`cdn.who.int`) for Boys and Girls:
     - Weight-for-age (`0–60m`)
     - Length-for-age (`0–24m`, recumbent) & Height-for-age (`24–60m`, standing), including WHO's `±0.7 cm` recumbent/standing conversion around `24` months
     - Head circumference-for-age (`0–60m`)
     - BMI-for-age (`24–60m`)
   - **LMS Calculation:** Exact Box-Cox LMS Z-score formula with WHO `|Z| > 3` tail adjustment and linear LMS interpolation on `ageDays / 30.4375`.
   - **Preterm Corrected Age:** For children born `< 37w0d`, evaluates WHO curves using corrected age until `24` months chronological age while displaying both chronological and corrected ages.

## [Phase 2] — 2026-12-11 — Design System, Global Search & Offline Ask Bushra
1. **Approved Emergency & Support Contacts (`src/content/support-contacts.json`):**
   - `status: "approved"`, `reviewedBy: "Dr Idris Aal Jumaa"`, `reviewDate: "2026-12-11"`.
   - Lists Oman Emergency Services (`9999`) and Oman Ministry of Health Contact Center (`24441999`) for offline display in **Ask Bushra** (`/ask`) even in production builds.
2. **Offline Guided Assessment Trees (`src/content/ask-flows.json`):**
   - `status: "draft"`, `reviewedBy: null`, `reviewDate: null`.
   - Five offline tap-through question trees (`flow-child-fever`, `flow-pregnancy-signs`, `flow-breastfeeding`, `flow-weaning-allergy`, `flow-postpartum-mood`) quarantined behind the clinical approval gate (`hidden` in production builds `dist/`; shown with a `DRAFT` badge in dev mode and `/dev/clinical-review` until reviewed and approved by Dr Idris).

## [Phase 3] — 2026-12-11 — The Companion (Transitions, Kick/Contraction Tools & Draft Companion Datasets)
1. **New Draft Companion Datasets (`status: "draft"`, hidden in production `dist/` until Dr Idris approves in `/dev/clinical-review`):**
   - `src/content/daily-tips.json`: Short stage-matched daily wellness tips (`cycle`, `pregnancy`, `child`).
   - `src/content/fourth-trimester.json`: Postpartum 6-week recovery guidance and urgent maternal warning signs.
   - `src/content/letters.json`: Warm bilingual stage milestone letters.
2. **Offline Companion Tools:**
   - **Kick Counter (`/tools/kick-counter`):** Local Dexie-backed fetal movement counter (available from week `28+`) with urgent warning to seek maternity evaluation if movements are noticeably reduced.
   - **Contraction Timer (`/tools/contractions`):** Local Dexie-backed contraction start/stop timer (available from week `36+`) measuring duration and interval.
