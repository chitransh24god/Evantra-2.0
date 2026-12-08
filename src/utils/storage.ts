import { SavedComparison } from '../types';

const KEYS = {
  BOOKMARKS: 'ev_mantra_bookmarks',
  COMPARE_IDS: 'ev_mantra_compare_ids',
  SAVED_COMPARISONS: 'ev_mantra_saved_comparisons',
  RECENTLY_VIEWED: 'ev_mantra_recently_viewed',
  IMPORTED_REGISTRATIONS: 'ev_mantra_imported_registrations',
  IMPORTED_STATIONS: 'ev_mantra_imported_stations',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

export const storage = {
  getBookmarks: (): string[] => readJson<string[]>(KEYS.BOOKMARKS, []),
  setBookmarks: (ids: string[]) => writeJson(KEYS.BOOKMARKS, ids),

  getCompareIds: (): string[] => readJson<string[]>(KEYS.COMPARE_IDS, []),
  setCompareIds: (ids: string[]) => writeJson(KEYS.COMPARE_IDS, ids.slice(0, 4)),

  getSavedComparisons: (): SavedComparison[] =>
    readJson<SavedComparison[]>(KEYS.SAVED_COMPARISONS, []),
  setSavedComparisons: (list: SavedComparison[]) => writeJson(KEYS.SAVED_COMPARISONS, list),

  getRecentlyViewed: (): string[] => readJson<string[]>(KEYS.RECENTLY_VIEWED, []),
  addRecentlyViewed: (id: string) => {
    const current = readJson<string[]>(KEYS.RECENTLY_VIEWED, []).filter((x) => x !== id);
    writeJson(KEYS.RECENTLY_VIEWED, [id, ...current].slice(0, 6));
  },

  getImportedRegistrations: <T,>(): T[] => readJson<T[]>(KEYS.IMPORTED_REGISTRATIONS, []),
  setImportedRegistrations: <T,>(rows: T[]) => writeJson(KEYS.IMPORTED_REGISTRATIONS, rows),

  getImportedStations: <T,>(): T[] => readJson<T[]>(KEYS.IMPORTED_STATIONS, []),
  setImportedStations: <T,>(rows: T[]) => writeJson(KEYS.IMPORTED_STATIONS, rows),
};
