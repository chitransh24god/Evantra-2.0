import { Link } from 'react-router-dom';
import { ShieldCheck, Database, Cpu } from 'lucide-react';

export function About() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-navy-900">About EV MANTRA 2.0</h1>
        <p className="mt-2 text-base text-slate-600">
          Understand. Compare. Analyse. Electrify. — India&apos;s Electric Vehicle Intelligence
          Platform.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4 text-sm text-slate-700 leading-relaxed">
        <p>
          EV MANTRA 2.0 is built to bridge the gap between consumer EV discovery and rigorous
          mobility market research in India. Unlike generic automotive portals, every specification,
          cost calculation, and registration dataset is structured with explicit source attribution,
          reporting periods, and verification status.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          <div className="rounded-lg bg-slate-50 p-4">
            <ShieldCheck className="h-5 w-5 text-electric-600 mb-2" />
            <h2 className="font-semibold text-navy-900 text-xs">Research Ethics</h2>
            <p className="text-xs text-slate-600 mt-1">
              No fabricated prices, no invented registration numbers, and clear demonstration labels.
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <Database className="h-5 w-5 text-electric-600 mb-2" />
            <h2 className="font-semibold text-navy-900 text-xs">Modular Data Layer</h2>
            <p className="text-xs text-slate-600 mt-1">
              Static JSON today for GitHub Pages; decoupled service layer ready for FastAPI +
              PostgreSQL.
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <Cpu className="h-5 w-5 text-electric-600 mb-2" />
            <h2 className="font-semibold text-navy-900 text-xs">AI-Ready Architecture</h2>
            <p className="text-xs text-slate-600 mt-1">
              Deterministic local assistant prepared for future LLM and RAG integration.
            </p>
          </div>
        </div>
      </div>

      <div>
        <Link to="/sources" className="text-sm font-semibold text-electric-600 hover:underline">
          View Data Sources &amp; Methodology →
        </Link>
      </div>
    </div>
  );
}
