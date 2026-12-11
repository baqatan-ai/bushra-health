import { describe, expect, it } from 'vitest';
import { computeFeverDose } from '../feverDose';
import type { DoseLogRecord } from '../../../db/database';

describe('Fever Dose Calculator Safety Engine (Part F1)', () => {
  it('blocks all dosing for a 2-month-old infant and returns urgent medical assessment alert', () => {
    const res = computeFeverDose({
      ageMonths: 2,
      weightKg: 5.5,
      productId: 'paracetamol-120-5',
      bottleConfirmed: true,
    });
    expect(res.status).toBe('blocked_under_3m');
  });

  it('blocks ibuprofen for a 5-month-old infant with plain explanation', () => {
    const res = computeFeverDose({
      ageMonths: 5,
      weightKg: 7.2,
      productId: 'ibuprofen-100-5',
      bottleConfirmed: true,
    });
    expect(res.status).toBe('blocked_ibuprofen_under_6m');
  });

  it('blocks dosing below 4.0 kg even if age is >= 3 months', () => {
    const res = computeFeverDose({
      ageMonths: 4,
      weightKg: 3.6,
      productId: 'paracetamol-120-5',
      bottleConfirmed: true,
    });
    expect(res.status).toBe('blocked_low_weight');
  });

  it('withholds dose until the user confirms the physical bottle concentration', () => {
    const res = computeFeverDose({
      ageMonths: 12,
      weightKg: 10,
      productId: 'paracetamol-120-5',
      bottleConfirmed: false,
    });
    expect(res.status).toBe('awaiting_bottle_confirmation');
  });

  it('computes 10 kg with 120 mg/5 ml paracetamol -> 6.25 ml rounded DOWN to 6.0 ml', () => {
    const res = computeFeverDose({
      ageMonths: 12,
      weightKg: 10,
      productId: 'paracetamol-120-5',
      bottleConfirmed: true,
    });
    expect(res.status).toBe('ready');
    if (res.status === 'ready') {
      expect(res.calculatedMg).toBe(150);
      expect(res.rawMl).toBe(6.25);
      expect(res.roundedMl).toBe(6.0);
      expect(res.deliveredMg).toBe(144);
    }
  });

  it('computes 10 kg with 100 mg/ml drops -> 1.5 ml', () => {
    const res = computeFeverDose({
      ageMonths: 12,
      weightKg: 10,
      productId: 'paracetamol-100-1',
      bottleConfirmed: true,
    });
    expect(res.status).toBe('ready');
    if (res.status === 'ready') {
      expect(res.roundedMl).toBe(1.5);
      expect(res.deliveredMg).toBe(150);
    }
  });

  it('computes ibuprofen 5-10 mg/kg range with both bounds rounded down to 0.5 ml', () => {
    // 10 kg -> 50..100 mg -> 2.5..5.0 ml
    const res10 = computeFeverDose({
      ageMonths: 12,
      weightKg: 10,
      productId: 'ibuprofen-100-5',
      bottleConfirmed: true,
    });
    expect(res10.status).toBe('ready');
    if (res10.status === 'ready') {
      expect(res10.isRange).toBe(true);
      expect(res10.minRoundedMl).toBe(2.5);
      expect(res10.minDeliveredMg).toBe(50);
      expect(res10.roundedMl).toBe(5.0);
      expect(res10.deliveredMg).toBe(100);
    }

    // 9 kg -> 45 mg (2.25 ml -> 2.0 ml) to 90 mg (4.5 ml)
    const res9 = computeFeverDose({
      ageMonths: 12,
      weightKg: 9,
      productId: 'ibuprofen-100-5',
      bottleConfirmed: true,
    });
    expect(res9.status).toBe('ready');
    if (res9.status === 'ready') {
      expect(res9.isRange).toBe(true);
      expect(res9.minRoundedMl).toBe(2.0);
      expect(res9.minDeliveredMg).toBe(40);
      expect(res9.roundedMl).toBe(4.5);
      expect(res9.deliveredMg).toBe(90);
    }
  });

  it('caps a 70 kg patient at maximum single dose (1000 mg paracetamol, 400 mg ibuprofen)', () => {
    const para = computeFeverDose({
      ageMonths: 144,
      weightKg: 70,
      productId: 'paracetamol-250-5',
      bottleConfirmed: true,
    });
    expect(para.status).toBe('ready');
    if (para.status === 'ready') {
      expect(para.isCapped).toBe(true);
      expect(para.cappedMg).toBe(1000);
      expect(para.roundedMl).toBe(20.0);
    }

    // 80 kg -> 5 mg/kg (400 mg) and 10 mg/kg (800 -> capped 400 mg) both equal 20.0 ml (isRange=false)
    const ibu = computeFeverDose({
      ageMonths: 144,
      weightKg: 80,
      productId: 'ibuprofen-100-5',
      bottleConfirmed: true,
    });
    expect(ibu.status).toBe('ready');
    if (ibu.status === 'ready') {
      expect(ibu.isCapped).toBe(true);
      expect(ibu.isRange).toBe(false);
      expect(ibu.cappedMg).toBe(400);
      expect(ibu.minRoundedMl).toBe(20.0);
      expect(ibu.roundedMl).toBe(20.0);
    }
  });

  it('warns when a dose of the same drug was logged 2 hours ago', () => {
    const now = new Date('2026-12-11T10:00:00Z');
    const twoHoursAgo = new Date('2026-12-11T08:00:00Z').toISOString();
    const recentLogs: DoseLogRecord[] = [
      {
        id: 'log-1',
        profileId: 'child-1',
        drugId: 'paracetamol',
        productId: 'paracetamol-120-5',
        weightKg: 10,
        doseMg: 144,
        doseMl: 6,
        loggedAt: twoHoursAgo,
      },
    ];

    const res = computeFeverDose({
      ageMonths: 12,
      weightKg: 10,
      productId: 'paracetamol-120-5',
      bottleConfirmed: true,
      recentLogs,
      now,
    });

    expect(res.status).toBe('ready');
    if (res.status === 'ready') {
      expect(res.earlyDoseWarning).not.toBeNull();
      expect(res.earlyDoseWarning?.hoursSinceLast).toBe(2);
    }
  });
});
