import React from 'react';
import { describe, expect, it } from 'vitest';
import { translations } from '../LanguageContext';
import {
  ALLERGY_ALARM_FOODS,
  HEALTH_CENTERS,
  INITIAL_HOSPITAL_BAG,
  INITIAL_PREMARITAL_CHECKLIST,
  WEANING_RECIPES,
  WEANING_STAGES,
} from '../../data/staticData';

describe('Bilingual AR/EN Parity & Copy Hygiene (Part G)', () => {
  it('has identical non-empty translation keys in Arabic and English', () => {
    const arKeys = Object.keys(translations.ar).sort();
    const enKeys = Object.keys(translations.en).sort();
    expect(enKeys).toEqual(arKeys);

    for (const key of arKeys) {
      expect(translations.ar[key].trim().length).toBeGreaterThan(0);
      expect(translations.en[key].trim().length).toBeGreaterThan(0);
      expect(translations.ar[key]).not.toMatch(/\bKSA\b/i);
      expect(translations.en[key]).not.toMatch(/\bKSA\b/i);
    }
  });

  it('includes English translations on staticData reference lists', () => {
    for (const c of HEALTH_CENTERS) {
      expect(c.nameEn?.trim().length).toBeGreaterThan(0);
      expect(c.addressEn?.trim().length).toBeGreaterThan(0);
      expect(c.workingHoursEn?.trim().length).toBeGreaterThan(0);
    }
    for (const item of INITIAL_PREMARITAL_CHECKLIST) {
      expect(item.taskEn?.trim().length).toBeGreaterThan(0);
    }
    for (const bag of INITIAL_HOSPITAL_BAG) {
      expect(bag.itemEn?.trim().length).toBeGreaterThan(0);
    }
    for (const st of WEANING_STAGES) {
      expect(st.rangeEn.trim().length).toBeGreaterThan(0);
    }
    for (const rec of WEANING_RECIPES) {
      expect(rec.titleEn?.trim().length).toBeGreaterThan(0);
    }
    for (const food of ALLERGY_ALARM_FOODS) {
      expect(food.titleEn.trim().length).toBeGreaterThan(0);
    }
  });
});
