export type ApprovalStatus = 'draft' | 'approved';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface ClinicalEnvelope<
  TItem,
  TMeta = Record<string, unknown>,
> {
  id: string;
  source: string;
  sourceVersion: string;
  reviewedBy: string | null;
  reviewDate: string | null;
  status: ApprovalStatus;
  meta?: TMeta;
  items: TItem[];
}

export interface FeverDrugRule {
  id: 'paracetamol' | 'ibuprofen';
  name: BilingualText;
  minMgPerKg?: number;
  mgPerKg: number;
  minIntervalHours: number;
  recommendedIntervalText: BilingualText;
  maxDosesPer24h: number;
  maxDailyMgPerKg: number;
  maxSingleDoseMg: number;
  minAgeMonths: number;
  cautions?: BilingualText;
  status: ApprovalStatus;
}

export interface FeverProductRule {
  id:
    | 'paracetamol-120-5'
    | 'paracetamol-250-5'
    | 'paracetamol-100-1'
    | 'ibuprofen-100-5';
  drugId: 'paracetamol' | 'ibuprofen';
  form: 'syrup' | 'drops';
  name: BilingualText;
  strengthLabel: string;
  mgPerMl: number;
  roundingStepMl: number;
  syringeMaxMl: number;
  bottleCheckPrompt: BilingualText;
  status: ApprovalStatus;
}

export interface FeverDosingPolicyItem {
  id: string;
  minAgeMonthsAnyDose: number;
  minWeightKg: number;
  maxWeightKg: number;
  under3MonthsAlert: {
    title: BilingualText;
    body: BilingualText;
    actionLabel: BilingualText;
    helplineNumber: string;
  };
  lowWeightAlert: {
    title: BilingualText;
    body: BilingualText;
  };
  ibuprofenUnder6mAlert: {
    title: BilingualText;
    body: BilingualText;
  };
  generalSafetyRules: {
    ar: string[];
    en: string[];
  };
  drugs: FeverDrugRule[];
  products: FeverProductRule[];
  status: ApprovalStatus;
}

export interface WhoLmsPoint {
  month: number;
  L: number;
  M: number;
  S: number;
  status: ApprovalStatus;
}

export interface WhoGrowthDatasetMeta {
  indicator:
    | 'weight-for-age'
    | 'length-for-age'
    | 'height-for-age'
    | 'head-circumference-for-age'
    | 'bmi-for-age';
  sex: 'boy' | 'girl';
  measure: 'weight_kg' | 'length_cm' | 'height_cm' | 'head_cm' | 'bmi';
  minMonth: number;
  maxMonth: number;
}

export interface WhoGrowthEnvelope extends ClinicalEnvelope<WhoLmsPoint, WhoGrowthDatasetMeta> {
  meta: WhoGrowthDatasetMeta;
}

export interface GrowthGuidanceRule {
  id: string;
  lengthHeightSwitchMonth: number;
  standingRecumbentDiffCm: number;
  pretermThresholdWeeks: number;
  correctedAgeMaxMonths: number;
  whoMaxMonths: number;
  bands: Array<{
    id: string;
    minZ: number | null;
    maxZ: number | null;
    tone: 'calm' | 'caution';
    title: BilingualText;
    body: BilingualText;
  }>;
  status: ApprovalStatus;
}

export interface SupportContactItem {
  id: string;
  phone: string;
  urgent: boolean;
  title: BilingualText;
  description: BilingualText;
  actionLabel: BilingualText;
  status: ApprovalStatus;
}

export type AskFlowEndpoint =
  | {
      kind: 'advice';
      title: BilingualText;
      body: BilingualText;
      route?: string;
      routeLabel?: BilingualText;
    }
  | {
      kind: 'tool_link';
      title: BilingualText;
      body: BilingualText;
      route: string;
      routeLabel: BilingualText;
    }
  | {
      kind: 'emergency';
      title: BilingualText;
      body: BilingualText;
      phone: string;
      actionLabel: BilingualText;
    };

export interface AskFlowOption {
  id: string;
  label: BilingualText;
  nextNodeId?: string;
  endpoint?: AskFlowEndpoint;
}

export interface AskFlowNode {
  id: string;
  question: BilingualText;
  options: AskFlowOption[];
}

export interface AskFlowItem {
  id: string;
  stageTag: 'all' | 'cycle' | 'pregnancy' | 'child';
  title: BilingualText;
  subtitle: BilingualText;
  startNodeId: string;
  nodes: AskFlowNode[];
  status: ApprovalStatus;
  notes?: string;
}

