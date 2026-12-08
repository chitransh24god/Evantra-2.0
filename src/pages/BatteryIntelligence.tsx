import { Battery, ShieldAlert, Thermometer, Recycle } from 'lucide-react';
import { getBatterySpecifications, getVehicles } from '../services/dataService';
import { VerificationBadge } from '../components/common/VerificationBadge';

export function BatteryIntelligence() {
  const techs = getBatterySpecifications();
  const vehicles = getVehicles();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <div>
        <h1 className="text-2xl font-bold text-navy-900">Battery Intelligence</h1>
        <p className="text-sm text-slate-600">
          Compare EV battery chemistries, thermal characteristics, and vehicle-level battery
          specifications.
        </p>
      </div>

      {/* Chemistry Explorer */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-navy-900">Battery Technology Explorer</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {techs.map((t) => (
            <div key={t.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-electric-600">{t.shortName}</span>
                  <h3 className="text-lg font-bold text-navy-900">{t.name}</h3>
                </div>
                <VerificationBadge status={t.verificationStatus} />
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-lg">
                <div>
                  <span className="text-slate-500 block">Energy Density</span>
                  <span className="font-semibold text-navy-900">{t.energyDensityWhKg}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Cycle Life</span>
                  <span className="font-semibold text-navy-900">{t.cycleLife}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Thermal Stability</span>
                  <span className="font-semibold text-navy-900">{t.thermalStability}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Cost Profile</span>
                  <span className="font-semibold text-navy-900">{t.costProfile}</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{t.indianMarketAdoption}</p>
              <p className="text-[11px] text-slate-400">Source: {t.source}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vehicle Battery Comparison */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-navy-900">Vehicle Battery Comparison</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-3.5 font-semibold text-navy-900">Model</th>
                <th className="p-3.5 font-semibold text-navy-900">Capacity</th>
                <th className="p-3.5 font-semibold text-navy-900">Chemistry</th>
                <th className="p-3.5 font-semibold text-navy-900">Claimed Range</th>
                <th className="p-3.5 font-semibold text-navy-900">Battery Warranty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vehicles.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50/70">
                  <td className="p-3.5 font-medium text-navy-900">
                    {v.manufacturer} {v.model}
                  </td>
                  <td className="p-3.5">{v.batteryCapacityKwh ? `${v.batteryCapacityKwh} kWh` : 'N/A'}</td>
                  <td className="p-3.5">{v.batteryChemistry ?? 'Data unavailable'}</td>
                  <td className="p-3.5">{v.claimedRangeKm ? `${v.claimedRangeKm} km` : 'N/A'}</td>
                  <td className="p-3.5">{v.batteryWarranty ?? 'Data unavailable'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Educational Articles */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-navy-900">Battery Research &amp; Guides</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Battery,
              title: 'How EV Batteries Work',
              desc: 'Lithium ions shuttle between anode and cathode through an electrolyte during charge and discharge cycles.',
            },
            {
              icon: Thermometer,
              title: 'Thermal Management (TMS)',
              desc: 'Liquid or air cooling keeps cells in the optimal 20–40°C window, critical in Indian summers.',
            },
            {
              icon: ShieldAlert,
              title: 'Battery Degradation & BMS',
              desc: 'Battery Management Systems balance cell voltages and limit extreme SoC to preserve cycle life.',
            },
            {
              icon: Recycle,
              title: 'Second-Life & Recycling',
              desc: 'Retired EV packs (70–80% SoH) can serve stationary solar storage before hydrometallurgical recycling.',
            },
          ].map((art) => (
            <div key={art.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <art.icon className="h-5 w-5 text-electric-600 mb-3" />
              <h3 className="text-sm font-semibold text-navy-900">{art.title}</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{art.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
