import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, ExternalLink, GitCompare } from 'lucide-react';
import { getVehicleById, getVehicles } from '../services/dataService';
import { formatInr } from '../utils/format';
import { useApp } from '../context/AppContext';
import { storage } from '../utils/storage';
import { VerificationBadge } from '../components/common/VerificationBadge';
import { VehicleCard } from '../components/vehicles/VehicleCard';

export function EVDetails() {
  const { id } = useParams<{ id: string }>();
  const vehicle = id ? getVehicleById(id) : undefined;
  const { bookmarks, toggleBookmark, compareIds, toggleCompare } = useApp();
  const [tab, setTab] = useState<'specs' | 'battery' | 'warranty'>('specs');

  useEffect(() => {
    if (vehicle) {
      storage.addRecentlyViewed(vehicle.id);
    }
  }, [vehicle]);

  if (!vehicle) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-navy-900">Vehicle not found</h1>
        <Link to="/explore" className="mt-4 inline-block text-sm text-electric-600 hover:underline">
          Back to Explore EVs
        </Link>
      </div>
    );
  }

  const isBookmarked = bookmarks.includes(vehicle.id);
  const isCompared = compareIds.includes(vehicle.id);
  const similar = getVehicles()
    .filter((v) => v.category === vehicle.category && v.id !== vehicle.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Link to="/explore" className="inline-flex items-center gap-1 hover:text-navy-900">
          <ArrowLeft className="h-3.5 w-3.5" /> Explore EVs
        </Link>
        <span>/</span>
        <span>{vehicle.category}</span>
        <span>/</span>
        <span className="text-navy-900 font-medium">{vehicle.model}</span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm">
            <img
              src={vehicle.image}
              alt={`${vehicle.manufacturer} ${vehicle.model}`}
              className="h-72 sm:h-96 w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="rounded bg-navy-900 px-2.5 py-0.5 text-xs font-medium text-white">
                {vehicle.category}
              </span>
              <VerificationBadge status={vehicle.verificationStatus} />
            </div>
            <p className="text-sm font-semibold text-electric-600">{vehicle.manufacturer}</p>
            <h1 className="text-3xl font-bold text-navy-900">{vehicle.model}</h1>
            {vehicle.variant && <p className="text-sm text-slate-500">{vehicle.variant}</p>}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">Ex-Showroom Price (India)</p>
            <p className="text-2xl font-bold text-navy-900">
              {formatInr(vehicle.exShowroomPriceInr)}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { label: 'Claimed Range', val: vehicle.claimedRangeKm ? `${vehicle.claimedRangeKm} km` : 'Data unavailable' },
              { label: 'Battery Capacity', val: vehicle.batteryCapacityKwh ? `${vehicle.batteryCapacityKwh} kWh` : 'Data unavailable' },
              { label: 'Motor Power', val: vehicle.motorPowerKw ? `${vehicle.motorPowerKw} kW` : 'Data unavailable' },
              { label: 'Top Speed', val: vehicle.topSpeedKmh ? `${vehicle.topSpeedKmh} km/h` : 'Data unavailable' },
              { label: 'Chemistry', val: vehicle.batteryChemistry || 'Data unavailable' },
              { label: 'Connector', val: vehicle.connectorType || 'Data unavailable' },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-[11px] text-slate-500">{item.label}</p>
                <p className="mt-0.5 text-sm font-semibold text-navy-900">{item.val}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => toggleCompare(vehicle.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold ${
                isCompared
                  ? 'bg-electric-600 text-white'
                  : 'bg-navy-900 text-white hover:bg-navy-800'
              }`}
            >
              <GitCompare className="h-4 w-4" />
              {isCompared ? 'Added to Compare' : 'Add to Compare'}
            </button>
            <button
              type="button"
              onClick={() => toggleBookmark(vehicle.id)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Bookmark className="h-4 w-4" />
              {isBookmarked ? 'Saved' : 'Save Vehicle'}
            </button>
            <a
              href={vehicle.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Official Source <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <p className="text-xs text-slate-500">
            Source: {vehicle.sourceName} · Last updated: {vehicle.lastUpdated}. Claimed range is
            test-cycle certified; real-world range varies with speed, AC, and terrain.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex gap-2 border-b border-slate-200 pb-3 mb-4">
          {[
            { id: 'specs', label: 'Specifications' },
            { id: 'battery', label: 'Battery & Charging' },
            { id: 'warranty', label: 'Warranty' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                tab === t.id ? 'bg-navy-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'specs' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            {Object.entries(vehicle.specs).map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-500">{k}</span>
                <span className="font-medium text-navy-900">{v ?? 'Data unavailable'}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'battery' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500">AC Charging Time</span>
              <span className="font-medium text-navy-900">{vehicle.chargingTimeAc ?? 'Data unavailable'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500">DC Fast Charging</span>
              <span className="font-medium text-navy-900">{vehicle.chargingTimeDc ?? 'Not supported / N/A'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500">Est. Real-World Range</span>
              <span className="font-medium text-navy-900">
                {vehicle.realWorldRangeEstKm ? `~${vehicle.realWorldRangeEstKm} km (est.)` : 'Data unavailable'}
              </span>
            </div>
          </div>
        )}

        {tab === 'warranty' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500">Vehicle Warranty</span>
              <span className="font-medium text-navy-900">{vehicle.vehicleWarranty ?? 'Data unavailable'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500">Battery Warranty</span>
              <span className="font-medium text-navy-900">{vehicle.batteryWarranty ?? 'Data unavailable'}</span>
            </div>
          </div>
        )}
      </div>

      {similar.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-navy-900 mb-4">Similar {vehicle.category}s</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {similar.map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
