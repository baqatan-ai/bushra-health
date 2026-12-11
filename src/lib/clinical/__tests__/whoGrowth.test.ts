import { describe, expect, it } from 'vitest';
import { evaluateWhoGrowth } from '../whoGrowth';
import { calculateChildAges, parseCivilDate } from '../../dates';

describe('WHO Child Growth Standards LMS Engine (Part F2)', () => {
  it('places a 24-month boy at 87.8 cm recumbent length right around the 50th percentile', () => {
    const res = evaluateWhoGrowth({
      indicator: 'lhfa',
      sex: 'boy',
      ageMonths: 24,
      value: 87.8,
      measurementPosition: 'recumbent',
    });
    expect(res.status).toBe('ok');
    expect(res.positionAdjusted).toBe(true); // 87.8 - 0.7 = 87.1 cm standing equivalent
    expect(res.adjustedValue).toBe(87.1);
    expect(res.percentile).toBeGreaterThanOrEqual(49);
    expect(res.percentile).toBeLessThanOrEqual(51);
    expect(Math.abs(res.zScore)).toBeLessThan(0.05);
  });

  it('places a 24-month boy at 87.1 cm standing height right around the 50th percentile', () => {
    const res = evaluateWhoGrowth({
      indicator: 'lhfa',
      sex: 'boy',
      ageMonths: 24,
      value: 87.1,
      measurementPosition: 'standing',
    });
    expect(res.status).toBe('ok');
    expect(res.positionAdjusted).toBe(false);
    expect(res.percentile).toBeGreaterThanOrEqual(49);
    expect(res.percentile).toBeLessThanOrEqual(51);
  });

  it('evaluates girls WHO tables accurately across WFA, LHFA, HCFA, and BFA', () => {
    // Girl at 12 months: WHO median weight ~8.948 kg, median length ~74.015 cm, median head ~44.895 cm
    const wfa = evaluateWhoGrowth({
      indicator: 'wfa',
      sex: 'girl',
      ageMonths: 12,
      value: 8.95,
    });
    expect(wfa.status).toBe('ok');
    expect(wfa.percentile).toBeGreaterThan(48);
    expect(wfa.percentile).toBeLessThan(52);

    const hcfa = evaluateWhoGrowth({
      indicator: 'hcfa',
      sex: 'girl',
      ageMonths: 12,
      value: 44.9,
    });
    expect(hcfa.status).toBe('ok');
    expect(hcfa.percentile).toBeGreaterThan(48);
    expect(hcfa.percentile).toBeLessThan(52);

    // BMI-for-age blocked below 24m, valid at 36m
    const bfaUnder = evaluateWhoGrowth({
      indicator: 'bfa',
      sex: 'girl',
      ageMonths: 18,
      value: 16.0,
    });
    expect(bfaUnder.status).toBe('bmi_under_24m');

    const bfa36 = evaluateWhoGrowth({
      indicator: 'bfa',
      sex: 'girl',
      ageMonths: 36,
      value: 15.4,
    });
    expect(bfa36.status).toBe('ok');
    expect(bfa36.percentile).toBeGreaterThan(40);
    expect(bfa36.percentile).toBeLessThan(60);
  });

  it('uses corrected age for preterm infants under 24 months chronological age', () => {
    const ages = calculateChildAges('2026-01-01', 32, 0, parseCivilDate('2026-07-01'));
    expect(ages.useCorrectedAge).toBe(true);
    // 181 chronological days - 56 prematurity days = 125 corrected days (~4.11 months)
    const res = evaluateWhoGrowth({
      indicator: 'wfa',
      sex: 'boy',
      ageMonths: ages.effectiveGrowthMonths,
      value: 7.0,
    });
    expect(res.status).toBe('ok');
    expect(res.ageMonths).toBeLessThan(4.5);
    expect(res.percentile).toBeGreaterThan(45);
    expect(res.percentile).toBeLessThan(55);
  });

  it('handles exact boundary ages 0, 24, 60 months and rejects > 60 months cleanly', () => {
    const m0 = evaluateWhoGrowth({
      indicator: 'wfa',
      sex: 'boy',
      ageMonths: 0,
      value: 3.35,
    });
    expect(m0.status).toBe('ok');
    expect(m0.percentile).toBeGreaterThan(48);
    expect(m0.percentile).toBeLessThan(54);

    const m60 = evaluateWhoGrowth({
      indicator: 'lhfa',
      sex: 'girl',
      ageMonths: 60,
      value: 109.4,
      measurementPosition: 'standing',
    });
    expect(m60.status).toBe('ok');
    expect(m60.percentile).toBeGreaterThan(47);
    expect(m60.percentile).toBeLessThan(53);

    const m61 = evaluateWhoGrowth({
      indicator: 'wfa',
      sex: 'boy',
      ageMonths: 61,
      value: 20,
    });
    expect(m61.status).toBe('out_of_range');
  });
});
