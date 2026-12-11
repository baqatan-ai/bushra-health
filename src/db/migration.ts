import {
  DEFAULT_SETTINGS,
  type AppLanguage,
  type AppSettings,
  type BushraDatabase,
  type ChildProfile,
  type FontScalePercent,
  type GrowthMeasurementRecord,
  type MomentRecord,
} from './database';

export const LEGACY_LOCAL_STORAGE_KEYS = [
  'app_lang',
  'accessibility_fontsize',
  'accessibility_contrast',
  'accessibility_dyslexia',
  'accessibility_targets',
  'accessibility_speech',
  'child_oman_vaccines_taken_log',
  'child_vaccines_log',
  'child_growth_logs',
  'oman_mchat_saved_results',
  'weaning_food_journal',
  'women_child_chat_history',
] as const;

interface LegacyGrowthEntry {
  id?: string;
  childName?: string;
  gender?: 'boy' | 'girl';
  ageMonths?: number;
  weightKg?: number;
  heightCm?: number;
  recordedAt?: string;
}

function safeParseJson<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function loadSettingsFromDb(database: BushraDatabase): Promise<AppSettings> {
  const rows = await database.settings.toArray();
  const map = new Map<string, unknown>(rows.map((r) => [r.key, r.value]));

  return {
    language: (map.get('language') as AppLanguage) ?? DEFAULT_SETTINGS.language,
    theme: (map.get('theme') as AppSettings['theme']) ?? DEFAULT_SETTINGS.theme,
    fontScale: (map.get('fontScale') as FontScalePercent) ?? DEFAULT_SETTINGS.fontScale,
    highContrast: Boolean(map.get('highContrast') ?? DEFAULT_SETTINGS.highContrast),
    reducedMotion: Boolean(map.get('reducedMotion') ?? DEFAULT_SETTINGS.reducedMotion),
    dyslexicFont: Boolean(map.get('dyslexicFont') ?? DEFAULT_SETTINGS.dyslexicFont),
    largeTargets: Boolean(map.get('largeTargets') ?? DEFAULT_SETTINGS.largeTargets),
    speechEnabled: Boolean(map.get('speechEnabled') ?? DEFAULT_SETTINGS.speechEnabled),
    showSplashEveryVisit: Boolean(
      map.get('showSplashEveryVisit') ?? DEFAULT_SETTINGS.showSplashEveryVisit
    ),
    splashSound: Boolean(map.get('splashSound') ?? DEFAULT_SETTINGS.splashSound),
    firstVisitCompleted: Boolean(
      map.get('firstVisitCompleted') ?? DEFAULT_SETTINGS.firstVisitCompleted
    ),
    activeProfileId:
      (map.get('activeProfileId') as string | null | undefined) ??
      DEFAULT_SETTINGS.activeProfileId,
  };
}

export async function saveSettingToDb<K extends keyof AppSettings>(
  database: BushraDatabase,
  key: K,
  value: AppSettings[K]
): Promise<void> {
  await database.settings.put({ key, value });
}

