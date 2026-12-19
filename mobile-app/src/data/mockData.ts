import {
  CropType,
  MarketSnapshotItem,
  OfflineFaqItem,
  ScanRecord,
  StorageCondition,
  TimeframeKey,
} from '../types';

export const CACHED_PRICE_DATE = 'Dec 19, 2026 · 08:30 AM';

export const MARKET_SNAPSHOTS: MarketSnapshotItem[] = [
  {
    id: 'snap-1',
    crop: 'Palay',
    titleEn: 'Palay (Dry)',
    titleTl: 'Palay (Tuyo)',
    minPrice: 24.5,
    maxPrice: 26.0,
    trend: '+4.2%',
    isPositive: true,
    effectiveDate: 'Dec 19, 2026',
  },
  {
    id: 'snap-2',
    crop: 'Palay',
    titleEn: 'Palay (Fresh)',
    titleTl: 'Palay (Sariwa)',
    minPrice: 19.0,
    maxPrice: 20.5,
    trend: '+3.0%',
    isPositive: true,
    effectiveDate: 'Dec 19, 2026',
  },
  {
    id: 'snap-3',
    crop: 'Corn',
    titleEn: 'Yellow Corn',
    titleTl: 'Dilaw na Mais',
    minPrice: 18.5,
    maxPrice: 20.0,
    trend: '+5.1%',
    isPositive: true,
    effectiveDate: 'Dec 19, 2026',
  },
  {
    id: 'snap-4',
    crop: 'Corn',
    titleEn: 'White Corn',
    titleTl: 'Puting Mais',
    minPrice: 19.5,
    maxPrice: 21.2,
    trend: '+3.4%',
    isPositive: true,
    effectiveDate: 'Dec 19, 2026',
  },
];

