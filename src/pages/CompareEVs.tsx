import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Save, Share2, Trash2, Plus } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { compareVehicles, getVehicles } from '../services/dataService';
import { useApp } from '../context/AppContext';
import { formatInr } from '../utils/format';
import { storage } from '../utils/storage';
import { SavedComparison } from '../types';

export function CompareEVs() {
  const [searchParams] = useSearchParams();
  const { compareIds, setCompareIds, showToast } = useApp();
  const allVehicles = getVehicles();
  const [savedList, setSavedList] = useState<SavedComparison[]>(() => storage.getSavedComparisons());

  useEffect(() => {
    const idsParam = searchParams.get('ids');
    if (idsParam) {
      const parsed = idsParam.split(',').filter(Boolean).slice(0, 4);
      if (parsed.length > 0) setCompareIds(parsed);
    }
  }, [searchParams, setCompareIds]);

  const selected = compareVehicles(compareIds);

  const handleAdd = (id: string) => {
    if (!id || compareIds.includes(id)) return;
    if (compareIds.length >= 4) {
      showToast('Maximum 4 vehicles allowed', 'warning');
      return;
    }
    setCompareIds([...compareIds, id]);
  };

  const handleRemove = (id: string) => {
    setCompareIds(compareIds.filter((x) => x !== id));
  };

  const handleSaveComparison = () => {
    if (selected.length < 2) {
      showToast('Select at least 2 vehicles to save', 'warning');
      return;
    }
    const entry: SavedComparison = {
      id: `cmp-${Date.now()}`,
      name: selected.map((v) => v.model).join(' vs '),
      vehicleIds: selected.map((v) => v.id),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const next = [entry, ...savedList];
    storage.setSavedComparisons(next);
    setSavedList(next);
    showToast('Comparison saved locally', 'success');
  };

  const handleShare = () => {
    const url = `${window.location.origin}${window.location.pathname}#/compare?ids=${compareIds.join(',')}`;
    navigator.clipboard?.writeText(url);
    showToast('Comparison link copied to clipboard', 'success');
  };

  const chartData = selected.map((v) => ({
    name: v.model,
    RangeKm: v.claimedRangeKm ?? 0,
    BatteryKwh: v.batteryCapacityKwh ?? 0,
  }));

  const minPrice = Math.min(...selected.map((v) => v.exShowroomPriceInr ?? Infinity));
  const maxRange = Math.max(...selected.map((v) => v.claimedRangeKm ?? -1));
  const maxBattery = Math.max(...selected.map((v) => v.batteryCapacityKwh ?? -1));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Compare Electric Vehicles</h1>
          <p className="text-sm text-slate-600">
            Select up to 4 EVs side-by-side. Missing specifications are never treated as zero.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleSaveComparison}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Save className="h-3.5 w-3.5" /> Save Comparison
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-2 text-xs font-medium text-white hover:bg-navy-800"
          >
            <Share2 className="h-3.5 w-3.5" /> Share Link
          </button>
        </div>
      </div>

      {/* Add vehicle selector */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-wrap items-center gap-3">
        <Plus className="h-4 w-4 text-electric-600" />
        <select
          onChange={(e) => {
            handleAdd(e.target.value);
            e.target.value = '';
          }}
          defaultValue=""
          aria-label="Add vehicle to compare"
          className="rounded-lg border border-slate-200 px-3 py-2 text-xs bg-white min-w-[240px]"
        >
          <option value="" disabled>
            + Add a vehicle to compare ({selected.length}/4)...
          </option>
          {allVehicles
            .filter((v) => !compareIds.includes(v.id))
            .map((v) => (
              <option key={v.id} value={v.id}>
                {v.manufacturer} {v.model} ({v.category})
              </option>
            ))}
        </select>
      </div>

      {selected.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-600">
          No vehicles selected for comparison. Use the dropdown above or click Compare on any EV card.
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="p-4 font-semibold text-navy-900 w-44">Specification</th>
                  {selected.map((v) => (
                    <th key={v.id} className="p-4 font-semibold text-navy-900 min-w-[180px]">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] text-electric-600">{v.manufacturer}</p>
                          <p className="text-sm font-bold">{v.model}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemove(v.id)}
                          className="text-slate-400 hover:text-rose-600"
                          aria-label={`Remove ${v.model}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { label: 'Category', fn: (v: typeof selected[0]) => v.category, best: () => false },
                  {
                    label: 'Ex-Showroom Price',
                    fn: (v: typeof selected[0]) => formatInr(v.exShowroomPriceInr),
                    best: (v: typeof selected[0]) => selected.length > 1 && v.exShowroomPriceInr === minPrice,
                  },
                  {
                    label: 'Battery Capacity',
                    fn: (v: typeof selected[0]) =>
                      v.batteryCapacityKwh !== null ? `${v.batteryCapacityKwh} kWh` : 'Data unavailable',
                    best: (v: typeof selected[0]) => selected.length > 1 && v.batteryCapacityKwh === maxBattery,
                  },
                  {
                    label: 'Claimed Range',
                    fn: (v: typeof selected[0]) =>
                      v.claimedRangeKm !== null ? `${v.claimedRangeKm} km` : 'Data unavailable',
                    best: (v: typeof selected[0]) => selected.length > 1 && v.claimedRangeKm === maxRange,
                  },
                  {
                    label: 'Range per kWh',
                    fn: (v: typeof selected[0]) =>
                      v.claimedRangeKm && v.batteryCapacityKwh
                        ? `${(v.claimedRangeKm / v.batteryCapacityKwh).toFixed(1)} km/kWh`
                        : 'Data unavailable',
                    best: () => false,
                  },
                  { label: 'AC Charging', fn: (v: typeof selected[0]) => v.chargingTimeAc ?? 'Data unavailable', best: () => false },
                  { label: 'DC Fast Charging', fn: (v: typeof selected[0]) => v.chargingTimeDc ?? 'Not supported / N/A', best: () => false },
                  {
                    label: 'Motor Power',
                    fn: (v: typeof selected[0]) => (v.motorPowerKw !== null ? `${v.motorPowerKw} kW` : 'Data unavailable'),
                    best: () => false,
                  },
                  {
                    label: 'Top Speed',
                    fn: (v: typeof selected[0]) => (v.topSpeedKmh !== null ? `${v.topSpeedKmh} km/h` : 'Data unavailable'),
                    best: () => false,
                  },
                  { label: 'Vehicle Warranty', fn: (v: typeof selected[0]) => v.vehicleWarranty ?? 'Data unavailable', best: () => false },
                  { label: 'Battery Warranty', fn: (v: typeof selected[0]) => v.batteryWarranty ?? 'Data unavailable', best: () => false },
                ].map((row) => (
                  <tr key={row.label} className="hover:bg-slate-50/60">
                    <td className="p-4 font-medium text-slate-600">{row.label}</td>
                    {selected.map((v) => {
                      const isBest = row.best(v);
                      return (
                        <td
                          key={v.id}
                          className={`p-4 font-medium ${
                            isBest ? 'text-emerald-700 bg-emerald-50/60 font-semibold' : 'text-navy-900'
                          }`}
                        >
                          {row.fn(v)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-navy-900 mb-4">
              Claimed Range (km) &amp; Battery Capacity (kWh)
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="RangeKm" name="Claimed Range (km)" fill="#2563eb" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="BatteryKwh" name="Battery (kWh)" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}

      {savedList.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-navy-900 mb-3">Saved Comparisons</h2>
          <div className="flex flex-wrap gap-2">
            {savedList.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCompareIds(s.vehicleIds)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-navy-900 hover:bg-slate-100"
              >
                {s.name} ({s.createdAt})
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
