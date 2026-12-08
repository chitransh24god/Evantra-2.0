import { Link } from 'react-router-dom';
import { Bookmark, GitCompare, BatteryCharging, Gauge, ArrowRight } from 'lucide-react';
import { Vehicle } from '../../types';
import { formatInr } from '../../utils/format';
import { useApp } from '../../context/AppContext';
import { VerificationBadge } from '../common/VerificationBadge';

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const { bookmarks, toggleBookmark, compareIds, toggleCompare } = useApp();
  const isBookmarked = bookmarks.includes(vehicle.id);
  const isCompared = compareIds.includes(vehicle.id);

  return (
    <div className="group flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="relative h-44 bg-slate-100 overflow-hidden">
        <img
          src={vehicle.image}
          alt={`${vehicle.manufacturer} ${vehicle.model}`}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute top-2.5 left-2.5">
          <span className="rounded-md bg-navy-900/90 px-2 py-0.5 text-[11px] font-medium text-white">
            {vehicle.category}
          </span>
        </div>
        <button
          type="button"
          onClick={() => toggleBookmark(vehicle.id)}
          aria-label={isBookmarked ? 'Remove bookmark' : 'Save vehicle'}
          className={`absolute top-2.5 right-2.5 rounded-full p-1.5 backdrop-blur transition-colors ${
            isBookmarked
              ? 'bg-electric-600 text-white'
              : 'bg-white/90 text-slate-700 hover:bg-white'
          }`}
        >
          <Bookmark className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <p className="text-xs font-medium text-electric-600">{vehicle.manufacturer}</p>
            <h3 className="text-base font-semibold text-navy-900 leading-snug">
              {vehicle.model}
            </h3>
            {vehicle.variant && (
              <p className="text-xs text-slate-500">{vehicle.variant}</p>
            )}
          </div>
        </div>

        <p className="mt-2 text-lg font-bold text-navy-900">
          {formatInr(vehicle.exShowroomPriceInr)}
          <span className="ml-1 text-[11px] font-normal text-slate-500">Ex-showroom</span>
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2 rounded-lg bg-slate-50 p-2.5 text-xs">
          <div className="flex items-center gap-1.5 text-slate-700">
            <Gauge className="h-3.5 w-3.5 text-electric-600 shrink-0" />
            <span>
              {vehicle.claimedRangeKm ? `${vehicle.claimedRangeKm} km` : 'N/A'}{' '}
              <span className="text-slate-400">claimed</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-700">
            <BatteryCharging className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>
              {vehicle.batteryCapacityKwh ? `${vehicle.batteryCapacityKwh} kWh` : 'N/A'}
            </span>
          </div>
        </div>

        <div className="mt-3">
          <VerificationBadge status={vehicle.verificationStatus} />
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
          <Link
            to={`/vehicles/${vehicle.id}`}
            className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-navy-900 px-3 py-2 text-xs font-medium text-white hover:bg-navy-800"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => toggleCompare(vehicle.id)}
            className={`inline-flex items-center justify-center gap-1 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
              isCompared
                ? 'border-electric-600 bg-electric-50 text-electric-700'
                : 'border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <GitCompare className="h-3.5 w-3.5" />
            {isCompared ? 'Added' : 'Compare'}
          </button>
        </div>
      </div>
    </div>
  );
}
