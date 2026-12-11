import feverDosingRaw from '../../content/fever-dosing.json';
import { resolveClinicalDataset } from '../../content/loader';
import type {
  BilingualText,
  ClinicalEnvelope,
  FeverDosingPolicyItem,
  FeverDrugRule,
  FeverProductRule,
} from '../../content/types';
import type { DoseLogRecord } from '../../db/database';

export interface FeverDoseInput {
  ageMonths: number;
  weightKg: number;
  productId: FeverProductRule['id'];
  bottleConfirmed: boolean;
  recentLogs?: DoseLogRecord[];
  now?: Date;
}

export interface EarlyDoseWarning {
  hoursSinceLast: number;
  nextSafeAt: Date;
}

export type FeverDoseResult =
  | {
      status: 'unavailable';
    }
  | {
      status: 'blocked_under_3m';
      alert: FeverDosingPolicyItem['under3MonthsAlert'];
    }
  | {
      status: 'blocked_low_weight';
      alert: FeverDosingPolicyItem['lowWeightAlert'];
    }
  | {
      status: 'blocked_invalid_weight';
    }
  | {
      status: 'blocked_ibuprofen_under_6m';
      alert: FeverDosingPolicyItem['ibuprofenUnder6mAlert'];
      drug: FeverDrugRule;
      product: FeverProductRule;
    }
  | {
      status: 'awaiting_bottle_confirmation';
      drug: FeverDrugRule;
      product: FeverProductRule;
    }
  | {
      status: 'ready';
      drug: FeverDrugRule;
      product: FeverProductRule;
      isRange: boolean;
      calculatedMg: number;
      cappedMg: number;
      isCapped: boolean;
      rawMl: number;
      roundedMl: number;
      deliveredMg: number;
      minRoundedMl: number;
      minDeliveredMg: number;
      max24hMg: number;
      dosesInLast24h: number;
      earlyDoseWarning: EarlyDoseWarning | null;
      max24hReachedWarning: boolean;
      generalSafetyRules: { ar: string[]; en: string[] };
      cautions?: BilingualText;
    };

export function getFeverDosingPolicy(options?: { isProd?: boolean }): {
  available: boolean;
  isDraft: boolean;
  policy: FeverDosingPolicyItem | null;
  source: string;
} {
  const resolved = resolveClinicalDataset(
    feverDosingRaw as ClinicalEnvelope<FeverDosingPolicyItem>,
    options
  );
  return {
    available: resolved.available,
    isDraft: resolved.isDraft,
    policy: resolved.items[0] ?? null,
    source: resolved.metadata.source,
  };
}

function roundDownVolume(
  weightKg: number,
  mgPerKg: number,
  maxSingleDoseMg: number,
  mgPerMl: number,
  step: number
) {
  const calculatedMg = Number((weightKg * mgPerKg).toFixed(2));
  const isCapped = calculatedMg > maxSingleDoseMg;
  const cappedMg = Math.min(calculatedMg, maxSingleDoseMg);
  const rawMl = cappedMg / mgPerMl;
  const stepsCount = Math.floor((rawMl + 1e-9) / step);
  const roundedMl = Number((stepsCount * step).toFixed(1));
  const deliveredMg = Number((roundedMl * mgPerMl).toFixed(1));
  return { calculatedMg, cappedMg, isCapped, rawMl, roundedMl, deliveredMg };
}

export function computeFeverDose(
  input: FeverDoseInput,
  options?: { isProd?: boolean }
): FeverDoseResult {
  const { available, policy } = getFeverDosingPolicy(options);
  if (!available || !policy) {
    return { status: 'unavailable' };
  }

  if (!Number.isFinite(input.ageMonths) || input.ageMonths < 0) {
    return { status: 'blocked_under_3m', alert: policy.under3MonthsAlert };
  }

  if (input.ageMonths < policy.minAgeMonthsAnyDose) {
    return {
      status: 'blocked_under_3m',
      alert: policy.under3MonthsAlert,
    };
  }

  if (!Number.isFinite(input.weightKg) || input.weightKg <= 0 || input.weightKg > policy.maxWeightKg) {
    return { status: 'blocked_invalid_weight' };
  }

  if (input.weightKg < policy.minWeightKg) {
    return {
      status: 'blocked_low_weight',
      alert: policy.lowWeightAlert,
    };
  }

  const product = policy.products.find((p) => p.id === input.productId);
  const drug = product ? policy.drugs.find((d) => d.id === product.drugId) : undefined;
  if (!product || !drug) {
    return { status: 'unavailable' };
  }

  if (drug.id === 'ibuprofen' && input.ageMonths < drug.minAgeMonths) {
    return {
      status: 'blocked_ibuprofen_under_6m',
      alert: policy.ibuprofenUnder6mAlert,
      drug,
      product,
    };
  }

  if (!input.bottleConfirmed) {
    return {
      status: 'awaiting_bottle_confirmation',
      drug,
      product,
    };
  }

  const upper = roundDownVolume(
    input.weightKg,
    drug.mgPerKg,
    drug.maxSingleDoseMg,
    product.mgPerMl,
    product.roundingStepMl
  );

  const hasRangeRule = typeof drug.minMgPerKg === 'number' && drug.minMgPerKg < drug.mgPerKg;
  const lower = hasRangeRule
    ? roundDownVolume(
        input.weightKg,
        drug.minMgPerKg!,
        drug.maxSingleDoseMg,
        product.mgPerMl,
        product.roundingStepMl
      )
    : upper;

  const isRange = lower.roundedMl < upper.roundedMl;

  const max24hMg = Math.min(
    Number((input.weightKg * drug.maxDailyMgPerKg).toFixed(1)),
    drug.maxSingleDoseMg * drug.maxDosesPer24h
  );

  // Check dose logs within the last 24 hours for the same active ingredient
  const now = input.now ?? new Date();
  const cutoffMs = now.getTime() - 24 * 60 * 60 * 1000;
  const sameDrugLast24h = (input.recentLogs ?? [])
    .filter((log) => {
      if (log.drugId !== drug.id) return false;
      const t = new Date(log.loggedAt).getTime();
      return Number.isFinite(t) && t >= cutoffMs && t <= now.getTime();
    })
    .sort((a, b) => new Date(b.loggedAt).getTime() - new Date(a.loggedAt).getTime());

  let earlyDoseWarning: EarlyDoseWarning | null = null;
  if (sameDrugLast24h.length > 0) {
    const lastMs = new Date(sameDrugLast24h[0].loggedAt).getTime();
    const hoursSinceLast = (now.getTime() - lastMs) / (60 * 60 * 1000);
    if (hoursSinceLast < drug.minIntervalHours) {
      earlyDoseWarning = {
        hoursSinceLast: Number(hoursSinceLast.toFixed(1)),
        nextSafeAt: new Date(lastMs + drug.minIntervalHours * 60 * 60 * 1000),
      };
    }
  }

  return {
    status: 'ready',
    drug,
    product,
    isRange,
    calculatedMg: upper.calculatedMg,
    cappedMg: upper.cappedMg,
    isCapped: upper.isCapped,
    rawMl: Number(upper.rawMl.toFixed(2)),
    roundedMl: upper.roundedMl,
    deliveredMg: upper.deliveredMg,
    minRoundedMl: lower.roundedMl,
    minDeliveredMg: lower.deliveredMg,
    max24hMg,
    dosesInLast24h: sameDrugLast24h.length,
    earlyDoseWarning,
    max24hReachedWarning: sameDrugLast24h.length >= drug.maxDosesPer24h,
    generalSafetyRules: policy.generalSafetyRules,
    cautions: drug.cautions,
  };
}
