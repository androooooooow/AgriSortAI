export type CropType = 'Palay' | 'Corn';
export type PrimaryCropSelection = 'Palay' | 'Corn' | 'Both';
export type StorageCondition = 'Freshly Harvested' | 'Sun-Dried' | 'Stored in Sacks';
export type GradeType = 'Grade A' | 'Grade B' | 'Grade C';
export type ReadyStatus = 'Ready to Sell' | 'Needs Drying' | 'Urgent Action';
export type SyncStatus = 'Synced' | 'Pending Sync';
export type LanguageCode = 'en' | 'tl';
export type TimeframeKey = '7D' | '30D' | '3M';

export interface FarmerUser {
  fullName: string;
  barangay: string;
  primaryCrop: PrimaryCropSelection;
  contact: string;
}

export interface ScanRecord {
  id: string;
  crop: CropType;
  variant: string;
  condition: StorageCondition;
  grade: GradeType;
  confidence: number;
  readyStatus: ReadyStatus;
  verdictEn: string;
  verdictTl: string;
  shelfLifeDays: number;
  shelfLifeRangeEn: string;
  shelfLifeRangeTl: string;
  maxSafeDays: number;
  riskFactorsEn: string[];
  riskFactorsTl: string[];
  minPricePerKg: number;
  maxPricePerKg: number;
  priceEffectiveDate: string;
  scannedAt: string;
  syncStatus: SyncStatus;
  photoAccent: string;
  photoUri?: string;
}

export interface MarketSnapshotItem {
  id: string;
  crop: CropType;
  titleEn: string;
  titleTl: string;
  minPrice: number;
  maxPrice: number;
  trend: string;
  isPositive: boolean;
  effectiveDate: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  tips?: string[];
  priceCard?: {
    label: string;
    range: string;
    date: string;
  };
  timestamp: string;
}

export interface OfflineFaqItem {
  id: string;
  crop: CropType | 'Both';
  questionEn: string;
  questionTl: string;
  answerEn: string;
  answerTl: string;
  tipsEn: string[];
  tipsTl: string[];
}

export type AuthStackParamList = {
  Login: undefined;
  SignUp: undefined;
};

export type RootStackParamList = {
  MainTabs: { screen?: 'HomeTab' | 'AnalyticsTab' | 'ScanTab' | 'ChatTab' } | undefined;
  ScanResult: { scan: ScanRecord; alreadySaved?: boolean };
  ProfileScreen: { initialTab?: 'history' | 'settings' } | undefined;
  StorageHistory: undefined;
};
