import wfaBoysRaw from '../../content/who-growth/wfa-boys.json';
import wfaGirlsRaw from '../../content/who-growth/wfa-girls.json';
import lhfaLengthBoysRaw from '../../content/who-growth/lhfa-length-boys.json';
import lhfaLengthGirlsRaw from '../../content/who-growth/lhfa-length-girls.json';
import lhfaHeightBoysRaw from '../../content/who-growth/lhfa-height-boys.json';
import lhfaHeightGirlsRaw from '../../content/who-growth/lhfa-height-girls.json';
import hcfaBoysRaw from '../../content/who-growth/hcfa-boys.json';
import hcfaGirlsRaw from '../../content/who-growth/hcfa-girls.json';
import bfaBoysRaw from '../../content/who-growth/bfa-boys.json';
import bfaGirlsRaw from '../../content/who-growth/bfa-girls.json';
import guidanceRaw from '../../content/who-growth/growth-guidance.json';
import { resolveClinicalDataset } from '../../content/loader';
import type {
  ClinicalEnvelope,
  GrowthGuidanceRule,
  WhoGrowthEnvelope,
  WhoLmsPoint,
} from '../../content/types';
import type { GrowthMeasurementPosition } from '../../db/database';

export type GrowthIndicatorKey =
  | 'wfa'
  | 'lhfa'
  | 'hcfa'
  | 'bfa';

export type ChildSex = 'boy' | 'girl';

export interface GrowthEvaluationResult {
  status: 'ok' | 'out_of_range' | 'bmi_under_24m' | 'unavailable';
  indicator: GrowthIndicatorKey;
  ageMonths: number;
  adjustedValue: number;
  zScore: number;
  percentile: number;
  band: GrowthGuidanceRule['bands'][number] | null;
  positionAdjusted: boolean;
}

const TABLES = {
  wfa: { boy: wfaBoysRaw as WhoGrowthEnvelope, girl: wfaGirlsRaw as WhoGrowthEnvelope },
  lhfaLength: {
    boy: lhfaLengthBoysRaw as WhoGrowthEnvelope,
    girl: lhfaLengthGirlsRaw as WhoGrowthEnvelope,
  },
  lhfaHeight: {
    boy: lhfaHeightBoysRaw as WhoGrowthEnvelope,
    girl: lhfaHeightGirlsRaw as WhoGrowthEnvelope,
  },
  hcfa: { boy: hcfaBoysRaw as WhoGrowthEnvelope, girl: hcfaGirlsRaw as WhoGrowthEnvelope },
  bfa: { boy: bfaBoysRaw as WhoGrowthEnvelope, girl: bfaGirlsRaw as WhoGrowthEnvelope },
};

export function getGrowthGuidance(options?: { isProd?: boolean }): GrowthGuidanceRule | null {
  const resolved = resolveClinicalDataset(
    guidanceRaw as ClinicalEnvelope<GrowthGuidanceRule>,
    options
  );
  return resolved.items[0] ?? null;
}

/**
 * Standard normal CDF using Abramowitz & Stegun 7.1.26 erf approximation (< 1.5e-7 error).
 */
export function zToPercentile(z: number): number {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-x * x);
  const cdf = 0.5 * (1 + sign * y);
  return Number((cdf * 100).toFixed(1));
}

/**
 * Official WHO Child Growth Standards Box-Cox LMS Z-score formula,
 * including WHO |Z| > 3 outer-tail linear adjustment.
 */
export function computeWhoZScore(value: number, l: number, m: number, s: number): number {
  const zInd =
    Math.abs(l) > 1e-9
      ? (Math.pow(value / m, l) - 1) / (l * s)
      : Math.log(value / m) / s;

  if (zInd > 3) {
    const sd3pos = m * Math.pow(1 + l * s * 3, 1 / l);
    const sd2pos = m * Math.pow(1 + l * s * 2, 1 / l);
    const sd23pos = sd3pos - sd2pos;
    return 3 + (value - sd3pos) / sd23pos;
  }

  if (zInd < -3) {
    const sd3neg = m * Math.pow(1 + l * s * -3, 1 / l);
    const sd2neg = m * Math.pow(1 + l * s * -2, 1 / l);
    const sd23neg = sd2neg - sd3neg;
    return -3 + (value - sd3neg) / sd23neg;
  }

  return zInd;
}

export function valueFromWhoZScore(z: number, l: number, m: number, s: number): number {
  if (Math.abs(l) <= 1e-9) {
    return m * Math.exp(s * z);
  }
  return m * Math.pow(1 + l * s * z, 1 / l);
}

