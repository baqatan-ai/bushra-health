import { describe, expect, it } from 'vitest';
import { normalizeSearchText, searchItems } from '../search';
import { buildGlobalSearchIndex } from '../searchIndex';

describe('Global Bilingual Search & Arabic Normalisation (Part E10)', () => {
  const index = buildGlobalSearchIndex({ isProd: true });

  it('normalises Arabic alef forms, ta marbuta, ya/alef maqsura, diacritics, and digits', () => {
    expect(normalizeSearchText('حُمَّى الأطفال')).toBe('حمي الاطفال');
    expect(normalizeSearchText('إيبوبروفين ١٠٠')).toBe('ايبوبروفين 100');
    expect(normalizeSearchText('الولادةُ')).toBe('الولاده');
  });

  it('returns relevant routes for all Part E10 required queries', () => {
    const paracetamol = searchItems('باراسيتامول', index);
    expect(paracetamol.length).toBeGreaterThan(0);
    expect(paracetamol[0].item.route).toBe('/tools/fever-dose');

    const autism = searchItems('توحد', index);
    expect(autism.length).toBeGreaterThan(0);
    expect(autism.some((r) => r.item.route === '/tools/autism-screening')).toBe(true);

    const thalassemia = searchItems('ثلاسيميا', index);
    expect(thalassemia.length).toBeGreaterThan(0);
    expect(thalassemia[0].item.route).toBe('/premarital');

    const feverEn = searchItems('fever', index);
    expect(feverEn.length).toBeGreaterThan(0);
    expect(feverEn[0].item.route).toBe('/tools/fever-dose');

    const feverAr = searchItems('حمى', index);
    expect(feverAr.length).toBeGreaterThan(0);
    expect(feverAr[0].item.route).toBe('/tools/fever-dose');

    // Variant without alef maqsura / hamza
    const feverVariant = searchItems('حمي', index);
    expect(feverVariant.length).toBeGreaterThan(0);
    expect(feverVariant[0].item.route).toBe('/tools/fever-dose');
  });
});