export const INITIAL_SCANS: ScanRecord[] = [
  {
    id: 'SCN-891',
    crop: 'Palay',
    variant: 'Dry Palay',
    condition: 'Sun-Dried',
    grade: 'Grade A',
    confidence: 95,
    readyStatus: 'Ready to Sell',
    verdictEn: 'Ready to Sell — Optimal 13.5% moisture cues',
    verdictTl: 'Handa nang Ibenta — Sakto ang 13.5% na pagkatuyo',
    shelfLifeDays: 45,
    shelfLifeRangeEn: '45–60 Days under current storage',
    shelfLifeRangeTl: '45–60 Araw sa kasalukuyang imbakan',
    maxSafeDays: 60,
    riskFactorsEn: [
      'Clean uniform golden hull color',
      'Low moisture & minimal broken grains',
      'Safe for trading or elevated pallet storage',
    ],
    riskFactorsTl: [
      'Malinis at pantay ang gintong kulay ng palay',
      'Mababa ang halumigmig at kaunti ang basag na butil',
      'Ligtas ibenta o itabi sa nakaangat na papag',
    ],
    minPricePerKg: 24.5,
    maxPricePerKg: 26.0,
    priceEffectiveDate: 'Dec 19, 2026',
    scannedAt: 'Dec 19, 2026 · 08:40 AM',
    syncStatus: 'Synced',
    photoAccent: '#C9A24B',
  },
  {
    id: 'SCN-890',
    crop: 'Palay',
    variant: 'Fresh Palay',
    condition: 'Freshly Harvested',
    grade: 'Grade B',
    confidence: 91,
    readyStatus: 'Needs Drying',
    verdictEn: 'Needs 1–2 Days Drying Before Selling',
    verdictTl: 'Kailangan ng 1–2 Araw na Pagpapatuyo Bago Ibenta',
    shelfLifeDays: 3,
    shelfLifeRangeEn: '2–3 Days under current storage',
    shelfLifeRangeTl: '2–3 Araw sa kasalukuyang imbakan',
    maxSafeDays: 14,
    riskFactorsEn: [
      'Elevated moisture cues (~21% fresh paddy)',
      'Heat build-up risk if left in sacks overnight',
      'Sun-dry 3–4 cm thin layer and turn every 2 hours',
    ],
    riskFactorsTl: [
      'Mataas pa ang halumigmig (~21% bagong aning palay)',
      'Maaaring uminit at masira kung isasako nang basa',
      'Ibilad nang manipis (3–4 cm) at haluin tuwing 2 oras',
    ],
    minPricePerKg: 16.8,
    maxPricePerKg: 18.0,
    priceEffectiveDate: 'Dec 19, 2026',
    scannedAt: 'Dec 18, 2026 · 04:15 PM',
    syncStatus: 'Pending Sync',
    photoAccent: '#B79C57',
  },
  {
    id: 'SCN-889',
    crop: 'Corn',
    variant: 'Yellow Corn',
    condition: 'Stored in Sacks',
    grade: 'Grade C',
    confidence: 89,
    readyStatus: 'Urgent Action',
    verdictEn: 'Urgent: Re-dry & Sort Immediately (High Spoilage Risk)',
    verdictTl: 'Agaran: Ibilad at Paghiwalayin Agad (Mataas ang Panganib ng Pagkasira)',
    shelfLifeDays: 2,
    shelfLifeRangeEn: '1–2 Days under current storage',
    shelfLifeRangeTl: '1–2 Araw sa kasalukuyang imbakan',
    maxSafeDays: 14,
    riskFactorsEn: [
      'Discolored kernel tips & surface moisture cues',
      'High sack humidity — early mold & musty odor risk',
      'Separate damp kernels and sun-dry 4–6 hours today',
    ],
    riskFactorsTl: [
      'May pag-itim sa dulo ng butil at halumigmig sa balat',
      'Mataas ang init sa loob ng sako — panganib ng amag',
      'Paghiwalayin ang basang butil at ibilad ng 4–6 oras ngayon',
    ],
    minPricePerKg: 12.5,
    maxPricePerKg: 14.0,
    priceEffectiveDate: 'Dec 19, 2026',
    scannedAt: 'Dec 17, 2026 · 02:25 PM',
    syncStatus: 'Synced',
    photoAccent: '#D49A2A',
  },
  {
    id: 'SCN-888',
    crop: 'Corn',
    variant: 'Yellow Corn',
    condition: 'Sun-Dried',
    grade: 'Grade A',
    confidence: 94,
    readyStatus: 'Ready to Sell',
    verdictEn: 'Ready to Sell — Clean Feed-Mill Grade Quality',
    verdictTl: 'Handa nang Ibenta — Malinis na Pang-Feed Mill Grade A',
    shelfLifeDays: 42,
    shelfLifeRangeEn: '40–50 Days under current storage',
    shelfLifeRangeTl: '40–50 Araw sa kasalukuyang imbakan',
    maxSafeDays: 60,
    riskFactorsEn: [
      'Bright uniform yellow kernels (<=14% moisture)',
      'Very low cracked/broken kernel count',
    ],
    riskFactorsTl: [
      'Matingkad at pantay ang dilaw na butil (<=14% moisture)',
      'Napakakaunti ng basag na butil',
    ],
    minPricePerKg: 18.5,
    maxPricePerKg: 20.0,
    priceEffectiveDate: 'Dec 19, 2026',
    scannedAt: 'Dec 15, 2026 · 10:10 AM',
    syncStatus: 'Synced',
    photoAccent: '#DFAB34',
  },
];

export const ANALYTICS_TRENDS: Record<
  CropType,
  Record<TimeframeKey, { label: string; value: number }[]>
> = {
  Palay: {
    '7D': [
      { label: 'Dec 13', value: 24.1 },
      { label: 'Dec 14', value: 24.3 },
      { label: 'Dec 15', value: 24.5 },
      { label: 'Dec 16', value: 24.8 },
      { label: 'Dec 17', value: 25.0 },
      { label: 'Dec 18', value: 25.2 },
      { label: 'Dec 19', value: 25.4 },
    ],
    '30D': [
      { label: 'Nov 20', value: 23.2 },
      { label: 'Nov 26', value: 23.6 },
      { label: 'Dec 02', value: 24.0 },
      { label: 'Dec 08', value: 24.4 },
      { label: 'Dec 14', value: 24.9 },
      { label: 'Dec 19', value: 25.4 },
    ],
    '3M': [
      { label: 'Oct 01', value: 21.8 },
      { label: 'Oct 18', value: 22.3 },
      { label: 'Nov 03', value: 22.9 },
      { label: 'Nov 19', value: 23.5 },
      { label: 'Dec 05', value: 24.5 },
      { label: 'Dec 19', value: 25.4 },
    ],
  },
  Corn: {
    '7D': [
      { label: 'Dec 13', value: 18.4 },
      { label: 'Dec 14', value: 18.5 },
      { label: 'Dec 15', value: 18.7 },
      { label: 'Dec 16', value: 18.9 },
      { label: 'Dec 17', value: 19.0 },
      { label: 'Dec 18', value: 19.2 },
      { label: 'Dec 19', value: 19.4 },
    ],
    '30D': [
      { label: 'Nov 20', value: 17.5 },
      { label: 'Nov 26', value: 17.9 },
      { label: 'Dec 02', value: 18.2 },
      { label: 'Dec 08', value: 18.6 },
      { label: 'Dec 14', value: 19.0 },
      { label: 'Dec 19', value: 19.4 },
    ],
    '3M': [
      { label: 'Oct 01', value: 16.4 },
      { label: 'Oct 18', value: 16.9 },
      { label: 'Nov 03', value: 17.3 },
      { label: 'Nov 19', value: 17.8 },
      { label: 'Dec 05', value: 18.7 },
      { label: 'Dec 19', value: 19.4 },
    ],
  },
};

