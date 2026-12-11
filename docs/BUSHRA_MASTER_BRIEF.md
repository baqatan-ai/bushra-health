# Bushra (بشرى) — Master Instructions for Antigravity

**What this file is:** the single, complete brief for redesigning Bushra. It combines the product spec, the standing rules, and the execution order. If anything else in the repo or an earlier prompt disagrees with it, this file wins.

**Owner and clinical sign-off:** Dr Idris Aal Jumaa, Consultant Family Medicine (Oman MoH).

**What Bushra is:** a free, Arabic-first (AR/EN) Progressive Web App (PWA). It goes with an Omani family from cycle tracking, through pregnancy and birth, to early childhood, up to school entry at age 6.

**How it runs:**
- It is a **pure static site**: no backend, no API keys, no paid services, no secrets.
- All personal data stays on the user's phone.
- The planned address is `bushra.dhofarhealth.om`, served through Cloudflare. A dedicated domain may come later.

---

## PART A — How you must work

1. Read this whole file before planning anything.
2. Work in **Planning mode**, one phase at a time. For each phase:
   1. write `implementation_plan.md`;
   2. **stop and wait for my approval**;
   3. build it;
   4. deliver `walkthrough.md`;
   5. stop.
3. Start now with the plan for **Phase 0 + Phase 1 only** (see Part F).
4. Every walkthrough must include:
   - the files you changed;
   - the tests you ran, with their results;
   - an entry in `CLINICAL_CHANGES.md` for anything that touches medical content, numbers or logic. I review these by hand.
5. **Screenshots:** take a 4-mode set (360×780 px · Arabic + English · Light + Dark) at the end of Phases 2, 3 and 4.
   - **Exception:** at the end of Phase 1, also screenshot the fever-dose calculator and the growth screens, because these are the safety-critical screens.
6. BabyCenter, The Bump, the NHS "Best Start in Life" emails and the CDC Milestone Tracker are **inspiration for the experience only**. Never copy their text, images, illustrations, fruit sequences, names or branding. All content and artwork must be original.
7. If something is ambiguous, or a clinical number is not in an approved data file, **stop and ask me**. Do not guess.

---

## PART B — Standing rules (non-negotiable)

> In Phase 0, also save this Part B as `.agents/rules/bushra-guardrails.md`, so these rules load in every future session.

1. **Free and secret-free.**
   - No paid services, API keys, accounts, tokens or environment variables anywhere in the app.
   - No `.env` files. `.env*` must be in `.gitignore`.
   - No third-party service that needs a key or payment.
2. **Privacy.**
   - All personal and health data stays on the device, in IndexedDB. This covers profiles, dates, photos, milestones, cycle logs, growth entries and dose logs.
   - The app makes **no network calls with user data**.
   - No analytics or trackers.
   - *Why:* under Oman's Personal Data Protection Law (Royal Decree 6/2022, as amended), processing health data needs a Ministry permit. Staying fully on-device avoids that, and it is a product strength.
3. **Clinical numbers come only from data files.** Doses, WHO growth tables, vaccine ages, fetal sizes, antenatal schedule and screening cut-offs must come from `src/content/*.json`, with a cited official source.
   - Never write them from memory or from unverified web scraping.
   - If you have no source, create the item with `status: "draft"` and a `TODO-CLINICAL` note, then ask me.
4. **Only approved content ships.**
   - Production builds render only `approved` clinical items.
   - Draft items appear only in dev mode, with a visible "DRAFT – needs Dr Idris review" badge.
5. **Code quality.**
   - TypeScript strict, and no `any` in new code.
   - Only Tailwind classes that exist. A lint step must fail the build on unknown classes.
