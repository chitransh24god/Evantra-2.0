import { useMemo, useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  getManufacturerAnalytics,
  getRegistrations,
  getStateAnalytics,
} from '../services/dataService';
import { parseRegistrationsCsv } from '../services/csvService';
import { storage } from '../utils/storage';
import { downloadCsv, formatMonthYear, formatNumber } from '../utils/format';
import { useApp } from '../context/AppContext';
import { VerificationBadge } from '../components/common/VerificationBadge';

const COLORS = ['#0f2744', '#2563eb', '#06b6d4', '#10b981', '#64748b'];

export function EVAnalytics() {
  const { showToast } = useApp();
  const [records, setRecords] = useState(() => getRegistrations());
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [stateFilter, setStateFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [mfgFilter, setMfgFilter] = useState<string>('All');
  const [importErrors, setImportErrors] = useState<string[]>([]);

  const years = useMemo(() => ['All', ...Array.from(new Set(records.map((r) => String(r.year)))).sort()], [records]);
  const states = useMemo(() => ['All', ...Array.from(new Set(records.map((r) => r.state))).sort()], [records]);
  const mfgs = useMemo(() => ['All', ...Array.from(new Set(records.map((r) => r.manufacturer))).sort()], [records]);

  const filtered = useMemo(() => {
    return records.filter((r) => {
      if (yearFilter !== 'All' && String(r.year) !== yearFilter) return false;
      if (stateFilter !== 'All' && r.state !== stateFilter) return false;
      if (categoryFilter !== 'All' && r.category !== categoryFilter) return false;
      if (mfgFilter !== 'All' && r.manufacturer !== mfgFilter) return false;
      return true;
    });
  }, [records, yearFilter, stateFilter, categoryFilter, mfgFilter]);

  const totalReg = filtered.reduce((s, r) => s + r.registrations, 0);
  const reg2w = filtered.filter((r) => r.category === '2W').reduce((s, r) => s + r.registrations, 0);
  const reg3w = filtered.filter((r) => r.category === '3W').reduce((s, r) => s + r.registrations, 0);
  const reg4w = filtered.filter((r) => r.category === '4W').reduce((s, r) => s + r.registrations, 0);

  const stateStats = useMemo(() => getStateAnalytics(filtered), [filtered]);
  const mfgStats = useMemo(() => getManufacturerAnalytics(filtered).slice(0, 10), [filtered]);

  const categoryPie = [
    { name: '2W', value: reg2w },
    { name: '3W', value: reg3w },
    { name: '4W', value: reg4w },
  ].filter((d) => d.value > 0);

  const timeSeries = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of filtered) {
      const key = `${r.year}-${String(r.month).padStart(2, '0')}`;
      map.set(key, (map.get(key) ?? 0) + r.registrations);
    }
    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([ym, total]) => {
        const [y, m] = ym.split('-').map(Number);
        return { period: formatMonthYear(y, m), total };
      });
  }, [filtered]);

  const handleCsvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await parseRegistrationsCsv(file);
    setImportErrors(res.errors);
    if (res.validRows.length > 0) {
      storage.setImportedRegistrations(res.validRows);
      setRecords(getRegistrations());
      showToast(`Imported ${res.validRows.length} registration rows locally`, 'success');
    }
  };

  const resetAll = () => {
    setYearFilter('All');
    setStateFilter('All');
    setCategoryFilter('All');
    setMfgFilter('All');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">EV Analytics Dashboard</h1>
          <p className="text-sm text-slate-600">
            Interactive Indian EV registration analytics (Demonstration Dataset).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <VerificationBadge status="demonstration" />
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={() => downloadCsv('ev-mantra-analytics.csv', filtered as unknown as Record<string, unknown>[])}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-2 text-xs font-medium text-white hover:bg-navy-800"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
        </div>
      </div>

      {/* Filters + CSV Import */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)} aria-label="Filter by year" className="rounded-lg border border-slate-200 px-3 py-2 text-xs bg-white">
          {years.map((y) => <option key={y} value={y}>{y === 'All' ? 'All Years' : y}</option>)}
        </select>
        <select value={stateFilter} onChange={(e) => setStateFilter(e.target.value)} aria-label="Filter by state" className="rounded-lg border border-slate-200 px-3 py-2 text-xs bg-white">
          {states.map((s) => <option key={s} value={s}>{s === 'All' ? 'All States' : s}</option>)}
        </select>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} aria-label="Filter by category" className="rounded-lg border border-slate-200 px-3 py-2 text-xs bg-white">
          {['All', '2W', '3W', '4W'].map((c) => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
        </select>
        <select value={mfgFilter} onChange={(e) => setMfgFilter(e.target.value)} aria-label="Filter by manufacturer" className="rounded-lg border border-slate-200 px-3 py-2 text-xs bg-white">
          {mfgs.map((m) => <option key={m} value={m}>{m === 'All' ? 'All Manufacturers' : m}</option>)}
        </select>
        <label className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-navy-900 cursor-pointer hover:bg-slate-100">
          <Upload className="h-3.5 w-3.5 text-electric-600" />
          Import CSV (Local)
          <input type="file" accept=".csv" onChange={handleCsvUpload} className="hidden" />
        </label>
      </div>

      {importErrors.length > 0 && (
        <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
          <p className="font-semibold mb-1">CSV Validation Errors:</p>
          <ul className="list-disc pl-4">
            {importErrors.slice(0, 5).map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
        {[
          { label: 'Total Registrations', val: formatNumber(totalReg) },
          { label: '2-Wheelers', val: formatNumber(reg2w) },
          { label: '3-Wheelers', val: formatNumber(reg3w) },
          { label: '4-Wheelers', val: formatNumber(reg4w) },
          { label: 'Top State', val: stateStats[0]?.state ?? 'N/A' },
          { label: 'Leading OEM', val: mfgStats[0]?.manufacturer ?? 'N/A' },
        ].map((k) => (
          <div key={k.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow transition-shadow">
            <p className="text-[11px] font-medium text-slate-500">{k.label}</p>
            <p className="mt-1 text-lg font-bold text-navy-900 truncate tabular-nums">{k.val}</p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-navy-900 mb-4">EV Registrations Over Time</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="period" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area type="monotone" dataKey="total" stroke="#2563eb" fill="#dbeafe" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-navy-900 mb-4">State-Wise EV Adoption</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stateStats} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="state" type="category" width={100} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="total" fill="#0f2744" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-navy-900 mb-4">Vehicle Category Distribution</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryPie} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} label>
                  {categoryPie.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-navy-900 mb-4">Top Manufacturers</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mfgStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="manufacturer" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="registrations" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="text-sm font-semibold text-navy-900 mb-4">
            State-Wise Category Distribution (Stacked)
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stateStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="state" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="2W" stackId="a" fill="#2563eb" />
                <Bar dataKey="3W" stackId="a" fill="#06b6d4" />
                <Bar dataKey="4W" stackId="a" fill="#0f2744" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-navy-900">
            Registration Records ({filtered.length})
          </h2>
        </div>
        <div className="overflow-x-auto max-h-80">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0">
              <tr>
                <th className="p-3 font-semibold text-navy-900">Period</th>
                <th className="p-3 font-semibold text-navy-900">State</th>
                <th className="p-3 font-semibold text-navy-900">Category</th>
                <th className="p-3 font-semibold text-navy-900">Manufacturer</th>
                <th className="p-3 font-semibold text-navy-900">Registrations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="p-3">{formatMonthYear(r.year, r.month)}</td>
                  <td className="p-3">{r.state}</td>
                  <td className="p-3">{r.category}</td>
                  <td className="p-3">{r.manufacturer}</td>
                  <td className="p-3 font-semibold text-navy-900">{formatNumber(r.registrations)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Descriptive Insights */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-navy-900 mb-2">Dataset Summary Insights</h2>
        <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1">
          <li>
            Highest registration state in current filter: <strong>{stateStats[0]?.state ?? 'N/A'}</strong> (
            {formatNumber(stateStats[0]?.total ?? 0)} units).
          </li>
          <li>
            Leading manufacturer in current filter: <strong>{mfgStats[0]?.manufacturer ?? 'N/A'}</strong> (
            {formatNumber(mfgStats[0]?.registrations ?? 0)} units).
          </li>
          <li>
            2-Wheelers account for{' '}
            <strong>{totalReg > 0 ? ((reg2w / totalReg) * 100).toFixed(1) : 0}%</strong> of filtered
            registrations.
          </li>
        </ul>
      </div>
    </div>
  );
}
