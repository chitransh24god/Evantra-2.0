import Papa from 'papaparse';
import { z } from 'zod';
import { ChargingStation, RegistrationRecord } from '../types';

const RegistrationRowSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  year: z.coerce.number().int().min(2015).max(2030),
  month: z.coerce.number().int().min(1).max(12),
  state: z.string().min(2, 'State is required'),
  category: z.enum(['2W', '3W', '4W', 'Bus']),
  manufacturer: z.string().min(1, 'Manufacturer is required'),
  registrations: z.coerce.number().int().nonnegative(),
  source: z.string().min(1).default('User Imported CSV (Local)'),
  reportingPeriod: z.string().min(1).default('User Imported'),
  lastUpdated: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD')
    .default(new Date().toISOString().slice(0, 10)),
});

const StationRowSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  name: z.string().min(1, 'Station name is required'),
  operator: z.string().min(1, 'Operator is required'),
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  latitude: z.coerce.number().min(6).max(38),
  longitude: z.coerce.number().min(68).max(98),
  connectorTypes: z.string().min(1),
  capacityKw: z.coerce.number().positive(),
  source: z.string().default('User Imported CSV (Local)'),
  lastUpdated: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD')
    .default(new Date().toISOString().slice(0, 10)),
});

export interface CsvImportResult<T> {
  validRows: T[];
  errors: string[];
}

export function parseRegistrationsCsv(file: File): Promise<CsvImportResult<RegistrationRecord>> {
  return new Promise((resolve) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const errors: string[] = [];
        const validRows: RegistrationRecord[] = [];
        const seenIds = new Set<string>();

        (results.data as Record<string, unknown>[]).forEach((row, idx) => {
          const parsed = RegistrationRowSchema.safeParse(row);
          if (!parsed.success) {
            errors.push(
              `Row ${idx + 2}: ${parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ')}`
            );
            return;
          }
          if (seenIds.has(parsed.data.id)) {
            errors.push(`Row ${idx + 2}: Duplicate ID "${parsed.data.id}"`);
            return;
          }
          seenIds.add(parsed.data.id);
          validRows.push({
            ...parsed.data,
            verificationStatus: 'unverified',
          });
        });

        resolve({ validRows, errors });
      },
      error: (err) => {
        resolve({ validRows: [], errors: [err.message] });
      },
    });
  });
}

export function parseStationsCsv(file: File): Promise<CsvImportResult<ChargingStation>> {
  return new Promise((resolve) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const errors: string[] = [];
        const validRows: ChargingStation[] = [];
        const seenIds = new Set<string>();

        (results.data as Record<string, unknown>[]).forEach((row, idx) => {
          const parsed = StationRowSchema.safeParse(row);
          if (!parsed.success) {
            errors.push(
              `Row ${idx + 2}: ${parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ')}`
            );
            return;
          }
          if (seenIds.has(parsed.data.id)) {
            errors.push(`Row ${idx + 2}: Duplicate ID "${parsed.data.id}"`);
            return;
          }
          seenIds.add(parsed.data.id);
          validRows.push({
            ...parsed.data,
            connectorTypes: parsed.data.connectorTypes.split('|').map((s) => s.trim()),
            verificationStatus: 'unverified',
          });
        });

        resolve({ validRows, errors });
      },
      error: (err) => {
        resolve({ validRows: [], errors: [err.message] });
      },
    });
  });
}