export const GRADE_COMPARISON: Record<
  CropType,
  { grade: 'Grade A' | 'Grade B' | 'Grade C'; avg: string; subEn: string; subTl: string }[]
> = {
  Palay: [
    { grade: 'Grade A', avg: '₱25.25', subEn: 'Dry · 13–14%', subTl: 'Tuyo · 13–14%' },
    { grade: 'Grade B', avg: '₱22.25', subEn: 'Needs light dry', subTl: 'Kaunting bilad' },
    { grade: 'Grade C', avg: '₱18.25', subEn: 'High moisture', subTl: 'Basa / may sira' },
  ],
  Corn: [
    { grade: 'Grade A', avg: '₱19.25', subEn: 'Dry · Clean', subTl: 'Tuyo · Malinis' },
    { grade: 'Grade B', avg: '₱16.50', subEn: '15–17% moist', subTl: '15–17% basa' },
    { grade: 'Grade C', avg: '₱13.25', subEn: 'Mold risk', subTl: 'Panganib ng amag' },
  ],
};

export const LOCAL_MARKET_TABLE: Record<
  CropType,
  { market: string; variant: string; range: string; date: string }[]
> = {
  Palay: [
    { market: 'Mangaldan Public Trading Post', variant: 'Dry Palay (A)', range: '₱24.50–₱26.00', date: 'Dec 19' },
    { market: 'San Fabian Millers Coop', variant: 'Dry Palay (A)', range: '₱24.20–₱25.60', date: 'Dec 19' },
    { market: 'Urdaneta Grain Depot', variant: 'Fresh Palay (A)', range: '₱19.00–₱20.50', date: 'Dec 19' },
    { market: 'Mapandan Rice Mill', variant: 'Dry Palay (B)', range: '₱21.50–₱23.00', date: 'Dec 18' },
  ],
  Corn: [
    { market: 'Dagupan Agro-Trading Hub', variant: 'Yellow Corn (A)', range: '₱18.50–₱20.00', date: 'Dec 19' },
    { market: 'Calasiao Agri Market', variant: 'White Corn (A)', range: '₱19.50–₱21.20', date: 'Dec 19' },
    { market: 'Mangaldan Public Trading Post', variant: 'Yellow Corn (B)', range: '₱15.80–₱17.20', date: 'Dec 19' },
    { market: 'Sta. Barbara Feed Depot', variant: 'Yellow Corn (A)', range: '₱18.30–₱19.80', date: 'Dec 18' },
  ],
};

export const AI_MARKET_INSIGHT: Record<CropType, { en: string; tl: string }> = {
  Palay: {
    en: 'Dry Palay prices in Mangaldan & San Fabian rose 4.2% this week. Selling Grade A sun-dried batches now is favorable; drying fresh harvests for 2 sunny days can add +₱5.00/kg.',
    tl: 'Tumaas nang 4.2% ang presyo ng tuyong Palay sa Mangaldan at San Fabian ngayong linggo. Magandang panahon ngayon para ibenta ang Grade A; ang 2 araw na pagpapatuyo ng bagong ani ay maaaring magdagdag ng +₱5.00/kg.',
  },
  Corn: {
    en: 'Feed-mill demand in Dagupan pushed Grade A Yellow Corn up 5.1% this week. Keep shelled corn below 14% moisture before bagging to capture top ₱19–₱20/kg bids.',
    tl: 'Tumaas nang 5.1% ang presyo ng Grade A Dilaw na Mais dahil sa demand ng feed mills sa Dagupan. Siguraduhing nasa 14% pababa ang halumigmig bago isako para makuha ang ₱19–₱20/kg.',
  },
};

