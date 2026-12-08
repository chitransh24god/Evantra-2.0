import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { getVehicleById, getVehicles, searchVehicles } from '../services/dataService';
import { VehicleCategory } from '../types';
import { VehicleCard } from '../components/vehicles/VehicleCard';
import { useApp } from '../context/AppContext';
import { storage } from '../utils/storage';

export function ExploreEVs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { bookmarks } = useApp();

  const initialCategory = (searchParams.get('category') as VehicleCategory | 'All') || 'All';
  const initialQuery = searchParams.get('q') || '';
  const onlySaved = searchParams.get('saved') === 'true';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<VehicleCategory | 'All'>(initialCategory);
  const [manufacturer, setManufacturer] = useState('All');
  const [maxPrice, setMaxPrice] = useState<number>(3000000);
  const [minRange, setMinRange] = useState<number>(0);
  const [minBattery, setMinBattery] = useState<number>(0);
  const [connectorType, setConnectorType] = useState('All');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'range-desc' | 'battery-desc'>('price-asc');

  const allVehicles = getVehicles();
  const manufacturers = useMemo(
    () => ['All', ...Array.from(new Set(allVehicles.map((v) => v.manufacturer))).sort()],
    [allVehicles]
  );
  const connectors = useMemo(
    () => ['All', ...Array.from(new Set(allVehicles.map((v) => v.connectorType).filter(Boolean) as string[])).sort()],
    [allVehicles]
  );

  const filtered = useMemo(() => {
    let res = searchVehicles({
      query,
      category,
      manufacturer,
      maxPrice,
      minRange,
      minBattery,
      connectorType,
      sortBy,
    });
    if (onlySaved) {
      res = res.filter((v) => bookmarks.includes(v.id));
    }
    return res;
  }, [query, category, manufacturer, maxPrice, minRange, minBattery, connectorType, sortBy, onlySaved, bookmarks]);

  const recentlyViewed = useMemo(
    () => storage.getRecentlyViewed().map((id) => getVehicleById(id)).filter((v): v is NonNullable<typeof v> => Boolean(v)),
    []
  );

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setManufacturer('All');
    setMaxPrice(3000000);
    setMinRange(0);
    setMinBattery(0);
    setConnectorType('All');
    setSortBy('price-asc');
    setSearchParams({});
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">
            {onlySaved ? 'Saved Electric Vehicles' : 'Explore Electric Vehicles'}
          </h1>
          <p className="text-sm text-slate-600">
            Filter by category, manufacturer, price, range, and charging connector.
          </p>
        </div>
        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 self-start"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Filters
        </button>
      </div>

      {/* Category Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {(['All', 'Electric Car', 'Electric Scooter', 'Electric Motorcycle'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              category === cat
                ? 'bg-navy-900 text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="mb-8 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-semibold text-navy-900 mb-3">
          <SlidersHorizontal className="h-4 w-4 text-electric-600" />
          Search &amp; Filters
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <div className="relative lg:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search model or OEM..."
              className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-xs focus:border-electric-500 focus:outline-none"
            />
          </div>

          <select
            value={manufacturer}
            onChange={(e) => setManufacturer(e.target.value)}
            aria-label="Filter by manufacturer"
            className="rounded-lg border border-slate-200 px-3 py-2 text-xs bg-white"
          >
            {manufacturers.map((m) => (
              <option key={m} value={m}>
                {m === 'All' ? 'All Manufacturers' : m}
              </option>
            ))}
          </select>

          <select
            value={connectorType}
            onChange={(e) => setConnectorType(e.target.value)}
            aria-label="Filter by connector type"
            className="rounded-lg border border-slate-200 px-3 py-2 text-xs bg-white"
          >
            {connectors.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Connectors' : c}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort vehicles"
            className="rounded-lg border border-slate-200 px-3 py-2 text-xs bg-white"
          >
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="range-desc">Highest Claimed Range</option>
            <option value="battery-desc">Largest Battery (kWh)</option>
          </select>

          <div className="flex flex-col justify-center">
            <label className="text-[11px] text-slate-600 mb-1">
              Max Price: ₹{(maxPrice / 100000).toFixed(1)}L
            </label>
            <input
              type="range"
              min={100000}
              max={3000000}
              step={50000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="accent-electric-600"
            />
          </div>

          <div className="flex flex-col justify-center">
            <label className="text-[11px] text-slate-600 mb-1">
              Min Range: {minRange} km
            </label>
            <input
              type="range"
              min={0}
              max={450}
              step={25}
              value={minRange}
              onChange={(e) => setMinRange(Number(e.target.value))}
              className="accent-electric-600"
            />
          </div>

          <div className="flex flex-col justify-center">
            <label className="text-[11px] text-slate-600 mb-1">
              Min Battery: {minBattery} kWh
            </label>
            <input
              type="range"
              min={0}
              max={50}
              step={2}
              value={minBattery}
              onChange={(e) => setMinBattery(Number(e.target.value))}
              className="accent-electric-600"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-sm font-medium text-slate-700">No vehicles match your current filters.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 rounded-lg bg-navy-900 px-4 py-2 text-xs font-medium text-white"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
      )}
      {recentlyViewed.length > 0 && (
        <div className="mt-12 border-t border-slate-200 pt-8">
          <h2 className="text-sm font-semibold text-navy-900 mb-3">Recently Viewed Vehicles</h2>
          <div className="flex flex-wrap gap-2">
            {recentlyViewed.map((v) => (
              <Link
                key={v.id}
                to={`/vehicles/${v.id}`}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-navy-900 hover:border-electric-500"
              >
                {v.manufacturer} {v.model}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
