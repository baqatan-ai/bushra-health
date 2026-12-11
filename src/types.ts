/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface HealthCenter {
  id: string;
  name: string;
  nameEn?: string;
  city: 'Muscat' | 'Salalah' | 'Sohar' | 'Nizwa' | 'Sur' | 'All';
  address: string;
  addressEn?: string;
  phone: string;
  workingHours: string;
  workingHoursEn?: string;
  isCertified: boolean;
}

export interface PremaritalChecklist {
  id: string;
  taskAr: string;
  taskEn?: string;
  requiredFor: 'both' | 'husband' | 'wife';
  isDone: boolean;
}

export interface CycleInput {
  lastPeriodDate: string; // ISO format
  cycleLengthDays: number;
}

export interface OvulationResult {
  nextPeriodDate: string;
  fertileStart: string;
  fertileEnd: string;
  ovulationDate: string;
  pregnancyTestDate: string;
}

export interface ConsultationQuestion {
  id: string;
  text: string;
  category: 'premarital' | 'planning' | 'pregnancy' | 'general' | 'mental';
  isPrivate: boolean;
  createdAt: string;
  status: 'answered' | 'pending';
  answerText?: string;
}

export interface PregnancyWeekData {
  week: number;
  trimester: 1 | 2 | 3;
  babySizeAr: string;
  babySizeEn?: string;
  babySizeComparisonAr: string; // e.g., "حبة العدس", "حبة الموز"
  babySizeComparisonEn?: string;
  babyWeight: string;
  babyLength: string;
  motherChangesAr: string;
  motherChangesEn?: string;
  importantTipsAr: string[];
  importantTipsEn?: string[];
}

export interface HospitalBagItem {
  id: string;
  itemAr: string;
  itemEn?: string;
  category: 'mother' | 'baby' | 'partner';
  isPacked: boolean;
}

export interface BreastfeedingSession {
  id: string;
  date: string;
  startTime: string;
  side: 'right' | 'left' | 'both';
  durationMinutes: number;
  notes?: string;
}

export interface CommonBreastfeedingIssue {
  id: string;
  problemAr: string;
  problemEn?: string;
  solutionsAr: string[];
  solutionsEn?: string[];
  symptomsAr: string[];
  symptomsEn?: string[];
}

export interface WeaningRecipe {
  id: string;
  titleAr: string;
  titleEn?: string;
  ageRangeAr: string; // "4-6 أشهر"
  ageRangeEn?: string;
  ingredientsAr: string[];
  ingredientsEn?: string[];
  stepsAr: string[];
  stepsEn?: string[];
  prepTimeAr: string;
  prepTimeEn?: string;
}

export interface WeaningJournalEntry {
  id: string;
  foodNameAr: string;
  foodNameEn?: string;
  date: string;
  babyReaction: 'love' | 'neutral' | 'dislike' | 'allergy';
  symptomsAr?: string;
  symptomsEn?: string;
}

export interface VaccineItem {
  id: string;
  nameAr: string;
  nameEn?: string;
  diseasesAr: string;
  diseasesEn?: string;
  ageStageAr: string;
  ageStageEn?: string;
  ageMonths: number;
  isCompulsory: boolean;
  notesAr: string;
  notesEn?: string;
}

export interface ChildGrowthEntry {
  id: string;
  childName: string;
  gender: 'boy' | 'girl';
  ageMonths: number;
  weightKg: number;
  heightCm: number;
  recordedAt: string;
}

export interface GrowthPercentiles {
  weightPercentile: number;
  heightPercentile: number;
  statusTextAr: string;
  statusTextEn?: string;
}
