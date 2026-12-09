// Synthetic data for the fleet underwriting agent prototype.
// Every company, vehicle, chassis number and figure here is invented for illustration.

export type Category = 'Sedan' | 'SUV' | 'Pickup' | 'Light van' | 'Light truck' | 'Heavy truck';

export type VehicleRow = {
  unit: string;
  raw: string; // the make/model text as it arrived in the broker's schedule
  make: string;
  model: string;
  year: number;
  category: Category;
  chassis: string;
  declaredValue: number; // SAR
  marketValue: number; // SAR, from a valuation source
  extractionConfidence: number; // 0..1
  registryMatch: boolean;
  /** A low-confidence read that a registry lookup has since confirmed */
  verified: boolean;
};

export type LossYear = { year: string; premium: number; claims: number; largestClaim: number };

export type Gate = { name: string; pass: boolean; note?: string };
export type Trigger = { name: string; fired: boolean; note?: string };

export type Scenario = {
  id: 'new-business' | 'leasing-addition' | 'renewal';
  label: string;
  account: string;
  summary: string;
  transaction: 'New business' | 'Mid-term addition' | 'Renewal';
  fleetSize: number;
  rows: VehicleRow[];
  lossHistory?: LossYear[];
  agreedTerms?: string; // for mid-term additions
  remainingMonths?: number;
  gates: Gate[];
  triggers: Trigger[];
  confidence: { score: number; agreement: number; dataQuality: number; precedent: number };
};

/** Illustrative annual rates as a share of insured value. Not real tariffs. */
export const BASE_RATES: Record<Category, number | null> = {
  Sedan: 0.022,
  SUV: 0.024,
  Pickup: 0.026,
  'Light van': 0.028,
  'Light truck': 0.031,
  'Heavy truck': null, // outside appetite: always referred
};

export const AUTHORITY = {
  maxVehicles: 150,
  maxSingleValue: 400_000,
  maxLossRatio: 0.65,
  experienceRatingFrom: 25, // fleets at or above this size are experience rated
  boundaryBand: 3, // vehicles either side of the threshold count as a boundary zone
  targetLossRatio: 0.6,
  valueTolerance: 0.25, // declared value may differ from market by up to 25%
  minPremiumPerVehicle: 1_500,
};

const v = (
  unit: string,
  raw: string,
  make: string,
  model: string,
  year: number,
  category: Category,
  chassis: string,
  declaredValue: number,
  marketValue: number,
  extractionConfidence = 0.97,
  registryMatch = true,
  verified = true,
): VehicleRow => ({ unit, raw, make, model, year, category, chassis, declaredValue, marketValue, extractionConfidence, registryMatch, verified });

