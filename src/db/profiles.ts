import {
  db,
  type BushraDatabase,
  type ChildProfile,
  type CycleProfile,
  type PregnancyProfile,
  type UserProfile,
} from './database';

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export type CreateCycleInput = Omit<CycleProfile, 'id' | 'type' | 'status' | 'createdAt' | 'updatedAt'>;
export type CreatePregnancyInput = Omit<
  PregnancyProfile,
  'id' | 'type' | 'status' | 'createdAt' | 'updatedAt'
>;
export type CreateChildInput = Omit<ChildProfile, 'id' | 'type' | 'status' | 'createdAt' | 'updatedAt'>;

export async function createProfile(
  input:
    | ({ type: 'cycle' } & CreateCycleInput)
    | ({ type: 'pregnancy' } & CreatePregnancyInput)
    | ({ type: 'child' } & CreateChildInput),
  database: BushraDatabase = db
): Promise<UserProfile> {
  const now = new Date().toISOString();
  const id = generateId(input.type);
  const profile: UserProfile = {
    ...input,
    id,
    status: 'active',
    createdAt: now,
    updatedAt: now,
  };
  await database.profiles.put(profile);
  await database.settings.put({ key: 'activeProfileId', value: id });
  return profile;
}

export async function updateProfile(
  id: string,
  patch: Partial<UserProfile>,
  database: BushraDatabase = db
): Promise<UserProfile | null> {
  const existing = await database.profiles.get(id);
  if (!existing) return null;
  const updated: UserProfile = {
    ...existing,
    ...patch,
    id: existing.id,
    type: existing.type,
    updatedAt: new Date().toISOString(),
  } as UserProfile;
  await database.profiles.put(updated);
  return updated;
}

export async function deleteProfile(
  id: string,
  database: BushraDatabase = db
): Promise<void> {
  await database.transaction(
    'rw',
    [
      database.profiles,
      database.settings,
      database.milestoneChecks,
      database.moments,
      database.photos,
      database.growthMeasurements,
      database.cycleLogs,
      database.doseLogs,
      database.letters,
    ],
    async () => {
      await database.profiles.delete(id);
      await database.milestoneChecks.where('profileId').equals(id).delete();
      await database.moments.where('profileId').equals(id).delete();
      await database.photos.where('profileId').equals(id).delete();
      await database.growthMeasurements.where('profileId').equals(id).delete();
      await database.cycleLogs.where('profileId').equals(id).delete();
      await database.doseLogs.where('profileId').equals(id).delete();
      await database.letters.where('profileId').equals(id).delete();

      const activeRow = await database.settings.get('activeProfileId');
      if (activeRow?.value === id) {
        const remaining = await database.profiles.toArray();
        await database.settings.put({
          key: 'activeProfileId',
          value: remaining[0]?.id ?? null,
        });
      }
    }
  );
}

/**
 * Phase 3 Transition: Cycle -> Pregnancy (1-tap "I'm pregnant!").
 * Carries over lastPeriodDate and averageCycleLength into a new active PregnancyProfile.
 */
export async function transitionCycleToPregnancy(
  cycleProfileId: string,
  options?: { lmpDateOverride?: string; nickname?: string; numberOfBabies?: 1 | 2 | 3 },
  database: BushraDatabase = db
): Promise<PregnancyProfile> {
  const existing = await database.profiles.get(cycleProfileId);
  if (!existing || existing.type !== 'cycle') {
    throw new Error(`Cycle profile not found: ${cycleProfileId}`);
  }
  const now = new Date().toISOString();
  const newId = generateId('pregnancy');
  const pregnancy: PregnancyProfile = {
    id: newId,
    type: 'pregnancy',
    status: 'active',
    nickname: options?.nickname ?? existing.nickname,
    datingMethod: 'lmp',
    lmpDate: options?.lmpDateOverride ?? existing.lastPeriodDate,
    cycleLengthDays: existing.averageCycleLength || 28,
    numberOfBabies: options?.numberOfBabies ?? 1,
    createdAt: now,
    updatedAt: now,
  };

  await database.transaction('rw', [database.profiles, database.settings], async () => {
    await database.profiles.put({
      ...existing,
      status: 'paused',
      updatedAt: now,
    });
    await database.profiles.put(pregnancy);
    await database.settings.put({ key: 'activeProfileId', value: newId });
  });

  return pregnancy;
}

/**
 * Phase 3 Transition: Pregnancy -> Child ("Has your baby arrived?").
 * Creates the ChildProfile, migrates pregnancy moments/photos/letters to the child's book,
 * logs a fourth_trimester_start marker, and sets the child profile active.
 */
export async function transitionPregnancyToChild(
  pregnancyProfileId: string,
  childInput: CreateChildInput,
  database: BushraDatabase = db
): Promise<ChildProfile> {
  const existing = await database.profiles.get(pregnancyProfileId);
  if (!existing || existing.type !== 'pregnancy') {
    throw new Error(`Pregnancy profile not found: ${pregnancyProfileId}`);
  }
  const now = new Date().toISOString();
  const childId = generateId('child');
  const child: ChildProfile = {
    ...childInput,
    id: childId,
    type: 'child',
    status: 'active',
    createdAt: now,
    updatedAt: now,
  };

  await database.transaction(
    'rw',
    [database.profiles, database.settings, database.moments, database.photos, database.letters],
    async () => {
      await database.profiles.put({
        ...existing,
        status: 'paused',
        updatedAt: now,
      });
      await database.profiles.put(child);

      // Carry pregnancy diary & photos into the child's keepsake book
      await database.moments
        .where('profileId')
        .equals(pregnancyProfileId)
        .modify({ profileId: childId });
      await database.photos
        .where('profileId')
        .equals(pregnancyProfileId)
        .modify({ profileId: childId });
      await database.letters
        .where('profileId')
        .equals(pregnancyProfileId)
        .modify({ profileId: childId });

      // Mark Fourth Trimester start for maternal recovery tracking
      await database.moments.put({
        id: generateId('moment'),
        profileId: childId,
        date: childInput.birthDate,
        type: 'fourth_trimester_start',
        title: 'Birth & Fourth Trimester Start',
        payload: {
          fromPregnancyId: pregnancyProfileId,
          birthDate: childInput.birthDate,
        },
        createdAt: now,
      });

      await database.settings.put({ key: 'activeProfileId', value: childId });
    }
  );

  return child;
}

/**
 * Phase 3 Loss / Pause Path (Part P9):
 * Gently pauses or archives a pregnancy without deleting memories.
 */
export async function archivePregnancyLossOrPause(
  pregnancyProfileId: string,
  status: 'paused' | 'loss_archived',
  database: BushraDatabase = db
): Promise<void> {
  const existing = await database.profiles.get(pregnancyProfileId);
  if (!existing) return;
  const now = new Date().toISOString();

  await database.transaction('rw', [database.profiles, database.settings], async () => {
    await database.profiles.put({
      ...existing,
      status,
      updatedAt: now,
    });
    const activeRow = await database.settings.get('activeProfileId');
    if (activeRow?.value === pregnancyProfileId) {
      const remaining = (await database.profiles.toArray()).filter(
        (p) => p.id !== pregnancyProfileId && p.status === 'active'
      );
      await database.settings.put({
        key: 'activeProfileId',
        value: remaining[0]?.id ?? null,
      });
    }
  });
}
