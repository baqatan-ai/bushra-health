import { describe, expect, it } from 'vitest';
import { BushraDatabase } from '../../db/database';
import { createProfile } from '../../db/profiles';
import { exportBushraBackup, restoreBushraBackup } from '../backup';

describe('Phase 4 Encrypted & Plain .bushra Backup/Restore', () => {
  it('round-trips profiles and photos with AES-GCM passphrase encryption', async () => {
    const db1 = new BushraDatabase(`bushra-backup-enc-1-${Date.now()}`);
    const db2 = new BushraDatabase(`bushra-backup-enc-2-${Date.now()}`);
    try {
      const child = await createProfile(
        {
          type: 'child',
          name: 'نوف',
          sex: 'girl',
          birthDate: '2026-01-15',
          gestationalAgeAtBirthWeeks: 40,
          gestationalAgeAtBirthDays: 0,
        },
        db1
      );
      await db1.photos.put({
        id: 'photo-1',
        profileId: child.id,
        stageKey: 'month-1',
        mimeType: 'text/plain',
        blob: new Blob(['hello-photo'], { type: 'text/plain' }),
        caption: 'First smile',
        createdAt: new Date().toISOString(),
      });

      const encrypted = await exportBushraBackup('oman-2026', db1);
      expect(encrypted).toContain('"encrypted": true');
      expect(encrypted).not.toContain('First smile');

      // Wrong passphrase must fail
      await expect(restoreBushraBackup(encrypted, 'wrong-pass', db2)).rejects.toThrow(
        'WRONG_PASSPHRASE'
      );

      // Correct passphrase restores profile and photo
      const summary = await restoreBushraBackup(encrypted, 'oman-2026', db2);
      expect(summary.profilesCount).toBe(1);
      expect(summary.photosCount).toBe(1);

      const restoredChild = await db2.profiles.get(child.id);
      expect(restoredChild?.type === 'child' ? restoredChild.name : '').toBe('نوف');
      const restoredPhoto = await db2.photos.get('photo-1');
      expect(restoredPhoto?.caption).toBe('First smile');
    } finally {
      await db1.delete();
      await db2.delete();
    }
  });

  it('round-trips unencrypted backup without passphrase', async () => {
    const db1 = new BushraDatabase(`bushra-backup-plain-1-${Date.now()}`);
    const db2 = new BushraDatabase(`bushra-backup-plain-2-${Date.now()}`);
    try {
      await createProfile(
        {
          type: 'pregnancy',
          datingMethod: 'lmp',
          lmpDate: '2026-02-01',
          cycleLengthDays: 28,
          numberOfBabies: 1,
        },
        db1
      );

      const plain = await exportBushraBackup('', db1);
      expect(plain).toContain('"encrypted": false');

      const summary = await restoreBushraBackup(plain, '', db2);
      expect(summary.profilesCount).toBe(1);
    } finally {
      await db1.delete();
      await db2.delete();
    }
  });
});