export const OFFLINE_FAQS: OfflineFaqItem[] = [
  {
    id: 'faq-1',
    crop: 'Palay',
    questionEn: 'How to properly sun-dry palay for Grade A?',
    questionTl: 'Paano patuyuin ang palay para maging Grade A?',
    answerEn:
      'Spread palay evenly at 3–4 cm thickness on clean tarpaulin or concrete pavement and turn every 2 hours for 2–3 sunny days until grains reach 13–14% moisture.',
    answerTl:
      'Ilatag ang palay nang may kapal na 3–4 cm sa malinis na lona o solar dryer at haluin tuwing 2 oras sa loob ng 2–3 maaraw na araw hanggang umabot sa 13–14% moisture.',
    tipsEn: [
      'Avoid drying above 45°C midday without turning to prevent cracked rice.',
      'Bite-test: crisp snap without bending means close to 14% moisture.',
    ],
    tipsTl: [
      'Huwag pabayaang uminit nang sobra sa tanghali para hindi mabasag ang butil.',
      'Subukan kagatin: kung malutong at hindi yumuyupi, malapit na sa 14% moisture.',
    ],
  },
  {
    id: 'faq-2',
    crop: 'Corn',
    questionEn: 'Why does sacked corn smell musty quickly?',
    questionTl: 'Bakit mabilis mag-amoy ang nakasakong mais?',
    answerEn:
      'Sacked corn develops a musty odor when bagged above 15% moisture or stacked directly on cool concrete floors, trapping heat and triggering mold growth.',
    answerTl:
      'Mabilis mag-amoy ang nakasakong mais kapag isinako nang higit sa 15% ang halumigmig o nakalapag nang direkta sa malamig na semento na nagdudulot ng amag.',
    tipsEn: [
      'Stack sacks on wooden pallets at least 10 cm off the floor.',
      'Open and re-dry any sack that feels warm inside for 4–6 hours.',
    ],
    tipsTl: [
      'Ipatong ang mga sako sa papag o kahoy nang may 10 cm na agwat sa sahig.',
      'Buksan at ibilad agad ng 4–6 oras ang sakong mainit sa loob.',
    ],
  },
  {
    id: 'faq-3',
    crop: 'Corn',
    questionEn: 'When is the best time to sell Yellow Corn?',
    questionTl: 'Kailan pinakamainam ibenta ang dilaw na mais?',
    answerEn:
      'Feed mills in Dagupan and Sta. Barbara pay peak rates (₱18.50–₱20.00/kg) when shelled yellow corn is fully sun-dried to 13–14% moisture and free of discolored kernels.',
    answerTl:
      'Nagbabayad ng mataas ang mga feed mill sa Dagupan at Sta. Barbara (₱18.50–₱20.00/kg) kapag tuyong-tuyo na sa 13–14% moisture at walang amag ang dilaw na mais.',
    tipsEn: [
      'Compare Mangaldan and Dagupan trading posts before hauling.',
      'Sell Grade C or high-moisture batches early if rain prevents drying.',
    ],
    tipsTl: [
      'Ikumpara ang presyo sa Mangaldan at Dagupan bago mag-deliver.',
      'Ibenta agad o ibilad ang Grade C kung umuulan para hindi mabulok.',
    ],
  },
  {
    id: 'faq-4',
    crop: 'Both',
    questionEn: 'How long can sun-dried grains stay in storage?',
    questionTl: 'Gaano katagal pwedeng itabi ang tuyong palay o mais?',
    answerEn:
      'Grade A sun-dried Palay and Corn (13–14% moisture) can safely last 45–60 days in clean, dry, elevated sacks. Check weekly for warmth or insects.',
    answerTl:
      'Ang Grade A na tuyong Palay at Mais (13–14% moisture) ay ligtas na maitatabi ng 45–60 araw sa malinis at tuyong sako sa ibabaw ng papag. Suriin linggo-linggo.',
    tipsEn: [
      'Keep storage area ventilated and away from leaking walls.',
      'Re-scan stored batches every 2 weeks to monitor shelf-life.',
    ],
    tipsTl: [
      'Panatilihing mahangin at tuyo ang bodega o imbakan.',
      'I-scan muli kada 2 linggo para masubaybayan ang kondisyon ng ani.',
    ],
  },
];

export const QUICK_PROMPTS = [
  'Paano patuyuin ang palay?',
  'Best time to sell yellow corn?',
  'Bakit mabilis mag-amoy ang nakasakong mais?',
  'Dry Palay price in Mangaldan today?',
];

