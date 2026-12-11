import Dexie, { type EntityTable } from 'dexie';

export type ProfileType = 'cycle' | 'pregnancy' | 'child';
export type ProfileStatus = 'active' | 'paused' | 'loss_archived';

export interface BaseProfile {
  id: string;
  type: ProfileType;
  status: ProfileStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CycleProfile extends BaseProfile {
  type: 'cycle';
  nickname?: string;
  lastPeriodDate: string; // YYYY-MM-DD
  averageCycleLength: number;
  tryingToConceive: boolean;
}

export type PregnancyDatingMethod = 'lmp' | 'edd' | 'ivf';

export interface PregnancyProfile extends BaseProfile {
  type: 'pregnancy';
  nickname?: string;
  datingMethod: PregnancyDatingMethod;
  lmpDate?: string; // YYYY-MM-DD
  cycleLengthDays?: number;
  eddDate?: string; // YYYY-MM-DD
  ivfTransferDate?: string; // YYYY-MM-DD
  ivfEmbryoDay?: 3 | 5;
  numberOfBabies: 1 | 2 | 3;
}

export interface ChildProfile extends BaseProfile {
  type: 'child';
  name: string;
  sex: 'boy' | 'girl';
  birthDate: string; // YYYY-MM-DD
  gestationalAgeAtBirthWeeks: number; // default 40
  gestationalAgeAtBirthDays: number; // default 0
  birthWeightG?: number;
  twinGroupId?: string;
}

export type UserProfile = CycleProfile | PregnancyProfile | ChildProfile;

export type AppLanguage = 'ar' | 'en';
export type AppTheme = 'light' | 'dark' | 'system';
export type FontScalePercent = 100 | 115 | 125 | 150;

export interface SettingRow {
  key: string;
  value: unknown;
}

export interface MilestoneCheckRecord {
  id: string;
  profileId: string;
  milestoneId: string;
  checkedAt: string;
}

export interface MomentRecord {
  id: string;
  profileId: string;
  date: string;
  type: string;
  title?: string;
  payload: unknown;
  createdAt: string;
}

export interface PhotoRecord {
  id: string;
  profileId: string;
  stageKey: string;
  mimeType: string;
  blob: Blob;
  caption?: string;
  createdAt: string;
}

export type GrowthMeasurementPosition = 'recumbent' | 'standing';

export interface GrowthMeasurementRecord {
  id: string;
  profileId: string;
  recordedAt: string; // YYYY-MM-DD
  ageDays: number;
  weightKg?: number;
  heightCm?: number;
  headCm?: number;
  measurementPosition: GrowthMeasurementPosition;
  notes?: string;
  createdAt: string;
}

export interface CycleLogRecord {
  id: string;
  profileId: string;
  startDate: string; // YYYY-MM-DD
  cycleLengthDays: number;
  notes?: string;
  createdAt: string;
}

export interface DoseLogRecord {
  id: string;
  profileId: string;
  drugId: 'paracetamol' | 'ibuprofen';
  productId: string;
  weightKg: number;
  doseMg: number;
  doseMl: number;
  loggedAt: string; // ISO datetime
}

export interface LetterReadRecord {
  id: string;
  profileId: string;
  letterKey: string;
  readAt: string;
}

export interface AppSettings {
  language: AppLanguage;
  theme: AppTheme;
  fontScale: FontScalePercent;
  highContrast: boolean;
  reducedMotion: boolean;
  dyslexicFont: boolean;
  largeTargets: boolean;
  speechEnabled: boolean;
  showSplashEveryVisit: boolean;
  splashSound: boolean;
  firstVisitCompleted: boolean;
  activeProfileId: string | null;
}

export const DEFAULT_SETTINGS: AppSettings = {
  language: 'ar',
  theme: 'light',
  fontScale: 100,
  highContrast: false,
  reducedMotion: false,
  dyslexicFont: false,
  largeTargets: false,
  speechEnabled: false,
  showSplashEveryVisit: false,
  splashSound: false,
  firstVisitCompleted: false,
  activeProfileId: null,
};

export class BushraDatabase extends Dexie {
  profiles!: EntityTable<UserProfile, 'id'>;
  settings!: EntityTable<SettingRow, 'key'>;
  milestoneChecks!: EntityTable<MilestoneCheckRecord, 'id'>;
  moments!: EntityTable<MomentRecord, 'id'>;
  photos!: EntityTable<PhotoRecord, 'id'>;
  growthMeasurements!: EntityTable<GrowthMeasurementRecord, 'id'>;
  cycleLogs!: EntityTable<CycleLogRecord, 'id'>;
  doseLogs!: EntityTable<DoseLogRecord, 'id'>;
  letters!: EntityTable<LetterReadRecord, 'id'>;

  constructor(name = 'bushra_db') {
    super(name);
    this.version(1).stores({
      profiles: 'id, type, status, createdAt, updatedAt',
      settings: 'key',
      milestoneChecks: 'id, profileId, milestoneId, checkedAt',
      moments: 'id, profileId, date, type',
      photos: 'id, profileId, stageKey, createdAt',
      growthMeasurements: 'id, profileId, recordedAt, ageDays',
      cycleLogs: 'id, profileId, startDate',
      doseLogs: 'id, profileId, drugId, productId, loggedAt',
      letters: 'id, profileId, letterKey, readAt',
    });
  }
}

export const db = new BushraDatabase();
