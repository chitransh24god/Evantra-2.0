import { useState } from 'react';
import { BookOpen, Bot, Send } from 'lucide-react';
import { getEvPolicies, getResearchReports } from '../services/dataService';
import { askEvAssistant } from '../services/aiAssistantService';
import { VerificationBadge } from '../components/common/VerificationBadge';

const INDICES = [
  {
    name: '1. EV Adoption Index',
    variables: 'EV registrations, EV share of total vehicles, YoY growth',
    methodology: 'Weighted composite of state-level EV registration volume and growth rate.',
    period: '2023–2024 (Demo)',
    missing: 'Population-adjusted per-capita normalization pending Census 2021+ update.',
  },
  {
    name: '2. Charging Infrastructure Index',
    variables: 'Public stations, EV-to-charger ratio, geographic coverage',
    methodology: 'Evaluates charger density relative to registered EV fleet.',
    period: '2025 Demo',
    missing: 'Real-time OCPP uptime and private/captive chargers.',
  },
  {
    name: '3. Battery Value Index',
    variables: 'Battery capacity (kWh), Ex-showroom price, Battery warranty, Claimed range',
    methodology: 'Compares ₹ per kWh and km per kWh across vehicle segments.',
    period: '2025 Verified Catalog',
    missing: 'Standardized real-world WLTP/MIDC cycle parity across 2W and 4W.',
  },
  {
    name: '4. EV Affordability Index',
    variables: 'Purchase price, Running cost/km, Annual savings, TCO',
    methodology: 'Evaluates 7-year TCO break-even against comparable ICE vehicles.',
    period: '2025 Model',
    missing: 'State-specific road tax waivers and insurance differentials.',
  },
  {
    name: '5. Manufacturer Growth Index',
    variables: 'Registration growth, Market share, Category presence',
    methodology: 'Tracks OEM registration momentum across 2W, 3W, and 4W.',
    period: '2023–2024 (Demo)',
    missing: 'Factory dispatch vs retail VAHAN lag.',
  },
];

export function ResearchLab() {
  const reports = getResearchReports();
  const policies = getEvPolicies();
  const [question, setQuestion] = useState('');
  const [chat, setChat] = useState<{ q: string; a: string; sources: string[] }[]>([]);

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    const res = askEvAssistant(question);
    setChat((prev) => [{ q: question, a: res.answer, sources: res.sources }, ...prev]);
    setQuestion('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      <div>
        <h1 className="text-2xl font-bold text-navy-900">EV Research Lab</h1>
        <p className="text-sm text-slate-600">
          Research reports, transparent Intelligence Indices, policy tracker, and AI-ready
          research assistant.
        </p>
      </div>

      {/* Research Reports */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-electric-600" />
          Research Reports (Demonstration)
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {reports.map((r) => (
            <div key={r.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-electric-600">{r.category}</span>
                  <VerificationBadge status={r.verificationStatus} />
                </div>
                <h3 className="text-base font-bold text-navy-900">{r.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{r.summary}</p>
                <ul className="list-disc pl-4 text-xs text-slate-700 space-y-1 pt-2">
                  {r.keyFindings.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
              <p className="text-[11px] text-slate-400 border-t border-slate-100 pt-2">
                Published: {r.publicationDate} · Sources: {r.dataSources.join(', ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5 Intelligence Indices */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-navy-900">EV Mantra Intelligence Indices</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {INDICES.map((idx) => (
            <div key={idx.name} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-2">
              <h3 className="text-sm font-bold text-navy-900">{idx.name}</h3>
              <p className="text-xs text-slate-600">
                <strong>Variables:</strong> {idx.variables}
              </p>
              <p className="text-xs text-slate-600">
                <strong>Methodology:</strong> {idx.methodology}
              </p>
              <p className="text-xs text-slate-500">
                <strong>Period:</strong> {idx.period}
              </p>
              <p className="text-[11px] text-amber-800 bg-amber-50 rounded p-2">
                <strong>Known Gap:</strong> {idx.missing}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Policy Tracker */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-navy-900">EV Policy Tracker</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {policies.map((p) => (
            <div key={p.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-2">
              <span className="text-xs font-semibold text-electric-600">{p.stateOrCentral}</span>
              <h3 className="text-sm font-bold text-navy-900">{p.title}</h3>
              <p className="text-xs text-slate-600">{p.summary}</p>
              <p className="text-[11px] text-slate-400">Effective: {p.effectivePeriod}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI-Ready Assistant */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-electric-600" />
          <h2 className="text-lg font-bold text-navy-900">EV Research Assistant (Local Data)</h2>
        </div>
        <p className="text-xs text-slate-600">
          Ask about LFP vs NMC batteries, state-wise adoption, budget EVs, or petrol vs EV savings.
        </p>
        <form onSubmit={handleAsk} className="flex gap-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g., What are the differences between LFP and NMC batteries?"
            className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-electric-500 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
          >
            <Send className="h-3.5 w-3.5" /> Ask
          </button>
        </form>
        {chat.length > 0 && (
          <div className="space-y-3 pt-2">
            {chat.map((c, i) => (
              <div key={i} className="rounded-lg bg-slate-50 p-3 text-xs space-y-1 border border-slate-200">
                <p className="font-semibold text-navy-900">Q: {c.q}</p>
                <p className="text-slate-700 leading-relaxed">{c.a}</p>
                <p className="text-[11px] text-slate-400">Sources: {c.sources.join(', ')}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