export async function runLegacyLocalStorageMigration(
  database: BushraDatabase,
  storage: Storage = window.localStorage
): Promise<boolean> {
  const doneRow = await database.settings.get('migration_v1_done');
  if (doneRow?.value === true) {
    return false;
  }

  const nowIso = new Date().toISOString();

  await database.transaction(
    'rw',
    [database.settings, database.profiles, database.growthMeasurements, database.moments],
    async () => {
      const lang = storage.getItem('app_lang');
      if (lang === 'ar' || lang === 'en') {
        await database.settings.put({ key: 'language', value: lang });
      }

      const legacyFont = storage.getItem('accessibility_fontsize');
      if (legacyFont === 'large') {
        await database.settings.put({ key: 'fontScale', value: 125 });
      } else if (legacyFont === 'xlarge') {
        await database.settings.put({ key: 'fontScale', value: 150 });
      } else if (legacyFont === 'normal') {
        await database.settings.put({ key: 'fontScale', value: 100 });
      }

      const boolMappings: Array<[string, keyof AppSettings]> = [
        ['accessibility_contrast', 'highContrast'],
        ['accessibility_dyslexia', 'dyslexicFont'],
        ['accessibility_targets', 'largeTargets'],
        ['accessibility_speech', 'speechEnabled'],
      ];
      for (const [lsKey, settingKey] of boolMappings) {
        const rawVal = storage.getItem(lsKey);
        if (rawVal === 'true' || rawVal === 'false') {
          await database.settings.put({ key: settingKey, value: rawVal === 'true' });
        }
      }

      // Migrate legacy growth entries into a child profile + growthMeasurements
      const legacyGrowth = safeParseJson<LegacyGrowthEntry[]>(
        storage.getItem('child_growth_logs')
      );
      let migratedChildId = 'migrated-child-1';

      if (Array.isArray(legacyGrowth) && legacyGrowth.length > 0) {
        const first = legacyGrowth[0];
        const ageMonths = typeof first.ageMonths === 'number' ? first.ageMonths : 6;
        const approxBirth = new Date();
        approxBirth.setMonth(approxBirth.getMonth() - ageMonths);
        const birthDateStr = approxBirth.toISOString().split('T')[0];

        const childProfile: ChildProfile = {
          id: migratedChildId,
          type: 'child',
          status: 'active',
          name: first.childName?.trim() || 'طفلي',
          sex: first.gender === 'boy' ? 'boy' : 'girl',
          birthDate: birthDateStr,
          gestationalAgeAtBirthWeeks: 40,
          gestationalAgeAtBirthDays: 0,
          createdAt: nowIso,
          updatedAt: nowIso,
        };
        await database.profiles.put(childProfile);
        await database.settings.put({ key: 'activeProfileId', value: migratedChildId });

        const records: GrowthMeasurementRecord[] = legacyGrowth.map((entry, idx) => {
          const months = typeof entry.ageMonths === 'number' ? entry.ageMonths : 0;
          return {
            id: entry.id || `migrated-growth-${idx}-${Date.now()}`,
            profileId: migratedChildId,
            recordedAt: entry.recordedAt || nowIso.split('T')[0],
            ageDays: Math.round(months * 30.4375),
            weightKg: typeof entry.weightKg === 'number' ? entry.weightKg : undefined,
            heightCm: typeof entry.heightCm === 'number' ? entry.heightCm : undefined,
            measurementPosition: months < 24 ? 'recumbent' : 'standing',
            createdAt: nowIso,
          };
        });
        await database.growthMeasurements.bulkPut(records);
      }

      // Preserve legacy vaccine logs, M-CHAT results, and weaning journal as moments
      const momentConfigs: Array<{ key: string; type: string }> = [
        { key: 'child_oman_vaccines_taken_log', type: 'legacy_oman_vaccines' },
        { key: 'child_vaccines_log', type: 'legacy_vaccines' },
        { key: 'oman_mchat_saved_results', type: 'legacy_mchat' },
        { key: 'weaning_food_journal', type: 'legacy_weaning' },
      ];

      const momentsToSave: MomentRecord[] = [];
      for (const cfg of momentConfigs) {
        const parsed = safeParseJson<unknown>(storage.getItem(cfg.key));
        if (parsed !== null) {
          momentsToSave.push({
            id: `legacy-${cfg.type}`,
            profileId: migratedChildId,
            date: nowIso.split('T')[0],
            type: cfg.type,
            payload: parsed,
            createdAt: nowIso,
          });
        }
      }
      if (momentsToSave.length > 0) {
        await database.moments.bulkPut(momentsToSave);
      }

      await database.settings.put({ key: 'migration_v1_done', value: true });
    }
  );

  // Remove migrated localStorage keys (including deprecated AI chat history)
  for (const key of LEGACY_LOCAL_STORAGE_KEYS) {
    storage.removeItem(key);
  }

  return true;
}

export async function requestPersistentStorage(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.storage?.persist) {
    return false;
  }
  try {
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}

export async function checkStoragePersisted(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.storage?.persisted) {
    return false;
  }
  try {
    return await navigator.storage.persisted();
  } catch {
    return false;
  }
}
