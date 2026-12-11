import {
  addDays,
  differenceInCalendarDays,
  differenceInMonths,
  format,
  isValid,
} from 'date-fns';
import type { PregnancyDatingMethod } from '../db/database';

export const MUSCAT_TIMEZONE = 'Asia/Muscat';
export const WHO_DAYS_PER_MONTH = 30.4375;

/**
 * Parse a civil YYYY-MM-DD string safely at local noon (12:00:00)
 * so UTC/DST offsets never shift the calendar day backward or forward.
 */
export function parseCivilDate(isoDate: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) {
    throw new Error(`Invalid civil date format (expected YYYY-MM-DD): "${isoDate}"`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dt = new Date(year, month - 1, day, 12, 0, 0, 0);
  if (
    !isValid(dt) ||
    dt.getFullYear() !== year ||
    dt.getMonth() !== month - 1 ||
    dt.getDate() !== day
  ) {
    throw new Error(`Non-existent calendar date: "${isoDate}"`);
  }
  return dt;
}

export function formatCivilDate(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

/**
 * Resolve today's civil date in Asia/Muscat (UTC+04:00), or a dev time-machine override.
 */
export function getMuscatToday(overrideIso?: string | null): Date {
  if (overrideIso && /^\d{4}-\d{2}-\d{2}$/.test(overrideIso)) {
    return parseCivilDate(overrideIso);
  }
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: MUSCAT_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const year = parts.find((p) => p.type === 'year')?.value;
  const month = parts.find((p) => p.type === 'month')?.value;
  const day = parts.find((p) => p.type === 'day')?.value;
  return parseCivilDate(`${year}-${month}-${day}`);
}

export interface PregnancyDateInput {
  datingMethod: PregnancyDatingMethod;
  lmpDate?: string;
  cycleLengthDays?: number;
  eddDate?: string;
  ivfTransferDate?: string;
  ivfEmbryoDay?: 3 | 5;
}

export interface PregnancyProgress {
  effectiveLmpIso: string;
  eddIso: string;
  gestationalDays: number;
  weeks: number;
  days: number;
  daysRemaining: number;
  trimester: 1 | 2 | 3;
  progressPercent: number;
  isPreConception: boolean;
  isPostTerm: boolean;
}

export function calculatePregnancyProgress(
  input: PregnancyDateInput,
  today: Date = getMuscatToday()
): PregnancyProgress {
  let edd: Date;

  if (input.datingMethod === 'edd' && input.eddDate) {
    edd = parseCivilDate(input.eddDate);
  } else if (input.datingMethod === 'ivf' && input.ivfTransferDate) {
    const transfer = parseCivilDate(input.ivfTransferDate);
    const embryoDay = input.ivfEmbryoDay ?? 5;
    // Fertilization is 266 days before EDD; transfer occurs `embryoDay` days after fertilization
    edd = addDays(transfer, 266 - embryoDay);
  } else if (input.lmpDate) {
    const lmp = parseCivilDate(input.lmpDate);
    const cycleShift = (input.cycleLengthDays ?? 28) - 28;
    edd = addDays(lmp, 280 + cycleShift);
  } else {
    throw new Error('Insufficient pregnancy dating fields provided.');
  }

  const effectiveLmp = addDays(edd, -280);
  const gestationalDays = differenceInCalendarDays(today, effectiveLmp);
  const daysRemaining = Math.max(0, differenceInCalendarDays(edd, today));
  const weeks = gestationalDays >= 0 ? Math.floor(gestationalDays / 7) : 0;
  const days = gestationalDays >= 0 ? gestationalDays % 7 : 0;

  let trimester: 1 | 2 | 3 = 1;
  if (weeks >= 28) trimester = 3;
  else if (weeks >= 14) trimester = 2;

  const progressPercent = Math.min(100, Math.max(0, Math.round((gestationalDays / 280) * 100)));

  return {
    effectiveLmpIso: formatCivilDate(effectiveLmp),
    eddIso: formatCivilDate(edd),
    gestationalDays,
    weeks,
    days,
    daysRemaining,
    trimester,
    progressPercent,
    isPreConception: gestationalDays < 0,
    isPostTerm: gestationalDays > 294,
  };
}

export interface AgeBreakdown {
  totalDays: number;
  completedMonths: number;
  exactMonths: number;
  yearsPart: number;
  monthsPart: number;
  daysPart: number;
}

export interface ChildAgeSummary {
  chronological: AgeBreakdown;
  corrected: AgeBreakdown | null;
  isPreterm: boolean;
  useCorrectedAge: boolean;
  prematurityDays: number;
  effectiveGrowthAgeDays: number;
  effectiveGrowthMonths: number;
}

function buildBreakdown(birthDate: Date, referenceDate: Date): AgeBreakdown {
  const totalDays = Math.max(0, differenceInCalendarDays(referenceDate, birthDate));
  const completedMonths = Math.max(0, differenceInMonths(referenceDate, birthDate));
  const yearsPart = Math.floor(completedMonths / 12);
  const monthsPart = completedMonths % 12;
  const anchorAfterMonths = new Date(
    birthDate.getFullYear(),
    birthDate.getMonth() + completedMonths,
    birthDate.getDate(),
    12,
    0,
    0,
    0
  );
  const daysPart = Math.max(0, differenceInCalendarDays(referenceDate, anchorAfterMonths));

  return {
    totalDays,
    completedMonths,
    exactMonths: totalDays / WHO_DAYS_PER_MONTH,
    yearsPart,
    monthsPart,
    daysPart,
  };
}

export function calculateChildAges(
  birthDateIso: string,
  gestationalAgeAtBirthWeeks = 40,
  gestationalAgeAtBirthDays = 0,
  today: Date = getMuscatToday()
): ChildAgeSummary {
  const birth = parseCivilDate(birthDateIso);
  const chronological = buildBreakdown(birth, today);

  const isPreterm = gestationalAgeAtBirthWeeks < 37;
  const gaTotalDays = gestationalAgeAtBirthWeeks * 7 + gestationalAgeAtBirthDays;
  const prematurityDays = isPreterm ? Math.max(0, 280 - gaTotalDays) : 0;

  // Corrected age is used for preterm infants until 24 months chronological age
  const useCorrectedAge = isPreterm && chronological.completedMonths < 24;

  let corrected: AgeBreakdown | null = null;
  if (isPreterm) {
    const correctedBirth = addDays(birth, prematurityDays);
    corrected = buildBreakdown(correctedBirth, today);
  }

  const effectiveDays =
    useCorrectedAge && corrected ? corrected.totalDays : chronological.totalDays;

  return {
    chronological,
    corrected,
    isPreterm,
    useCorrectedAge,
    prematurityDays,
    effectiveGrowthAgeDays: effectiveDays,
    effectiveGrowthMonths: effectiveDays / WHO_DAYS_PER_MONTH,
  };
}

export interface CycleSummary {
  lastPeriodIso: string;
  nextPeriodIso: string;
  ovulationIso: string;
  fertileStartIso: string;
  fertileEndIso: string;
  currentCycleDay: number;
  daysUntilNextPeriod: number;
}

export function calculateCycleSummary(
  lastPeriodIso: string,
  cycleLengthDays = 28,
  today: Date = getMuscatToday()
): CycleSummary {
  const lmp = parseCivilDate(lastPeriodIso);
  const nextPeriod = addDays(lmp, cycleLengthDays);
  const ovulation = addDays(nextPeriod, -14);
  const fertileStart = addDays(ovulation, -4);
  const fertileEnd = addDays(ovulation, 1);

  const daysSinceStart = differenceInCalendarDays(today, lmp);
  const currentCycleDay = daysSinceStart >= 0 ? (daysSinceStart % cycleLengthDays) + 1 : 0;
  const daysUntilNextPeriod = differenceInCalendarDays(nextPeriod, today);

  return {
    lastPeriodIso: formatCivilDate(lmp),
    nextPeriodIso: formatCivilDate(nextPeriod),
    ovulationIso: formatCivilDate(ovulation),
    fertileStartIso: formatCivilDate(fertileStart),
    fertileEndIso: formatCivilDate(fertileEnd),
    currentCycleDay,
    daysUntilNextPeriod,
  };
}

export function formatHijriDate(date: Date, language: 'ar' | 'en'): string {
  const locale =
    language === 'ar' ? 'ar-OM-u-ca-islamic-umalqura' : 'en-OM-u-ca-islamic-umalqura';
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatGregorianDate(date: Date, language: 'ar' | 'en'): string {
  const locale = language === 'ar' ? 'ar-OM' : 'en-GB';
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
