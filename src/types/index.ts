export type VerificationStatus = 'verified' | 'demonstration' | 'unverified';

export type VehicleCategory = 'Electric Car' | 'Electric Scooter' | 'Electric Motorcycle';

export interface Vehicle {
  id: string;
  manufacturer: string;
  model: string;
  variant?: string;
  category: VehicleCategory;
  image: string;
  exShowroomPriceInr: number | null;
  batteryCapacityKwh: number | null;
  batteryChemistry: string | null;
  claimedRangeKm: number | null;
  realWorldRangeEstKm: number | null;
  chargingTimeAc: string | null;
  chargingTimeDc: string | null;
  connectorType: string | null;
  motorPowerKw: number | null;
  topSpeedKmh: number | null;
  vehicleWarranty: string | null;
  batteryWarranty: string | null;
  specs: Record<string, string | number | null>;
  sourceUrl: string;
  sourceName: string;
  lastUpdated: string;
  verificationStatus: VerificationStatus;
}

export interface Manufacturer {
  id: string;
  name: string;
  country: string;
  categories: VehicleCategory[];
  headquartersIndia: string;
  website: string;
  verificationStatus: VerificationStatus;
}

export interface RegistrationRecord {
  id: string;
  year: number;
  month: number; // 1-12
  state: string;
  category: '2W' | '3W' | '4W' | 'Bus';
  manufacturer: string;
  registrations: number;
  source: string;
  reportingPeriod: string;
  lastUpdated: string;
  verificationStatus: VerificationStatus;
}

export interface ChargingStation {
  id: string;
  name: string;
  operator: string;
  address: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  connectorTypes: string[];
  capacityKw: number;
  source: string;
  lastUpdated: string;
  availabilityStatus?: 'Available' | 'Occupied' | 'Unknown';
  verificationStatus: VerificationStatus;
}

export interface BatteryTechnology {
  id: string;
  name: string;
  shortName: string;
  cathodeMaterial: string;
  energyDensityWhKg: string;
  cycleLife: string;
  thermalStability: string;
  costProfile: string;
  safetyProfile: string;
  typicalApplications: string[];
  indianMarketAdoption: string;
  source: string;
  lastUpdated: string;
  verificationStatus: VerificationStatus;
}

export interface EvPolicy {
  id: string;
  stateOrCentral: string;
  title: string;
  summary: string;
  effectivePeriod: string;
  keyIncentives: string[];
  sourceUrl: string;
  lastUpdated: string;
  verificationStatus: VerificationStatus;
}

export interface ResearchReport {
  id: string;
  title: string;
  publicationDate: string;
  category:
    | 'EV Adoption Research'
    | 'Charging Infrastructure Research'
    | 'EV Affordability Research'
    | 'Battery Technology Research'
    | 'Manufacturer Research';
  summary: string;
  keyFindings: string[];
  dataSources: string[];
  reportUrl?: string;
  isDemonstration: boolean;
  verificationStatus: VerificationStatus;
}

export interface DataSourceRecord {
  id: string;
  name: string;
  organization: string;
  url: string;
  coverage: string;
  updateFrequency: string;
  notes: string;
}

export interface SavedComparison {
  id: string;
  name: string;
  vehicleIds: string[];
  createdAt: string;
}