export function interpolateLms(
  points: WhoLmsPoint[],
  ageMonths: number
): { L: number; M: number; S: number } | null {
  if (points.length === 0) return null;
  const minM = points[0].month;
  const maxM = points[points.length - 1].month;
  if (ageMonths < minM || ageMonths > maxM) return null;

  const lowerIdx = Math.floor(ageMonths - minM);
  const upperIdx = Math.min(points.length - 1, Math.ceil(ageMonths - minM));
  const p0 = points[lowerIdx];
  const p1 = points[upperIdx];
  if (!p0 || !p1) return null;

  if (lowerIdx === upperIdx) {
    return { L: p0.L, M: p0.M, S: p0.S };
  }
  const frac = ageMonths - p0.month;
  return {
    L: p0.L + (p1.L - p0.L) * frac,
    M: p0.M + (p1.M - p0.M) * frac,
    S: p0.S + (p1.S - p0.S) * frac,
  };
}

export function getWhoCurveSeries(
  indicator: GrowthIndicatorKey,
  sex: ChildSex,
  options?: { isProd?: boolean; lhfaMode?: 'length' | 'height' }
): WhoLmsPoint[] {
  let raw: WhoGrowthEnvelope;
  if (indicator === 'lhfa') {
    raw =
      options?.lhfaMode === 'height'
        ? TABLES.lhfaHeight[sex]
        : TABLES.lhfaLength[sex];
  } else {
    raw = TABLES[indicator][sex];
  }
  const resolved = resolveClinicalDataset(raw, options);
  return resolved.available ? resolved.items : [];
}

export function evaluateWhoGrowth(
  params: {
    indicator: GrowthIndicatorKey;
    sex: ChildSex;
    ageMonths: number;
    value: number;
    measurementPosition?: GrowthMeasurementPosition;
  },
  options?: { isProd?: boolean }
): GrowthEvaluationResult {
  const guidance = getGrowthGuidance(options);
  if (!guidance) {
    return {
      status: 'unavailable',
      indicator: params.indicator,
      ageMonths: params.ageMonths,
      adjustedValue: params.value,
      zScore: 0,
      percentile: 50,
      band: null,
      positionAdjusted: false,
    };
  }

  if (
    !Number.isFinite(params.ageMonths) ||
    params.ageMonths < 0 ||
    params.ageMonths > guidance.whoMaxMonths ||
    !Number.isFinite(params.value) ||
    params.value <= 0
  ) {
    return {
      status: 'out_of_range',
      indicator: params.indicator,
      ageMonths: params.ageMonths,
      adjustedValue: params.value,
      zScore: 0,
      percentile: 50,
      band: null,
      positionAdjusted: false,
    };
  }

  if (params.indicator === 'bfa' && params.ageMonths < guidance.lengthHeightSwitchMonth) {
    return {
      status: 'bmi_under_24m',
      indicator: params.indicator,
      ageMonths: params.ageMonths,
      adjustedValue: params.value,
      zScore: 0,
      percentile: 50,
      band: null,
      positionAdjusted: false,
    };
  }

  let adjustedValue = params.value;
  let positionAdjusted = false;
  let points: WhoLmsPoint[];

  if (params.indicator === 'lhfa') {
    const isUnder24 = params.ageMonths < guidance.lengthHeightSwitchMonth;
    const pos = params.measurementPosition ?? (isUnder24 ? 'recumbent' : 'standing');
    if (isUnder24) {
      points = getWhoCurveSeries('lhfa', params.sex, { ...options, lhfaMode: 'length' });
      if (pos === 'standing') {
        adjustedValue = Number((params.value + guidance.standingRecumbentDiffCm).toFixed(2));
        positionAdjusted = true;
      }
    } else {
      points = getWhoCurveSeries('lhfa', params.sex, { ...options, lhfaMode: 'height' });
      if (pos === 'recumbent') {
        adjustedValue = Number((params.value - guidance.standingRecumbentDiffCm).toFixed(2));
        positionAdjusted = true;
      }
    }
  } else {
    points = getWhoCurveSeries(params.indicator, params.sex, options);
  }

  if (points.length === 0) {
    return {
      status: 'unavailable',
      indicator: params.indicator,
      ageMonths: params.ageMonths,
      adjustedValue,
      zScore: 0,
      percentile: 50,
      band: null,
      positionAdjusted,
    };
  }

  const lms = interpolateLms(points, params.ageMonths);
  if (!lms) {
    return {
      status: 'out_of_range',
      indicator: params.indicator,
      ageMonths: params.ageMonths,
      adjustedValue,
      zScore: 0,
      percentile: 50,
      band: null,
      positionAdjusted,
    };
  }

  const zScore = Number(computeWhoZScore(adjustedValue, lms.L, lms.M, lms.S).toFixed(2));
  const percentile = zToPercentile(zScore);

  const band =
    guidance.bands.find((b) => {
      const minOk = b.minZ === null || zScore >= b.minZ;
      const maxOk = b.maxZ === null || zScore <= b.maxZ;
      return minOk && maxOk;
    }) ?? null;

  return {
    status: 'ok',
    indicator: params.indicator,
    ageMonths: params.ageMonths,
    adjustedValue,
    zScore,
    percentile,
    band,
    positionAdjusted,
  };
}
