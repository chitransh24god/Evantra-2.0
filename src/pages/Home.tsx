import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Battery,
  Calculator,
  Car,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  getChargingStations,
  getManufacturerAnalytics,
  getRegistrations,
  getResearchReports,
  getStateAnalytics,
  getVehicles,
} from '../services/dataService';
import { formatNumber } from '../utils/format';
import { VehicleCard } from '../components/vehicles/VehicleCard';
import { VerificationBadge } from '../components/common/VerificationBadge';

export function Home() {
  const vehicles = getVehicles();
  const registrations = getRegistrations();
  const stations = getChargingStations();
  const reports = getResearchReports();

  const totalEvs = registrations.reduce((sum, r) => sum + r.registrations, 0);
  const twoWheelers = registrations
    .filter((r) => r.category === '2W')
    .reduce((sum, r) => sum + r.registrations, 0);
  const fourWheelers = registrations
    .filter((r) => r.category === '4W')
    .reduce((sum, r) => sum + r.registrations, 0);

  const reg2023 = registrations
    .filter((r) => r.year === 2023)
    .reduce((sum, r) => sum + r.registrations, 0);
  const reg2024 = registrations
    .filter((r) => r.year === 2024)
    .reduce((sum, r) => sum + r.registrations, 0);
  const growthPct = reg2023 > 0 ? (((reg2024 - reg2023) / reg2023) * 100).toFixed(1) : null;

  const stateData = getStateAnalytics(registrations).slice(0, 6);
  const mfgData = getManufacturerAnalytics(registrations).slice(0, 6);

  const yearlyTrend = [
    { year: '2023', total: reg2023 },
    { year: '2024', total: reg2024 },
  ];

  const twoVsFourTrend = [
    {
      year: '2023',
      '2W': registrations.filter((r) => r.year === 2023 && r.category === '2W').reduce((s, r) => s + r.registrations, 0),
      '4W': registrations.filter((r) => r.year === 2023 && r.category === '4W').reduce((s, r) => s + r.registrations, 0),
    },
    {
      year: '2024',
      '2W': registrations.filter((r) => r.year === 2024 && r.category === '2W').reduce((s, r) => s + r.registrations, 0),
      '4W': registrations.filter((r) => r.year === 2024 && r.category === '4W').reduce((s, r) => s + r.registrations, 0),
    },
  ];

  const popularVehicles = vehicles.slice(0, 4);

  return (
    <div className="space-y-16 pb-12">
      {/* A. Hero Section */}
      <section className="relative bg-navy-950 text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                India&apos;s Electric Vehicle Intelligence Platform
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-5xl leading-tight">
                Understand the Future of Electric Mobility.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Explore electric vehicles, compare ownership costs, understand battery technology
                and discover India&apos;s evolving EV market through reliable data and research.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-2 rounded-lg bg-electric-500 px-5 py-3 text-sm font-semibold text-white hover:bg-electric-600 transition-colors"
                >
                  Explore Electric Vehicles
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/analytics"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
                >
                  Explore EV Insights
                  <BarChart3 className="h-4 w-4 text-cyan-400" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1000&q=80"
                  alt="Electric Vehicle Charging in India"
                  className="h-72 w-full object-cover sm:h-80"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. EV Market Overview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-navy-900">EV Market Overview</h2>
            <p className="text-sm text-slate-600">
              Dataset metrics from VAHAN Schema (Demonstration Dataset, 2023–2024)
            </p>
          </div>
          <VerificationBadge status="demonstration" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: 'Total Registered EVs', value: formatNumber(totalEvs), sub: '2023–2024 Demo' },
            { label: 'Electric 2-Wheelers', value: formatNumber(twoWheelers), sub: 'Scooters & Bikes' },
            { label: 'Electric 4-Wheelers', value: formatNumber(fourWheelers), sub: 'Passenger Cars' },
            {
              label: 'EV Market Growth (YoY)',
              value: growthPct ? `+${growthPct}%` : 'Data unavailable',
              sub: '2023 vs 2024 Demo',
            },
            {
              label: 'Public Charging Stations',
              value: formatNumber(stations.length),
              sub: 'Sample Demo Records',
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow transition-shadow"
            >
              <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
              <p className="mt-2 text-2xl font-bold text-navy-900 tabular-nums">{kpi.value}</p>
              <p className="mt-1 text-[11px] text-slate-400">{kpi.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* C. Explore Vehicle Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-navy-900 mb-6">Explore Vehicle Categories</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              title: 'Electric Cars',
              desc: 'Compare SUVs, hatchbacks, and sedans with CCS2 fast charging and LFP/NMC packs.',
              to: '/explore?category=Electric%20Car',
              count: vehicles.filter((v) => v.category === 'Electric Car').length,
            },
            {
              title: 'Electric Scooters',
              desc: 'Urban commuters from Ola, Ather, TVS, and Bajaj with low running costs.',
              to: '/explore?category=Electric%20Scooter',
              count: vehicles.filter((v) => v.category === 'Electric Scooter').length,
            },
            {
              title: 'Electric Motorcycles',
              desc: 'Performance and commuter e-motorcycles engineered for Indian roads.',
              to: '/explore?category=Electric%20Motorcycle',
              count: vehicles.filter((v) => v.category === 'Electric Motorcycle').length,
            },
          ].map((cat) => (
            <Link
              key={cat.title}
              to={cat.to}
              className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:border-electric-500 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between">
                <Car className="h-6 w-6 text-electric-600" />
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                  {cat.count} models
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-navy-900 group-hover:text-electric-600">
                {cat.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* D. Popular EVs */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-navy-900">Popular EVs in India</h2>
            <p className="text-sm text-slate-600">
              Verified OEM specifications and ex-showroom pricing
            </p>
          </div>
          <Link
            to="/explore"
            className="text-sm font-semibold text-electric-600 hover:text-electric-700 inline-flex items-center gap-1"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popularVehicles.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
      </section>

      {/* E. Market Trends */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-navy-900">Market Trends (Demonstration)</h2>
          <p className="text-sm text-slate-600">
            Registration growth, state-wise adoption, and leading manufacturers
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-navy-900 mb-4">
              EV Registration Growth (2023 vs 2024)
            </h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={yearlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="total" stroke="#2563eb" strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-navy-900 mb-4">
              Two-Wheeler vs Four-Wheeler Trends
            </h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={twoVsFourTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="2W" name="2-Wheelers" fill="#2563eb" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="4W" name="4-Wheelers" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-navy-900 mb-4">Top States by Adoption</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stateData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis dataKey="state" type="category" width={95} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="total" fill="#0f2744" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-navy-900 mb-4">Leading Manufacturers</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mfgData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="manufacturer" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="registrations" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* F. Research Highlights */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-navy-900">Research Highlights</h2>
          <Link
            to="/research"
            className="text-sm font-semibold text-electric-600 hover:text-electric-700 inline-flex items-center gap-1"
          >
            Open Research Lab <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {reports.map((r) => (
            <div key={r.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-medium text-electric-600">{r.category}</span>
                <VerificationBadge status={r.verificationStatus} />
              </div>
              <h3 className="text-base font-semibold text-navy-900">{r.title}</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">{r.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* G. Why EV Mantra? */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-navy-900 p-8 sm:p-10 text-white">
          <h2 className="text-2xl font-bold mb-6">Why EV Mantra?</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: 'Verified Information',
                desc: 'Every specification is tagged with its source, date, and verification status.',
              },
              {
                icon: CheckCircle2,
                title: 'Data-Driven Comparisons',
                desc: 'Side-by-side specs with explicit missing-data indicators—never treated as zero.',
              },
              {
                icon: Calculator,
                title: 'Transparent Calculations',
                desc: 'Open TCO formulas for petrol vs EV running costs and break-even timelines.',
              },
              {
                icon: Battery,
                title: 'Research-Focused Insights',
                desc: 'Battery chemistry, charging infrastructure, and state-level adoption indices.',
              },
            ].map((item) => (
              <div key={item.title} className="space-y-2">
                <item.icon className="h-6 w-6 text-cyan-400" />
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
