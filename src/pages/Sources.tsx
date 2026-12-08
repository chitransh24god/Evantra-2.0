import { ExternalLink } from 'lucide-react';
import { getDataSources } from '../services/dataService';

export function Sources() {
  const sources = getDataSources();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-navy-900">Data Sources &amp; Methodology</h1>
        <p className="mt-1 text-sm text-slate-600">
          Transparency standards, official Indian EV data sources, and disclaimer.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {sources.map((s) => (
          <div key={s.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-navy-900">{s.name}</h2>
                <p className="text-xs text-electric-600">{s.organization}</p>
              </div>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-electric-600"
                aria-label={`Visit ${s.name}`}
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <p className="text-xs text-slate-600">
              <strong>Coverage:</strong> {s.coverage}
            </p>
            <p className="text-xs text-slate-600">
              <strong>Notes:</strong> {s.notes}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-3 text-xs text-slate-600 leading-relaxed">
        <h2 className="text-sm font-bold text-navy-900">Disclaimer &amp; Privacy</h2>
        <p>
          All demonstration datasets (marked with &ldquo;Demonstration Data&rdquo;) are illustrative
          and intended to showcase analytics and mapping workflows. Vehicle specifications are
          sourced from official OEM disclosures and are subject to change.
        </p>
        <p>
          EV MANTRA 2.0 runs entirely in your browser as a static application. Bookmarks, saved
          comparisons, and locally imported CSV files are stored in your browser&apos;s LocalStorage
          and are never transmitted to any external server.
        </p>
      </div>
    </div>
  );
}