6. **Arabic first, with full EN parity.**
   - Use logical CSS properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`).
   - Meet WCAG 2.2 AA.
7. **Respectful by default.** No sound unless the user turns it on. No streaks, guilt messages, ads or dark patterns.
8. **Dependencies.** Ask before adding any dependency not on this approved list:
   - `dexie`
   - `react-router-dom`
   - `date-fns`
   - `html-to-image`
   - `vitest`
   - `@testing-library/react`
   - `eslint-plugin-tailwindcss`
   - `vite-plugin-pwa` (already present)
9. **When unsure, stop and ask Dr Idris** rather than guessing.

---

## PART C — The soul of the product: why mothers stay for years

A medical booklet gets opened once. A companion gets opened every week for six years. Each principle below ends with what to build.

**P1 — One date opens a whole life.**
- Onboarding asks one question: *"Where are you in your journey?"* The choices:
  - trying to conceive (last period date);
  - pregnant (last period date, due date, or IVF transfer date);
  - I have a child (birth date).
- Everything else is optional and can come later.

→ Build: a 3-tap onboarding. The personalised home screen appears within 20 seconds of the first open.

**P2 — It comes to her, timed to her exact day.**
BabyCenter's weekly email always matched her week. We have no server, so we recreate that feeling on the phone.

→ Build: **"رسالة الأسبوع" (This week's letter)**, an in-app inbox.
- A new letter unlocks automatically:
  - each pregnancy week;
  - each week of the baby's first 12 weeks;
  - each month from 3 to 24 months;
  - every 3 months from age 2 to 6.
- Unread letters show a badge on the bottom tab, and on the app icon where the Badging API is supported.

→ Build: a one-tap **calendar bundle (.ics)**, generated on the phone.
- It adds the coming letters, antenatal visits, vaccines and screenings to her phone calendar, with reminders.
- Each event links back to the exact page in the app.

**P3 — Make the invisible tangible.**
→ Build: a weekly size comparison using familiar Omani items. Examples: a lentil, a chickpea, a grape, a date, an Omani lime, a fig, a pomegranate, a mango, a Dhofari banana, a papaya, a coconut, a watermelon.
- Always show the real **length (cm) and weight (g)** beside the item.
- Keep a **consistent shape family**: round items, then long items. Avoid random jumps between shapes.
- Before about week 20 the length is crown-to-rump; after that it is crown-to-heel. Label this switch clearly.
- All numbers come from `content/fetal-size.json`.

**P4 — There is always a "next".**
→ Build: every hero card ends with a gentle teaser, such as *"Next week: your baby starts practising breathing movements."*

**P5 — Her story, kept forever.**
→ Build: **"كتاب [اسم الطفل]" (The Book of [child's name])**, a private, lifelong keepsake timeline. It includes:
- weekly bump photos, which play back as a flip-through "growing bump";
- a monthly baby photo in an age frame ("٤ أشهر");
- ticked milestones, saved automatically as dated moments ("أول ابتسامة — ٧ أسابيع");
- first words, height marks on a virtual doorframe, and "letters to my child";
- a printable **Year Book** on each birthday (via a print stylesheet, so she can "Save as PDF");
- a **"School-ready" graduation page** at age 6.

The pregnancy diary carries over into the child's book, so the book starts before birth.

**P6 — Reassure; don't alarm.**
→ Build: milestones from the **CDC/AAP 2022 revised checklists**, which list what most children (≥75%) do by each age.
- A missed item never shows a red alert.
- Instead it says: *"Every child grows at their own pace. Mention this at your next visit."*
- Stronger wording appears only where the approved content file says so.

**P7 — The mother is a patient too.**
→ Build: a **"الأربعون يوماً / Fourth trimester"** track for the mother, covering postpartum weeks 0–12 (§E6).

**P8 — Shared with the family.**
→ Build: **share cards**, a branded PNG plus short text for WhatsApp.
- Names and photos are included only if she switches them on.
- A **Family link** opens the generic page for that week or month. It carries no personal data.

**P9 — Tender when life goes wrong.**
→ Build: a quiet **"Something happened / حدث أمر ما"** option in every pregnancy and child profile, for pregnancy loss, stillbirth or loss of a child.
- It immediately stops all celebratory content, letters, calendar suggestions and badges.
- It offers gentle support content.
- She chooses to keep, archive or delete the book.

Also build a **Pause journey** option and a **preterm/NICU** mode (corrected age, §D).

**P10 — Respect.** Every reminder must be useful. Nothing should nag or guilt her.

---

## PART D — Data, storage and app foundations

**Storage engine: IndexedDB via Dexie.**
- Tables: `profiles`, `settings`, `milestoneChecks`, `moments`, `photos`, `growthMeasurements`, `cycleLogs`, `doseLogs`, `letters` (read/unread).
- Photos are compressed WebP blobs: at most 300 KB, longest edge at most 1600 px.
- Version the schema and write migrations.
- On first run, migrate any existing localStorage keys, then remove them.

**Settings (persistent):**
- language (AR/EN);
- theme (Light/Dark/System);
- font scale (100–150%);
- high contrast;
- reduced motion;
- "Show intro splash on every visit" (default OFF);
- splash sound (default OFF).

**Durability (critical on iPhone).**
- In a normal Safari tab, Safari can delete a website's saved data after 7 days of Safari use without a visit to the site. Web apps installed on the home screen are exempt.
- *Phase 1: call `navigator.storage.persist()` only. The rest of this section is built in Phase 4.*
- After the first profile is created, show a **"Keep Bushra safe on your phone"** card, with steps for iOS (Share → Add to Home Screen) and for Android installs.
- Call `navigator.storage.persist()`. Settings shows whether her data is protected or not yet protected.
- **Family backup:**
  - export everything (data + photos) to a single `.bushra` file, optionally encrypted with a passphrase (WebCrypto AES-GCM);
  - provide a restore/import flow;
  - remind her gently once a month, and when she changes phones;
  - sharing the file to herself on WhatsApp or saving it to Files must work.

**Profiles** (several can exist side by side; Home shows one swipeable hero card per active profile):
- **Cycle:** period logs, cycle-length history, a trying-to-conceive flag.
- **Pregnancy:** dating method (LMP / EDD / IVF transfer date plus embryo day), number of babies, optional nickname.
- **Child:** name or nickname, sex, birth date, **gestational age at birth (weeks + days)**, optional birth weight, twin link.

**Transitions (built in Phase 3; Phase 1 only stores the fields they need):**
- **Cycle → Pregnancy:** one tap ("I'm pregnant!"), carrying over the last period date.
- **Pregnancy → Child:** from 37 weeks, show a "Has your baby arrived?" card. Her birth details then:
  - create the child profile;
  - move the pregnancy diary into the child's book;
  - start the mother's Fourth-trimester track.
- **Corrected age:** if the baby was born before 37 weeks, milestones and growth use corrected age until 24 months chronological age, and both ages are shown. Vaccines follow chronological age.
- **Loss/Pause path:** see P9.

**Routing:** real path routes with `react-router-dom`, including:
- `/today`, `/journey`, `/pregnancy/week/26`;
- `/child/:id/month/9`, `/child/:id/vaccines`;
- `/tools/fever-dose`, `/tools/growth`, `/tools/cycle`;
- `/ask`, `/book/:id`, `/settings`.

Requirements:
- The phone's Back button goes back inside the app.
- Every page is linkable and QR-shareable.
- SPA fallback is handled by hosting config (see Part H).

**Splash behaviour:**
- The **first-ever visit** shows a short splash (≤ 1.2 s) **silently**. This is intentional: an unexpected sound at night can wake a sleeping baby. Sound plays only if she taps 🔊.
- Later visits skip the splash and open straight to Today, in under 100 ms.
- The Settings toggle "Show intro splash on every visit" (default OFF) lets her opt back in. Splash sound is a separate toggle (default OFF).

**Dev-only "time machine":** an override for today's date, so any week, month or transition can be tested instantly.

---

## PART E — Experience specification

### E1. Today (Home)
- **Pregnancy hero card:**
  - "الأسبوع ٢٦، اليوم ٣" (week and day);
  - countdown to the due date;
  - a trimester progress ring;
  - the size comparison with cm/g;
  - a "next week" teaser.
- **Child hero card:**
  - age, e.g. "٤ أشهر و٦ أيام" (plus corrected age if preterm);
  - the next vaccine with a countdown;
  - this month's milestone focus;
  - a teaser.
- **"Since your last visit"** strip: new letters, upcoming visits, vaccines due within 14 days.
- **One small thing today:** one short daily tip from the stage's content pool.
- **Quick tools:** fever dose, growth, kick counter (from 28 weeks), contraction timer (from 36 weeks), cycle.
- **Remove:** the auto-rotating banner and the two stacked hero boxes.

### E2. Pregnancy weeks 4–42
Each week page has:
- an original illustration;
- the size comparison;
- **Baby this week**, **Your body this week**, and **This week's checklist**;
- the Omani antenatal visit or test due that week (from `anc-schedule.json`);
- **"My questions for the clinic"**, a list she builds and shows at her visit;
- a bump photo slot.

### E3. Baby and child (0–6 years)
- **Cadence:** weekly for weeks 0–12, monthly for months 3–24, every 3 months for ages 2–6.
- **Each page covers:**
  - what your child may be doing now;
  - play ideas to support development;
  - feeding stage, sleep and safety;
  - vaccines due (from `oman-epi-schedule.json`);
  - a "Mother's corner".

### E4. Milestones
- Checklists at the CDC 2022 ages: 2, 4, 6, 9, 12, 15 and 18 months, then 2, 2½, 3, 4 and 5 years.
- Four domains: social/emotional, language/communication, cognitive, movement/physical.
- Ages 5–6: separately sourced school-readiness items, which need my approval.
- Ticked items are saved with a date and become book moments.
- M-CHAT-R/F prompts at 18 and 24 months, linking to the existing screening section.

### E5. Growth
- Plot her entries on **WHO Child Growth Standards** charts, ages 0–60 months, separately for boys and girls:
  - weight-for-age;
  - length/height-for-age;
  - head circumference-for-age;
  - BMI-for-age from 24 months.
- Use the official WHO LMS tables, converted from WHO's files (not retyped), and compute z-scores and percentiles with the LMS formula.
- Handle the 24-month switch from lying length to standing height as WHO specifies.
- Explain results in plain language. Any "discuss with your doctor" thresholds come from the content file and need my approval.

### E6. Fourth trimester (mother, postpartum weeks 0–12)
- recovery during the 40 days;
- emergency warning signs, with approved "go to hospital now" wording;
- breastfeeding help, rest and nutrition;
- fasting guidance while breastfeeding (approved content only);
- a contraception reminder for her postnatal visit;
- the EPDS mood check at about 6 weeks, scored locally, with approved action text and Oman support numbers.

### E7. Cycle and fertility
- persistent cycle history and the current phase;
- countdown to the next period;
- the estimated fertile window, clearly labelled "an estimate, not contraception";
- a cycle-length trend chart;
- a preconception checklist (folic acid, premarital screening link);
- the one-tap switch to Pregnancy.

### E8. The Book (keepsakes)
- A timeline from the first pregnancy week to school entry.
- Past moments show her photos and notes; future stages appear as soft, greyed "coming" chapters.
- The Year Book prints through a dedicated print stylesheet (A4/A5).

### E9. Return hooks (no server)
- weekly letters with the app badge;
- the .ics calendar bundle;
- share cards and the Family link;
- the "Since your last visit" strip;
- birthday and graduation moments.

Web push and email are **out of scope**.

### E10. Global search
- Covers every section, tool, week and month page, vaccines, symptoms and FAQs, in AR and EN.
- Normalise Arabic: alef forms, ta marbuta/ha, ya/alef maqsura, diacritics.
- Open search from the header on every page.
- Tests: "باراسيتامول", "توحد", "ثلاسيميا", "fever" and "حمى" must all return results.

### E11. "Ask Bushra" (offline assistant: no AI model, no network)
1. **Smart search** over all approved content, with suggested matches as she types.
2. **Guided question flows** in `src/content/ask-flows.json`. These are short tap-through trees, e.g. Fever → age → duration → other signs.
   - Every end-point is one of: approved advice text, a link to a tool (e.g. the fever-dose calculator), or an emergency card ("Call 9999 / go to the nearest emergency department", approved wording).
3. **Suggested questions** for her current stage, e.g. "Common questions at week 26".

All flows start as `status: "draft"` until I approve them.

---

## PART F — Clinical safety (Phase 1), with acceptance tests

### F1. Fever dose calculator
- **Inputs:** weight in kg is required and is never estimated from age. Age is required.
- **Under 3 months with fever:** show no dose. Show an urgent "needs medical assessment today" card (approved wording).
- **Ibuprofen under 6 months:** blocked, with a plain explanation.
- **Mandatory product selector**, with bottle images:
  - Paracetamol 120 mg/5 ml syrup;
  - Paracetamol 250 mg/5 ml syrup;
  - Paracetamol 100 mg/ml drops;
  - Ibuprofen 100 mg/5 ml syrup.
- **Bottle confirmation step:** *"Check your bottle: does it say 120 mg / 5 ml?"*
- **Output:**
  - the dose in mg and ml, **rounded down** to a measurable volume (syrup 0.5 ml, drops 0.1 ml);
  - a syringe visual;
  - the minimum interval;
  - the maximum doses per 24 h and the maximum single dose.
- **"Log this dose"** saves the time on the phone and warns if the next dose would be too early.
- **Proposed defaults — `status: "draft"` until Dr Idris confirms them** (stored in `content/fever-dosing.json`):
  - **Paracetamol:** 15 mg/kg per dose, every 4–6 h, at most 4 doses or 60 mg/kg in 24 h, single dose at most 1 g.
  - **Ibuprofen:** 5–10 mg/kg per dose, every 6–8 h, at most 30 mg/kg in 24 h, single dose at most 400 mg.
- **Required unit tests:**
  - a 2-month-old → blocked;
  - a 5-month-old asking for ibuprofen → blocked;
  - 10 kg with 120 mg/5 ml → 6.25 ml, rounded down to 6 ml;
  - the same child with 100 mg/ml drops → 1.5 ml;
  - 70 kg → capped at the maximum single dose;
  - a dose logged 2 h ago → warning.

### F2. Growth
- Delete the linear formula `51 + ageMonths * 2.3`.
- **Tests:**
  - a boy at 24 months with length 87.8 cm → about the 50th percentile;
  - girls' tables;
  - a preterm child with corrected age;
  - boundary ages 0, 24 and 60 months.

### F3. Dates
- One shared date utility (date-fns) for:
  - gestational age;
  - due date (Naegele's rule, with the IVF adjustment);
  - chronological and corrected age;
  - cycle maths.
- Timezone `Asia/Muscat`. Avoid `new Date('YYYY-MM-DD')` parsing pitfalls.
- Tests around month ends and leap years.
- Hijri dates: use the built-in `Intl.DateTimeFormat('ar-OM-u-ca-islamic-umalqura')`. No library needed.

---

## PART G — Design system: "Omani warmth, clinical calm"

- **Palette:**
  - Deep Omani Teal `#095c5c` (primary);
  - Terracotta Gold `#cc843c` (accent);
  - Warm Ivory `#faf9f5` (background);
  - Ink `#1f2a2a` (text);
  - muted status colours for success, caution and urgent. Urgent is used only for real emergencies.
  - Remove the olive brand colour and the seven loud tab colours.