export function generateSimulatedScan(
  crop: CropType,
  condition: StorageCondition,
  isOffline: boolean,
  photoUri?: string
): ScanRecord {
  const id = `SCN-${Math.floor(900 + Math.random() * 99)}`;
  const nowLabel = 'Dec 19, 2026 · Just now';

  if (crop === 'Palay' && condition === 'Sun-Dried') {
    return {
      id,
      crop,
      variant: 'Dry Palay',
      condition,
      grade: 'Grade A',
      confidence: 96,
      readyStatus: 'Ready to Sell',
      verdictEn: 'Ready to Sell — Clean, Dry Grade A Palay',
      verdictTl: 'Handa nang Ibenta — Malinis at Tuyong Grade A Palay',
      shelfLifeDays: 50,
      shelfLifeRangeEn: '45–60 Days under current storage',
      shelfLifeRangeTl: '45–60 Araw sa kasalukuyang imbakan',
      maxSafeDays: 60,
      riskFactorsEn: [
        'Low moisture cue (~13.5%), ideal for milling',
        'Uniform bright golden hull color',
        'Very low discoloration and chaff',
      ],
      riskFactorsTl: [
        'Mababang halumigmig (~13.5%), sakto sa kiskisan',
        'Pantay ang gintong kulay ng palay',
        'Napakakaunti ng dumi at basag na butil',
      ],
      minPricePerKg: 24.5,
      maxPricePerKg: 26.0,
      priceEffectiveDate: 'Dec 19, 2026',
      scannedAt: nowLabel,
      syncStatus: isOffline ? 'Pending Sync' : 'Synced',
      photoAccent: '#C9A24B',
      photoUri,
    };
  }

  if (crop === 'Palay' && condition === 'Freshly Harvested') {
    return {
      id,
      crop,
      variant: 'Fresh Palay',
      condition,
      grade: 'Grade B',
      confidence: 92,
      readyStatus: 'Needs Drying',
      verdictEn: 'Needs 1–2 Days Drying Before Selling',
      verdictTl: 'Kailangan ng 1–2 Araw na Pagpapatuyo Bago Ibenta',
      shelfLifeDays: 4,
      shelfLifeRangeEn: '3–5 Days under current storage',
      shelfLifeRangeTl: '3–5 Araw sa kasalukuyang imbakan',
      maxSafeDays: 14,
      riskFactorsEn: [
        'High fresh-harvest moisture cue (~21%)',
        'Risk of yellowing/fermentation if left bagged',
        'Sun-drying to 14% can boost price by +₱5/kg',
      ],
      riskFactorsTl: [
        'Mataas ang halumigmig ng bagong ani (~21%)',
        'May panganib ng paninilaw kung mananatiling nakasako',
        'Ang pagpapatuyo hanggang 14% ay maaaring magdagdag ng +₱5/kg',
      ],
      minPricePerKg: 19.0,
      maxPricePerKg: 20.5,
      priceEffectiveDate: 'Dec 19, 2026',
      scannedAt: nowLabel,
      syncStatus: isOffline ? 'Pending Sync' : 'Synced',
      photoAccent: '#B59B52',
      photoUri,
    };
  }

  if (crop === 'Palay' && condition === 'Stored in Sacks') {
    return {
      id,
      crop,
      variant: 'Dry Palay',
      condition,
      grade: 'Grade B',
      confidence: 89,
      readyStatus: 'Needs Drying',
      verdictEn: 'Needs 1 Day Re-Drying to Preserve Grade',
      verdictTl: 'Kailangan ng 1 Araw na Muling Pagbibilad',
      shelfLifeDays: 10,
      shelfLifeRangeEn: '8–12 Days under current storage',
      shelfLifeRangeTl: '8–12 Araw sa kasalukuyang imbakan',
      maxSafeDays: 30,
      riskFactorsEn: [
        'Moderate moisture cues detected (~15.5%)',
        'Check lower sacks for floor dampness',
        'Turn and air-dry for 4 hours before selling',
      ],
      riskFactorsTl: [
        'Katamtamang halumigmig ang napansin (~15.5%)',
        'Suriin ang ilalim ng sako laban sa dampi ng sahig',
        'Ibilad nang 4 na oras bago dalhin sa buyer',
      ],
      minPricePerKg: 21.5,
      maxPricePerKg: 23.0,
      priceEffectiveDate: 'Dec 19, 2026',
      scannedAt: nowLabel,
      syncStatus: isOffline ? 'Pending Sync' : 'Synced',
      photoAccent: '#BFA054',
      photoUri,
    };
  }

  if (crop === 'Corn' && condition === 'Sun-Dried') {
    return {
      id,
      crop,
      variant: 'Yellow Corn',
      condition,
      grade: 'Grade A',
      confidence: 94,
      readyStatus: 'Ready to Sell',
      verdictEn: 'Ready to Sell — Premium Dry Yellow Corn',
      verdictTl: 'Handa nang Ibenta — Mataas na Kalidad na Dilaw na Mais',
      shelfLifeDays: 45,
      shelfLifeRangeEn: '40–60 Days under current storage',
      shelfLifeRangeTl: '40–60 Araw sa kasalukuyang imbakan',
      maxSafeDays: 60,
      riskFactorsEn: [
        'Clean uniform yellow kernels (<=14% moisture)',
        'No visible mold or weevil damage',
        'Eligible for top Dagupan feed-mill rates',
      ],
      riskFactorsTl: [
        'Malinis at pantay ang dilaw na butil (<=14% moisture)',
        'Walang bakas ng amag o bukbok',
        'Pasok sa mataas na presyo ng feed mills sa Dagupan',
      ],
      minPricePerKg: 18.5,
      maxPricePerKg: 20.0,
      priceEffectiveDate: 'Dec 19, 2026',
      scannedAt: nowLabel,
      syncStatus: isOffline ? 'Pending Sync' : 'Synced',
      photoAccent: '#E2AC30',
      photoUri,
    };
  }

  if (crop === 'Corn' && condition === 'Freshly Harvested') {
    return {
      id,
      crop,
      variant: 'Yellow Corn',
      condition,
      grade: 'Grade B',
      confidence: 90,
      readyStatus: 'Needs Drying',
      verdictEn: 'Needs 2–3 Days Sun-Drying Before Bagging',
      verdictTl: 'Kailangan ng 2–3 Araw na Pagpapatuyo Bago Isako',
      shelfLifeDays: 3,
      shelfLifeRangeEn: '2–3 Days under current storage',
      shelfLifeRangeTl: '2–3 Araw sa kasalukuyang imbakan',
      maxSafeDays: 14,
      riskFactorsEn: [
        'High fresh kernel moisture (~24%)',
        'Rapid mold & aflatoxin risk if sealed damp',
        'Shell and spread thinly under sun today',
      ],
      riskFactorsTl: [
        'Mataas ang halumigmig ng bagong aning mais (~24%)',
        'Mabilis magka-amag kung isasako nang basa',
        'Himayin at ibilad nang manipis ngayong araw',
      ],
      minPricePerKg: 15.8,
      maxPricePerKg: 17.2,
      priceEffectiveDate: 'Dec 19, 2026',
      scannedAt: nowLabel,
      syncStatus: isOffline ? 'Pending Sync' : 'Synced',
      photoAccent: '#D89E28',
      photoUri,
    };
  }

  // Corn + Stored in Sacks -> Grade C spoilage demonstration
  return {
    id,
    crop: 'Corn',
    variant: 'Yellow Corn',
    condition: 'Stored in Sacks',
    grade: 'Grade C',
    confidence: 88,
    readyStatus: 'Urgent Action',
    verdictEn: 'Urgent: High Spoilage Risk — Re-Dry & Sort Today',
    verdictTl: 'Agaran: Mataas ang Panganib ng Pagkasira — Ibilad Ngayon',
    shelfLifeDays: 2,
    shelfLifeRangeEn: '1–2 Days under current storage',
    shelfLifeRangeTl: '1–2 Araw sa kasalukuyang imbakan',
    maxSafeDays: 14,
    riskFactorsEn: [
      'Discoloration cues & elevated sack humidity',
      'Early mold risk detected on outer kernel tips',
      'Separate affected kernels and sun-dry 4–6 hours',
    ],
    riskFactorsTl: [
      'May pangingitim at mataas na halumigmig sa sako',
      'Napansin ang maagang senyales ng amag sa butil',
      'Ihiwalay ang may sira at ibilad nang 4–6 oras',
    ],
    minPricePerKg: 12.5,
    maxPricePerKg: 14.0,
    priceEffectiveDate: 'Dec 19, 2026',
    scannedAt: nowLabel,
    syncStatus: isOffline ? 'Pending Sync' : 'Synced',
    photoAccent: '#C5862A',
    photoUri,
  };
}
