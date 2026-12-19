export type CropType = 'Palay' | 'Corn';
export type PalayVariant = 'Dry Palay' | 'Fresh Palay';
export type CornVariant = 'Yellow Corn' | 'White Corn';
export type CropVariant = PalayVariant | CornVariant;
export type GradeType = 'Grade A' | 'Grade B' | 'Grade C';
export type StorageCondition = 'Freshly Harvested' | 'Sun-Dried' | 'Stored in Sacks';
export type SyncStatus = 'Synced' | 'Pending Sync';
export type ReadyStatus = 'Ready to Sell' | 'Needs Drying' | 'Urgent Action';

export interface MarketPriceEntry {
  id: string;
  crop: CropType;
  variant: CropVariant;
  grade: GradeType;
  minPrice: number;
  maxPrice: number;
  market: string;
  effectiveDate: string;
  trendPercent: number;
  notes: string;
}

export interface GradingRule {
  id: string;
  crop: CropType;
  condition: StorageCondition;
  gradeA_Days: string;
  gradeB_Days: string;
  gradeC_Days: string;
  targetMoisture: string;
  readyToSellCriteria: string;
  dryingRecommendation: string;
  spoilageAlertDays: number;
}

export interface FarmerProfile {
  id: string;
  name: string;
  barangay: string;
  municipality: string;
  phone: string;
  primaryCrops: CropType[];
  totalScans: number;
  lastActive: string;
  status: 'Active' | 'Offline Sync Pending';
}

export interface FarmerScanLog {
  id: string;
  farmerId: string;
  farmerName: string;
  barangay: string;
  crop: CropType;
  variant: CropVariant;
  condition: StorageCondition;
  grade: GradeType;
  confidence: number;
  readyStatus: ReadyStatus;
  verdictText: string;
  shelfLifeDays: number;
  shelfLifeLabel: string;
  priceRange: string;
  estimatedKg: number;
  syncStatus: SyncStatus;
  scannedAt: string;
  syncedAt: string;
  riskFactors: string[];
}

export interface OfflineFaqEntry {
  id: string;
  category: 'Drying' | 'Storage' | 'Pricing' | 'Grading';
  crop: CropType | 'Both';
  questionEn: string;
  questionTl: string;
  answerEn: string;
  answerTl: string;
  active: boolean;
  updatedAt: string;
}

export interface MarketAdvisory {
  id: string;
  title: string;
  crop: CropType | 'Both';
  severity: 'info' | 'warning' | 'urgent';
  message: string;
  targetArea: string;
  publishedAt: string;
  active: boolean;
}
