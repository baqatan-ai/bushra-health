import { describe, expect, it } from 'vitest';
import { BushraDatabase } from '../database';
import {
  archivePregnancyLossOrPause,
  createProfile,
  transitionCycleToPregnancy,
  transitionPregnancyToChild,
} from '../profiles';

describe('Phase 3 Profile Lifecycle Transitions', () => {
  it('transitions Cycle -> Pregnancy -> Child carrying LMP and diary moments', async () => {
    const testDb = new BushraDatabase(`bushra-test-transitions-${Date.now()}`);
    try {
      const cycle = await createProfile(
        {
          type: 'cycle',
          nickname: 'My Cycle',
          lastPeriodDate: '2026-01-10',
          averageCycleLength: 30,
          tryingToConceive: true,
        },
        testDb
      );

      // 1. Cycle -> Pregnancy
      const preg = await transitionCycleToPregnancy(cycle.id, undefined, testDb);
      expect(preg.type).toBe('pregnancy');
      expect(preg.lmpDate).toBe('2026-01-10');
      expect(preg.cycleLengthDays).toBe(30);
      expect(preg.status).toBe('active');

      const oldCycle = await testDb.profiles.get(cycle.id);
      expect(oldCycle?.status).toBe('paused');

      // Log a pregnancy moment before birth
      await testDb.moments.put({
        id: 'mom-1',
        profileId: preg.id,
        date: '2026-06-01',
        type: 'note',
        title: 'First kick',
        payload: { note: 'Felt at week 20' },
        createdAt: new Date().toISOString(),
      });

      // 2. Pregnancy -> Child
      const child = await transitionPregnancyToChild(
        preg.id,
        {
          name: 'نوف',
          sex: 'girl',
          birthDate: '2026-10-18',
          gestationalAgeAtBirthWeeks: 39,
          gestationalAgeAtBirthDays: 4,
        },
        testDb
      );
      expect(child.type).toBe('child');
      expect(child.name).toBe('نوف');

      const oldPreg = await testDb.profiles.get(preg.id);
      expect(oldPreg?.status).toBe('paused');

      // Verify moments migrated + fourth_trimester_start added
      const childMoments = await testDb.moments.where('profileId').equals(child.id).toArray();
      expect(childMoments.some((m) => m.id === 'mom-1')).toBe(true);
      expect(childMoments.some((m) => m.type === 'fourth_trimester_start')).toBe(true);
    } finally {
      await testDb.delete();
    }
  });

  it('gently archives a pregnancy under loss_archived without deleting data', async () => {
    const testDb = new BushraDatabase(`bushra-test-loss-${Date.now()}`);
    try {
      const preg = await createProfile(
        {
          type: 'pregnancy',
          datingMethod: 'lmp',
          lmpDate: '2026-03-01',
          cycleLengthDays: 28,
          numberOfBabies: 1,
        },
        testDb
      );

      await archivePregnancyLossOrPause(preg.id, 'loss_archived', testDb);
      const updated = await testDb.profiles.get(preg.id);
      expect(updated?.status).toBe('loss_archived');
      const activeSetting = await testDb.settings.get('activeProfileId');
      expect(activeSetting?.value).toBeNull();
    } finally {
      await testDb.delete();
    }
  });
});