export const SCENARIOS: Scenario[] = [
  {
    id: 'new-business',
    label: 'New business: delivery fleet',
    account: 'Sample Account A · Courier and delivery fleet (fictional)',
    summary: 'A broker sends a 48-vehicle schedule for a new client. Mostly clean data, steady loss history.',
    transaction: 'New business',
    fleetSize: 48,
    rows: [
      v('A-01', 'TOYOTA HILUX D/CAB 2023', 'Toyota', 'Hilux', 2023, 'Pickup', 'SYN1HLX23A0000101', 115_000, 112_000),
      v('A-02', 'Toyota Hiace 2022 (bus/van)', 'Toyota', 'Hiace', 2022, 'Light van', 'SYN1HIA22A0000102', 140_000, 136_000),
      v('A-03', 'هيونداي H-1  2021', 'Hyundai', 'H-1', 2021, 'Light van', 'SYN1HYH21A0000103', 105_000, 98_000, 0.72),
      v('A-04', 'NISSAN SUNNY-2024', 'Nissan', 'Sunny', 2024, 'Sedan', 'SYN1NSU24A0000104', 68_000, 69_500),
      v('A-05', 'Isuzu NPR 2022', 'Isuzu', 'NPR', 2022, 'Light truck', 'SYN1ISN22A0000105', 160_000, 152_000),
      v('A-06', 'COROLLA 2023 1.6', 'Toyota', 'Corolla', 2023, 'Sedan', 'SYN1TCO23A0000106', 82_000, 84_000),
      v('A-07', 'Mitsubishi L200 / 2021', 'Mitsubishi', 'L200', 2021, 'Pickup', 'SYN1ML221A0000107', 88_000, 83_000),
      v('A-08', 'FORD TRANSIT 2023', 'Ford', 'Transit', 2023, 'Light van', 'SYN1FTR23A0000108', 150_000, 147_000),
    ],
    lossHistory: [
      { year: 'Year 1', premium: 410_000, claims: 213_000, largestClaim: 41_000 },
      { year: 'Year 2', premium: 432_000, claims: 238_000, largestClaim: 52_000 },
      { year: 'Year 3', premium: 455_000, claims: 246_000, largestClaim: 47_000 },
    ],
    gates: [
      { name: 'Customer eligibility and sanctions screening', pass: true },
      { name: 'Valid registration for every vehicle', pass: true, note: 'Row A-03 read with low confidence, confirmed against the registry' },
      { name: 'Rate plan compliance', pass: true },
      { name: 'Financier recorded as loss payee where financed', pass: true, note: 'No financed vehicles declared' },
      { name: 'Complete schedule', pass: true },
    ],
    triggers: [
      { name: 'Adverse outcome (decline, loading, restrictive terms)', fired: false },
      { name: 'Complex account or request to deviate from rates', fired: false },
      { name: 'Data problems (duplicates, values, registry conflicts)', fired: false },
      { name: 'Specialist agents disagree', fired: false },
      { name: 'Large loss or sharp change in claims frequency', fired: false },
      { name: 'Low-confidence fields not yet verified', fired: false, note: 'One field verified by registry lookup' },
    ],
    confidence: { score: 0.93, agreement: 0.96, dataQuality: 0.9, precedent: 0.92 },
  },
  {
    id: 'leasing-addition',
    label: 'Leasing: mid-term addition',
    account: 'Sample Account B · Vehicle leasing company (fictional)',
    summary: 'A leasing client adds five standard vehicles mid-term. Rates per category were agreed at inception.',
    transaction: 'Mid-term addition',
    fleetSize: 312,
    agreedTerms: 'Rates per category agreed at inception; standard vehicles up to SAR 250,000 each may be added within these terms.',
    remainingMonths: 7,
    rows: [
      v('B-311', 'Hyundai Elantra 2025', 'Hyundai', 'Elantra', 2025, 'Sedan', 'SYN2HEL25B0000311', 92_000, 93_000),
      v('B-312', 'Hyundai Elantra 2025', 'Hyundai', 'Elantra', 2025, 'Sedan', 'SYN2HEL25B0000312', 92_000, 93_000),
      v('B-313', 'Toyota RAV4 2025', 'Toyota', 'RAV4', 2025, 'SUV', 'SYN2TRV25B0000313', 138_000, 141_000),
      v('B-314', 'Kia Sportage 2025', 'Kia', 'Sportage', 2025, 'SUV', 'SYN2KSP25B0000314', 121_000, 119_000),
      v('B-315', 'Toyota Camry 2025', 'Toyota', 'Camry', 2025, 'Sedan', 'SYN2TCA25B0000315', 118_000, 120_000),
    ],
    gates: [
      { name: 'Customer eligibility and sanctions screening', pass: true },
      { name: 'Valid registration for every vehicle', pass: true },
      { name: 'Rate plan compliance', pass: true, note: 'Inception rates applied' },
      { name: 'Financier recorded as loss payee where financed', pass: true, note: 'Leasing company recorded on all five' },
      { name: 'Complete schedule', pass: true },
    ],
    triggers: [
      { name: 'Adverse outcome (decline, loading, restrictive terms)', fired: false },
      { name: 'Complex account or request to deviate from rates', fired: false },
      { name: 'Data problems (duplicates, values, registry conflicts)', fired: false },
      { name: 'Specialist agents disagree', fired: false },
      { name: 'Large loss or sharp change in claims frequency', fired: false, note: 'Not assessed for mid-term additions' },
      { name: 'Low-confidence fields not yet verified', fired: false },
    ],
    confidence: { score: 0.97, agreement: 0.99, dataQuality: 0.97, precedent: 0.95 },
  },
  {
    id: 'renewal',
    label: 'Renewal: problem fleet',
    account: 'Sample Account C · Construction contractor fleet (fictional)',
    summary: 'A 120-vehicle renewal with messy data and one large loss in the latest year.',
    transaction: 'Renewal',
    fleetSize: 120,
    rows: [
      v('C-014', 'TOYOTA HILUX 2022', 'Toyota', 'Hilux', 2022, 'Pickup', 'SYN3HLX22C0000014', 104_000, 101_000),
      v('C-015', 'Toyota Hilux 2022', 'Toyota', 'Hilux', 2022, 'Pickup', 'SYN3HLX22C0000014', 104_000, 101_000),
      v('C-027', 'Hilux 2019 GL', 'Toyota', 'Hilux', 2019, 'Pickup', 'SYN3HLX19C0000027', 380_000, 76_000),
      v('C-041', 'MERCEDES ACTROS 2020 TRACTOR', 'Mercedes-Benz', 'Actros', 2020, 'Heavy truck', 'SYN3MAC20C0000041', 390_000, 372_000),
      v('C-058', 'Nissan Patrol 2023', 'Nissan', 'Patrol', 2021, 'SUV', 'SYN3NPA21C0000058', 245_000, 238_000, 0.95, false),
      v('C-066', 'Isuzu D-Max 2024', 'Isuzu', 'D-Max', 2024, 'Pickup', 'SYN3IDM24C0000066', 96_000, 97_000),
      v('C-072', 'Toyota Land Cruiser 2023', 'Toyota', 'Land Cruiser', 2023, 'SUV', 'SYN3TLC23C0000072', 330_000, 322_000),
      v('C-090', 'Ford Ranger 2022', 'Ford', 'Ranger', 2022, 'Pickup', 'SYN3FRA22C0000090', 92_000, 88_000, 0.68, true, false),
    ],
    lossHistory: [
      { year: 'Year 1', premium: 1_020_000, claims: 590_000, largestClaim: 88_000 },
      { year: 'Year 2', premium: 1_065_000, claims: 650_000, largestClaim: 97_000 },
      { year: 'Year 3', premium: 1_110_000, claims: 1_243_000, largestClaim: 640_000 },
    ],
    gates: [
      { name: 'Customer eligibility and sanctions screening', pass: true },
      { name: 'Valid registration for every vehicle', pass: false, note: 'C-058: registry shows model year 2021; schedule text says 2023' },
      { name: 'Rate plan compliance', pass: true },
      { name: 'Financier recorded as loss payee where financed', pass: true },
      { name: 'Complete schedule', pass: false, note: 'C-014 and C-015 share one chassis number' },
    ],
    triggers: [
      { name: 'Adverse outcome (decline, loading, restrictive terms)', fired: true, note: 'Loss ratio points to a loading at renewal' },
      { name: 'Complex account or request to deviate from rates', fired: true, note: 'Heavy truck outside appetite' },
      { name: 'Data problems (duplicates, values, registry conflicts)', fired: true, note: 'Duplicate chassis, value 5× market, model-year conflict' },
      { name: 'Specialist agents disagree', fired: false },
      { name: 'Large loss or sharp change in claims frequency', fired: true, note: 'SAR 640,000 single loss in Year 3' },
      { name: 'Low-confidence fields not yet verified', fired: true, note: 'C-090 read with low confidence' },
    ],
    confidence: { score: 0.58, agreement: 0.81, dataQuality: 0.46, precedent: 0.52 },
  },
];

export const sar = (n: number) => `SAR ${Math.round(n).toLocaleString('en-US')}`;
export const pct = (n: number) => `${Math.round(n * 100)}%`;