- **Dark mode:** `#0f1717` background, `#162222` surfaces, with contrast checked to AA.
- **Typography:**
  - Cairo, **self-hosted** (woff2, subset to Arabic + Latin, `font-display: swap`), loaded once. Remove both Google Fonts links.
  - Tabular numerals for numbers.
  - Minimum body size 16 px on mobile.
  - Font scaling from 100% to 150% without layouts breaking.
- **Illustration:**
  - original, soft and flat, with subtle Omani motifs (palm, frankincense tree, Dhofar sea and mountains);
  - inclusive Omani mothers and families;
  - gentle, stylised fetal illustrations, never graphic.
- **Mobile navigation:**
  - a 4-tab bottom bar: **اليوم Today · رحلتي My Journey · بطاقة الطفل Child Card · اسألي بشرى Ask Bushra**;
  - the header holds search, the profile switcher, and a settings sheet (theme, AR/EN, font size, high contrast, reduced motion, splash options, backup);
  - remove the floating accessibility and chat bubbles.
- **Motion:**
  - calm and purposeful;
  - short celebration moments (birth, first birthday, school-ready) that respect reduced motion;
  - no audio unless she turns it on.
- **Fixes:**
  - RTL toggle direction and timestamp alignment;
  - correct mirroring of direction icons;
  - the copy error "KSA" → "Sultanate of Oman";
  - a full AR/EN parity check, so every translation key exists in both languages;
  - all invented Tailwind classes (`text-slate-850`, `text-3.5xl`, etc.).

