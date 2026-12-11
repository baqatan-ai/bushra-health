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
