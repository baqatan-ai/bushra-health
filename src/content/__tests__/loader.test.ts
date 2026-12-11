import { describe, expect, it } from 'vitest';
import { resolveClinicalDataset } from '../loader';
import type { ClinicalEnvelope } from '../types';
import omanEpiStub from '../oman-epi-schedule.json';
import feverDosing from '../fever-dosing.json';

describe('Clinical content approval gate', () => {
  it('blocks draft datasets completely when isProd is true', () => {
    const res = resolveClinicalDataset(
      omanEpiStub as ClinicalEnvelope<{ id: string; status: 'draft' | 'approved' }>,
      { isProd: true }
    );
    expect(res.available).toBe(false);
    expect(res.items).toHaveLength(0);
    expect(res.isDraft).toBe(false);
  });

  it('exposes draft datasets with isDraft=true in dev mode', () => {
    const res = resolveClinicalDataset(
      omanEpiStub as ClinicalEnvelope<{ id: string; status: 'draft' | 'approved' }>,
      { isProd: false }
    );
    expect(res.available).toBe(true);
    expect(res.isDraft).toBe(true);
    expect(res.items.length).toBeGreaterThan(0);
  });

  it('filters out individual draft items inside an approved envelope in production', () => {
    const mixed: ClinicalEnvelope<{ id: string; status: 'draft' | 'approved' }> = {
      id: 'mixed-test',
      source: 'Test',
      sourceVersion: '1',
      reviewedBy: 'Dr Idris Aal Jumaa',
      reviewDate: '2026-12-11',
      status: 'approved',
      items: [
        { id: 'ok', status: 'approved' },
        { id: 'pending', status: 'draft' },
      ],
    };

    const prod = resolveClinicalDataset(mixed, { isProd: true });
    expect(prod.available).toBe(true);
    expect(prod.items.map((i) => i.id)).toEqual(['ok']);
  });

  it('loads approved fever-dosing policy cleanly in production', () => {
    const prod = resolveClinicalDataset(
      feverDosing as ClinicalEnvelope<{ id: string; status: 'draft' | 'approved' }>,
      { isProd: true }
    );
    expect(prod.available).toBe(true);
    expect(prod.isDraft).toBe(false);
  });
});
