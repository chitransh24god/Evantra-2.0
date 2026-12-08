import vehiclesData from '../data/vehicles.json';
import manufacturersData from '../data/manufacturers.json';
import registrationsData from '../data/registrations.json';
import chargingStationsData from '../data/chargingStations.json';
import batteryTechnologiesData from '../data/batteryTechnologies.json';
import evPoliciesData from '../data/evPolicies.json';
import researchReportsData from '../data/researchReports.json';
import dataSourcesData from '../data/dataSources.json';
import {
  BatteryTechnology,
  ChargingStation,
  DataSourceRecord,
  EvPolicy,
  Manufacturer,
  RegistrationRecord,
  ResearchReport,
  Vehicle,
  VehicleCategory,
} from '../types';
import { storage } from '../utils/storage';

// Centralized data service — designed so local JSON can be swapped for FastAPI + PostgreSQL later.

export function getVehicles(): Vehicle[] {
  return vehiclesData as unknown as Vehicle[];
}

export function getVehicleById(id: string): Vehicle | undefined {
  return getVehicles().find((v) => v.id === id);
}

export function searchVehicles(params: {
  query?: string;
  category?: VehicleCategory | 'All';
  manufacturer?: string;
  maxPrice?: number;
  minRange?: number;
  minBattery?: number;
  connectorType?: string;
  sortBy?: 'price-asc' | 'price-desc' | 'range-desc' | 'battery-desc';
}): Vehicle[] {
  let list = [...getVehicles()];

  if (params.query?.trim()) {
    const q = params.query.toLowerCase();
    list = list.filter(
      (v) =>
        v.model.toLowerCase().includes(q) ||
        v.manufacturer.toLowerCase().includes(q) ||
        (v.variant && v.variant.toLowerCase().includes(q))
    );
  }

  if (params.category && params.category !== 'All') {
    list = list.filter((v) => v.category === params.category);
  }

  if (params.manufacturer && params.manufacturer !== 'All') {
    list = list.filter((v) => v.manufacturer === params.manufacturer);
  }

  if (params.maxPrice) {
    list = list.filter((v) => v.exShowroomPriceInr !== null && v.exShowroomPriceInr <= params.maxPrice!);
  }

  if (params.minRange) {
    list = list.filter((v) => v.claimedRangeKm !== null && v.claimedRangeKm >= params.minRange!);
  }

  if (params.minBattery) {
    list = list.filter(
      (v) => v.batteryCapacityKwh !== null && v.batteryCapacityKwh >= params.minBattery!
    );
  }

  if (params.connectorType && params.connectorType !== 'All') {
    list = list.filter((v) => v.connectorType === params.connectorType);
  }

  switch (params.sortBy) {
    case 'price-asc':
      list.sort((a, b) => (a.exShowroomPriceInr ?? Infinity) - (b.exShowroomPriceInr ?? Infinity));
      break;
    case 'price-desc':
      list.sort((a, b) => (b.exShowroomPriceInr ?? -1) - (a.exShowroomPriceInr ?? -1));
      break;
    case 'range-desc':
      list.sort((a, b) => (b.claimedRangeKm ?? -1) - (a.claimedRangeKm ?? -1));
      break;
    case 'battery-desc':
      list.sort((a, b) => (b.batteryCapacityKwh ?? -1) - (a.batteryCapacityKwh ?? -1));
      break;
  }

  return list;
}

export function compareVehicles(ids: string[]): Vehicle[] {
  const all = getVehicles();
  return ids.map((id) => all.find((v) => v.id === id)).filter((v): v is Vehicle => Boolean(v));
}

export function getManufacturers(): Manufacturer[] {
  return manufacturersData as unknown as Manufacturer[];
}

export function getRegistrations(): RegistrationRecord[] {
  const base = registrationsData as unknown as RegistrationRecord[];
  const imported = storage.getImportedRegistrations<RegistrationRecord>();
  return [...base, ...imported];
}

export function getStateAnalytics(records: RegistrationRecord[]) {
  const map = new Map<string, { state: string; total: number; '2W': number; '3W': number; '4W': number; Bus: number }>();
  for (const r of records) {
    const entry = map.get(r.state) ?? { state: r.state, total: 0, '2W': 0, '3W': 0, '4W': 0, Bus: 0 };
    entry.total += r.registrations;
    entry[r.category] += r.registrations;
    map.set(r.state, entry);
  }
  return Array.from(map.values()).sort((a, b) => b.total - a.total);
}

export function getManufacturerAnalytics(records: RegistrationRecord[]) {
  const map = new Map<string, { manufacturer: string; registrations: number }>();
  for (const r of records) {
    const entry = map.get(r.manufacturer) ?? { manufacturer: r.manufacturer, registrations: 0 };
    entry.registrations += r.registrations;
    map.set(r.manufacturer, entry);
  }
  return Array.from(map.values()).sort((a, b) => b.registrations - a.registrations);
}

export function getChargingStations(): ChargingStation[] {
  const base = chargingStationsData as unknown as ChargingStation[];
  const imported = storage.getImportedStations<ChargingStation>();
  return [...base, ...imported];
}

export function getBatterySpecifications(): BatteryTechnology[] {
  return batteryTechnologiesData as unknown as BatteryTechnology[];
}

export function getEvPolicies(): EvPolicy[] {
  return evPoliciesData as unknown as EvPolicy[];
}

export function getResearchReports(): ResearchReport[] {
  return researchReportsData as unknown as ResearchReport[];
}

export function getDataSources(): DataSourceRecord[] {
  return dataSourcesData as unknown as DataSourceRecord[];
}