---

## PART H — Free, secret-free static build and hosting

1. **Remove the AI backend completely:**
   - the Gemini integration and `@google/genai`;
   - `/api/chat`;
   - all API-key code;
   - every `.env` / `.env.*` file;
   - `server.ts`, if nothing else needs it.

   Add `.env*` to `.gitignore`. Search the repo **and its git history** for leftover secrets (`AIza`, `GEMINI`, `API_KEY`, `SECRET`, `TOKEN`) and **report what you find**. Do not rewrite git history without my approval.
2. **Pure static output:**
   - `npm run build` produces `dist/`, with no runtime server and no environment variables.
   - It must work from any static host.
3. **Hosting configs to include:**
   - `public/_redirects` for **Cloudflare Pages** (SPA fallback: `/* /index.html 200`);
   - `public/_headers` with:
     - `Cache-Control: no-cache` for `/index.html`, `/sw.js` and `/manifest.webmanifest`;
     - long immutable caching for `/assets/*`;
     - security headers (CSP allowing only self, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
   - `deploy/Caddyfile` and `deploy/nginx.conf` examples for **self-hosting** behind **Cloudflare Tunnel**, with the same SPA fallback and cache headers;
   - `DEPLOY.md`: step-by-step instructions for both options, in plain language for a non-developer, plus the Cloudflare dashboard settings:
     - a cache bypass rule for `index.html`, `sw.js` and the manifest;
     - Always Use HTTPS on;
     - Rocket Loader off.
4. **PWA/Workbox:**
   - precache only the app shell, the self-hosted fonts and the core approved JSON content;
   - cache images and week pages at runtime;
   - prompt "New version available — refresh" on update, so users never get stuck on an old version;
   - first-load transfer under 1 MB on mobile.
5. **Performance:**
   - delete `public/assets/aistudio/` and the duplicated images;
   - convert illustrations to WebP/AVIF with `srcset` (target: total image weight down by at least 80%);
   - lazy-load each section with `React.lazy()` and route-level code splitting;
   - Lighthouse mobile targets: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, PWA installable.
6. **Legal pages** (draft text for my review):
   - Privacy: everything stays on your phone, and the app collects nothing;
   - Terms of use;
   - Medical disclaimer.

---

## PART I — Content files and review workflow

Each file in `src/content/` follows this shape:

```json
{
  "id": "fetal-size",
  "source": "<official reference + URL>",
  "sourceVersion": "<edition/year>",
  "reviewedBy": null,
  "reviewDate": null,
  "status": "draft",
  "items": [
    { "week": 26, "lengthCm": null, "weightG": null,
      "compare": { "ar": "بابايا", "en": "papaya" },
      "shapeFamily": "long", "status": "draft", "notes": "TODO-CLINICAL" }
  ]
}
```

**Files needed:**
- `fetal-size.json`
- `pregnancy-weeks.json`
- `anc-schedule.json`
- `oman-epi-schedule.json` (I will supply or confirm the current MoH schedule)
- `milestones-cdc-2022.json`
- `school-readiness.json`
- `who-growth/*.json`
- `fever-dosing.json`
- `fourth-trimester.json`
- `epds.json`
- `daily-tips.json`
- `ask-flows.json`
- `support-contacts.json`
- `letters/*.json`

**Workflow:**
1. You draft the files, filling numbers only from official files.
2. I review them in a dev-only **Content Review screen**, which lists every draft item with its source and has approve and comment buttons. Approval writes `reviewedBy`, `reviewDate` and `status`.
3. Only approved items ship.

---

## PART J — Phases and definition of done

| Phase | Scope | Done when |
|---|---|---|
| **0 — Guardrails & audit** | Save Part B as the rules file. Tailwind class lint. Vitest setup. `src/content/` with schemas. `CLINICAL_CHANGES.md`. **An inventory of every clinical number currently hard-coded in the code.** Secret scan (H1). | The build fails on invented classes; I receive the clinical-number inventory and the secret-scan report |
| **1 — Foundations + Safety** | Dexie storage + localStorage migration. Persistent settings. `navigator.storage.persist()` call only. Basic profile schema with all fields (including gestational age at birth) and simple create/edit/delete — no transitions yet. Date utility, including corrected age. Routing + Back button. Splash behaviour. Fever-dose rewrite. WHO growth. Removal of the AI backend + static build (H1–H3). | All Part F tests pass. Back works on Android and iOS. Data survives reload. `dist/` runs on a static host. Dose and growth screenshots delivered |
| **2 — Design system + Shell** | Design tokens, dark mode, self-hosted Cairo, bottom nav, settings sheet, RTL fixes, AR/EN parity, global search, offline Ask Bushra (E11) | 4-mode screenshots; contrast AA; search tests pass |
| **3 — The Companion** | Profile transitions (cycle → pregnancy → child, "Has your baby arrived?"), Today hero cards, weekly/monthly pages, letters inbox + badge, size comparisons, milestones, vaccine/antenatal timeline, Fourth trimester, cycle tracker upgrade, loss/pause path | A full simulated journey (cycle → week 4 → birth → age 6) runs with the time machine without errors; 4-mode screenshots |
| **4 — Keepsakes, Hooks + Backup** | The Book, bump flip-book, monthly photo frames, Year Book print, .ics bundle, share cards, Family link. **"Keep Bushra safe" install card, and the encrypted `.bushra` backup/restore with photos, plus monthly reminders** | The .ics opens in iOS and Google Calendar; share cards render in AR and EN; the backup round-trip (export → wipe → restore, with and without a passphrase) restores all data and photos; 4-mode screenshots |
| **Launch gate** | Before Phase 5 ships to real users | Backup/restore and the install card must be complete and tested. Do not deploy publicly without them |
| **5 — Performance + Launch** | Images, lazy loading, Workbox, Lighthouse targets, `_headers`/`_redirects`, `DEPLOY.md`, legal pages | The Part H targets are met; deploy instructions are tested |

---

## PART K — Out of scope: ask me first

- any AI model or API;
- email or web push;
- accounts, login or cloud sync;
- community or forums;
- analytics;
- ads or shop features;
- any paid service;
- any new medical calculator not listed here.

---

**Start now:** present `implementation_plan.md` for **Phase 0 and Phase 1 only**, then wait for my approval.
