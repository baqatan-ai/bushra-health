# Bushra — Standing Rules (Part B)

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
