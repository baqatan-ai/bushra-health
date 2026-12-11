import { beforeEach, describe, expect, it } from 'vitest';
import { BushraDatabase } from '../database';
import { loadSettingsFromDb, runLegacyLocalStorageMigration } from '../migration';

describe('Dexie migration from legacy localStorage', () => {
  let testDb: BushraDatabase;

  beforeEach(async () => {
    testDb = new BushraDatabase(`bushra_test_${Math.random().toString(36).slice(2)}`);
    await testDb.open();
    window.localStorage.clear();
  });

  it('migrates settings, growth logs, and moments then cleans localStorage', async () => {
    window.localStorage.setItem('app_lang', 'en');
    window.localStorage.setItem('accessibility_fontsize', 'large');
    window.localStorage.setItem('accessibility_contrast', 'true');
    window.localStorage.setItem('women_child_chat_history', '[{"role":"user"}]');
    window.localStorage.setItem(
      'child_growth_logs',
      JSON.stringify([
        {
          id: 'g-1',
          childName: 'Nouf',
          gender: 'girl',
          ageMonths: 10,
          weightKg: 8.5,
          heightCm: 72,
          recordedAt: '2026-12-01',
        },
      ])
    );

    const ran = await runLegacyLocalStorageMigration(testDb, window.localStorage);
    expect(ran).toBe(true);

    // Legacy localStorage keys removed
    expect(window.localStorage.getItem('app_lang')).toBeNull();
    expect(window.localStorage.getItem('child_growth_logs')).toBeNull();
    expect(window.localStorage.getItem('women_child_chat_history')).toBeNull();

    // Settings persisted in Dexie
    const settings = await loadSettingsFromDb(testDb);
    expect(settings.language).toBe('en');
    expect(settings.fontScale).toBe(125);
    expect(settings.highContrast).toBe(true);

    // Child profile + growth measurement persisted across simulated reload
    const profiles = await testDb.profiles.toArray();
    expect(profiles).toHaveLength(1);
    expect(profiles[0].type).toBe('child');
    if (profiles[0].type === 'child') {
      expect(profiles[0].name).toBe('Nouf');
    }

    const measurements = await testDb.growthMeasurements.toArray();
    expect(measurements).toHaveLength(1);
    expect(measurements[0].weightKg).toBe(8.5);

    // Idempotent second run
    const ranAgain = await runLegacyLocalStorageMigration(testDb, window.localStorage);
    expect(ranAgain).toBe(false);
  });
});
