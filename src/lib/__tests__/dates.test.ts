import { describe, expect, it } from 'vitest';
import {
  calculateChildAges,
  calculateCycleSummary,
  calculatePregnancyProgress,
  formatCivilDate,
  formatHijriDate,
  parseCivilDate,
} from '../dates';

describe('Date engine (Asia/Muscat civil dates, Naegele, IVF, corrected age, Hijri)', () => {
  it('parses civil dates safely without UTC off-by-one shifts and rejects invalid leap dates', () => {
    const leap = parseCivilDate('2024-02-29');
    expect(formatCivilDate(leap)).toBe('2024-02-29');
    expect(() => parseCivilDate('2025-02-29')).toThrow();
    expect(() => parseCivilDate('2026-04-31')).toThrow();
  });

  it('computes Naegele EDD across leap year boundary and adjusts for cycle length', () => {
    const today = parseCivilDate('2024-03-01');
    const res28 = calculatePregnancyProgress(
      { datingMethod: 'lmp', lmpDate: '2024-01-01', cycleLengthDays: 28 },
      today
    );
    expect(res28.gestationalDays).toBe(60); // Jan(31)+Feb(29)=60
    expect(res28.weeks).toBe(8);
    expect(res28.days).toBe(4);
    expect(res28.eddIso).toBe('2024-10-07');

    const res32 = calculatePregnancyProgress(
      { datingMethod: 'lmp', lmpDate: '2024-01-01', cycleLengthDays: 32 },
      today
    );
    expect(res32.eddIso).toBe('2024-10-11');
    expect(res32.gestationalDays).toBe(56);
    expect(res32.weeks).toBe(8);
    expect(res32.days).toBe(0);
  });

  it('adjusts IVF transfer date using embryo day 3 and day 5', () => {
    const today = parseCivilDate('2026-06-15');
    const day5 = calculatePregnancyProgress(
      { datingMethod: 'ivf', ivfTransferDate: '2026-06-01', ivfEmbryoDay: 5 },
      today
    );
    // Transfer on 2026-06-01 of day-5 embryo => 14 days post transfer + 14 + 5 = 33 days GA
    expect(day5.gestationalDays).toBe(33);
    expect(day5.weeks).toBe(4);
    expect(day5.days).toBe(5);
    expect(day5.eddIso).toBe('2027-02-17');

    const day3 = calculatePregnancyProgress(
      { datingMethod: 'ivf', ivfTransferDate: '2026-06-01', ivfEmbryoDay: 3 },
      today
    );
    expect(day3.gestationalDays).toBe(31);
    expect(day3.eddIso).toBe('2027-02-19');
  });

  it('computes preterm corrected age before 24 months and switches to chronological at 24+ months', () => {
    // Born at 32w0d (56 days early) on 2026-01-31
    const at6m = calculateChildAges('2026-01-31', 32, 0, parseCivilDate('2026-07-31'));
    expect(at6m.isPreterm).toBe(true);
    expect(at6m.useCorrectedAge).toBe(true);
    expect(at6m.prematurityDays).toBe(56);
    expect(at6m.chronological.completedMonths).toBe(6);
    expect(at6m.effectiveGrowthAgeDays).toBe(at6m.chronological.totalDays - 56);

    // Same child at 25 months chronological -> corrected age no longer used
    const at25m = calculateChildAges('2026-01-31', 32, 0, parseCivilDate('2028-02-29'));
    expect(at25m.chronological.completedMonths).toBe(25);
    expect(at25m.useCorrectedAge).toBe(false);
    expect(at25m.effectiveGrowthAgeDays).toBe(at25m.chronological.totalDays);
  });

  it('computes cycle summary and Hijri date via Intl API', () => {
    const today = parseCivilDate('2026-12-11');
    const cycle = calculateCycleSummary('2026-12-01', 28, today);
    expect(cycle.nextPeriodIso).toBe('2026-12-29');
    expect(cycle.ovulationIso).toBe('2026-12-15');
    expect(cycle.currentCycleDay).toBe(11);

    const hijriAr = formatHijriDate(today, 'ar');
    expect(hijriAr.length).toBeGreaterThan(4);
  });
});
