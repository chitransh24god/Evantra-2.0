import { useMemo, useState } from 'react';
import { Download, Printer, RotateCcw } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { downloadCsv, formatInr } from '../utils/format';

const DEFAULTS = {
  dailyDistanceKm: 40,
  drivingDaysPerMonth: 26,
  petrolPricePerLitre: 104,
  petrolMileageKmL: 16,
  evElectricityCostKwh: 8,
  evConsumptionKwh100Km: 14,
  evPurchasePrice: 1450000,
  petrolPurchasePrice: 1100000,
  evAnnualMaintenance: 6000,
  petrolAnnualMaintenance: 14000,
  ownershipYears: 7,
};

export function CostCalculator() {
  const [inputs, setInputs] = useState(DEFAULTS);

  const update = (key: keyof typeof DEFAULTS, val: number) => {
    setInputs((prev) => ({ ...prev, [key]: Number.isNaN(val) ? 0 : val }));
  };

  const calc = useMemo(() => {
    const annualDistance = inputs.dailyDistanceKm * inputs.drivingDaysPerMonth * 12;
    const petrolCostPerKm =
      inputs.petrolMileageKmL > 0 ? inputs.petrolPricePerLitre / inputs.petrolMileageKmL : 0;
    const evCostPerKm = (inputs.evElectricityCostKwh * inputs.evConsumptionKwh100Km) / 100;

    const annualPetrolFuel = annualDistance * petrolCostPerKm;
    const annualEvEnergy = annualDistance * evCostPerKm;
    const annualFuelSavings = annualPetrolFuel - annualEvEnergy;

    const yearlySeries = Array.from({ length: inputs.ownershipYears + 1 }, (_, year) => {
      const evCumulative =
        inputs.evPurchasePrice +
        year * (annualEvEnergy + inputs.evAnnualMaintenance);
      const petrolCumulative =
        inputs.petrolPurchasePrice +
        year * (annualPetrolFuel + inputs.petrolAnnualMaintenance);
      return {
        year: `Year ${year}`,
        EV: Math.round(evCumulative),
        Petrol: Math.round(petrolCumulative),
        Savings: Math.round(petrolCumulative - evCumulative),
      };
    });

    const totalEvCost = yearlySeries[yearlySeries.length - 1]?.EV ?? 0;
    const totalPetrolCost = yearlySeries[yearlySeries.length - 1]?.Petrol ?? 0;
    const netSavings = totalPetrolCost - totalEvCost;

    const annualTotalSavings =
      annualPetrolFuel + inputs.petrolAnnualMaintenance - (annualEvEnergy + inputs.evAnnualMaintenance);
    const priceDiff = inputs.evPurchasePrice - inputs.petrolPurchasePrice;
    const breakEvenYears =
      priceDiff <= 0 ? 0 : annualTotalSavings > 0 ? priceDiff / annualTotalSavings : null;

    return {
      annualDistance,
      petrolCostPerKm,
      evCostPerKm,
      annualPetrolFuel,
      annualEvEnergy,
      annualFuelSavings,
      totalEvCost,
      totalPetrolCost,
      netSavings,
      breakEvenYears,
      yearlySeries,
    };
  }, [inputs]);

  const handleExport = () => {
    downloadCsv('ev-mantra-tco-comparison.csv', calc.yearlySeries);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">EV Ownership Cost Calculator</h1>
          <p className="text-sm text-slate-600">
            Transparent Total Cost of Ownership (TCO) comparison between EV and Petrol vehicles.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 no-print">
          <button
            type="button"
            onClick={() => setInputs(DEFAULTS)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-2 text-xs font-medium text-white hover:bg-navy-800"
          >
            <Printer className="h-3.5 w-3.5" /> Print Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Inputs */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <h2 className="text-sm font-semibold text-navy-900">Usage &amp; Cost Parameters</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {[
              { key: 'dailyDistanceKm', label: 'Daily Distance (km)' },
              { key: 'drivingDaysPerMonth', label: 'Driving Days / Month' },
              { key: 'petrolPricePerLitre', label: 'Petrol Price (₹/L)' },
              { key: 'petrolMileageKmL', label: 'Petrol Mileage (km/L)' },
              { key: 'evElectricityCostKwh', label: 'Electricity Cost (₹/kWh)' },
              { key: 'evConsumptionKwh100Km', label: 'EV Consumption (kWh/100km)' },
              { key: 'evPurchasePrice', label: 'EV Purchase Price (₹)' },
              { key: 'petrolPurchasePrice', label: 'Petrol Purchase Price (₹)' },
              { key: 'evAnnualMaintenance', label: 'EV Maintenance / yr (₹)' },
              { key: 'petrolAnnualMaintenance', label: 'Petrol Maintenance / yr (₹)' },
              { key: 'ownershipYears', label: 'Ownership Period (Years)' },
            ].map((field) => (
              <div key={field.key}>
                <label className="block font-medium text-slate-600 mb-1">{field.label}</label>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={inputs[field.key as keyof typeof DEFAULTS]}
                  onChange={(e) =>
                    update(field.key as keyof typeof DEFAULTS, parseFloat(e.target.value))
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-navy-900 focus:border-electric-500 focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] text-slate-500">EV Running Cost</p>
              <p className="mt-1 text-lg font-bold text-emerald-700">
                ₹{calc.evCostPerKm.toFixed(2)}/km
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] text-slate-500">Petrol Running Cost</p>
              <p className="mt-1 text-lg font-bold text-navy-900">
                ₹{calc.petrolCostPerKm.toFixed(2)}/km
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] text-slate-500">
                Net Savings ({inputs.ownershipYears} yrs)
              </p>
              <p
                className={`mt-1 text-lg font-bold ${
                  calc.netSavings >= 0 ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                {formatInr(calc.netSavings)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] text-slate-500">Break-Even Period</p>
              <p className="mt-1 text-lg font-bold text-navy-900">
                {calc.breakEvenYears === null
                  ? 'N/A'
                  : calc.breakEvenYears === 0
                  ? 'Immediate'
                  : `${calc.breakEvenYears.toFixed(1)} yrs`}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-navy-900 mb-4">
              Cumulative Ownership Cost (EV vs Petrol)
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={calc.yearlySeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(val: number) => formatInr(val)} />
                  <Legend />
                  <Line type="monotone" dataKey="EV" stroke="#06b6d4" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="Petrol" stroke="#0f2744" strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-navy-900 mb-4">
              Annual Fuel / Energy Expenditure
            </h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    {
                      name: 'Annual Energy / Fuel',
                      EV: Math.round(calc.annualEvEnergy),
                      Petrol: Math.round(calc.annualPetrolFuel),
                    },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(val: number) => formatInr(val)} />
                  <Legend />
                  <Bar dataKey="EV" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Petrol" fill="#0f2744" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <p className="text-xs text-slate-500 bg-slate-100 rounded-lg p-3">
            Note: Results are estimates and depend on actual driving conditions, AC usage, charging
            losses, state electricity tariffs, and maintenance schedules.
          </p>
        </div>
      </div>
    </div>
  );
}
