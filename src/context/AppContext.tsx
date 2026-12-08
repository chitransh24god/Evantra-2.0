import React, { createContext, useContext, useState } from 'react';
import { storage } from '../utils/storage';

interface Toast {
  id: number;
  message: string;
  type: 'info' | 'success' | 'warning';
}

interface AppContextValue {
  bookmarks: string[];
  toggleBookmark: (id: string) => void;
  compareIds: string[];
  toggleCompare: (id: string) => void;
  setCompareIds: (ids: string[]) => void;
  showToast: (message: string, type?: Toast['type']) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [bookmarks, setBookmarks] = useState<string[]>(() => storage.getBookmarks());
  const [compareIds, setCompareIdsState] = useState<string[]>(() => storage.getCompareIds());
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: Toast['type'] = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      storage.setBookmarks(next);
      showToast(exists ? 'Removed from saved vehicles' : 'Saved to bookmarks', 'success');
      return next;
    });
  };

  const setCompareIds = (ids: string[]) => {
    const next = ids.slice(0, 4);
    storage.setCompareIds(next);
    setCompareIdsState(next);
  };

  const toggleCompare = (id: string) => {
    setCompareIdsState((prev) => {
      if (prev.includes(id)) {
        const next = prev.filter((x) => x !== id);
        storage.setCompareIds(next);
        showToast('Removed from comparison', 'info');
        return next;
      }
      if (prev.length >= 4) {
        showToast('Maximum 4 vehicles can be compared at once', 'warning');
        return prev;
      }
      const next = [...prev, id];
      storage.setCompareIds(next);
      showToast('Added to comparison', 'success');
      return next;
    });
  };

  return (
    <AppContext.Provider
      value={{ bookmarks, toggleBookmark, compareIds, toggleCompare, setCompareIds, showToast }}
    >
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 no-print" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`rounded-lg px-4 py-2.5 text-sm font-medium shadow-lg border transition-all ${
              t.type === 'success'
                ? 'bg-navy-900 text-white border-emerald-500/40'
                : t.type === 'warning'
                ? 'bg-amber-50 text-amber-900 border-amber-300'
                : 'bg-white text-slate-800 border-slate-200'
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
