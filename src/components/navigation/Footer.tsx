import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-slate-300 mt-16">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 text-white mb-3">
              <Zap className="h-5 w-5 text-cyan-400" />
              <span className="font-bold tracking-tight">EV MANTRA 2.0</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Understand. Compare. Analyse. Electrify. India&apos;s Electric Vehicle Intelligence
              Platform for consumers, analysts, and mobility researchers.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Explore Vehicles
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/explore?category=Electric%20Car" className="hover:text-cyan-400">
                  Electric Cars
                </Link>
              </li>
              <li>
                <Link to="/explore?category=Electric%20Scooter" className="hover:text-cyan-400">
                  Electric Scooters
                </Link>
              </li>
              <li>
                <Link to="/explore?category=Electric%20Motorcycle" className="hover:text-cyan-400">
                  Electric Motorcycles
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-cyan-400">
                  Compare EVs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Research &amp; Tools
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/calculator" className="hover:text-cyan-400">
                  EV Cost Calculator
                </Link>
              </li>
              <li>
                <Link to="/analytics" className="hover:text-cyan-400">
                  EV Analytics Dashboard
                </Link>
              </li>
              <li>
                <Link to="/research" className="hover:text-cyan-400">
                  EV Research Lab &amp; Indices
                </Link>
              </li>
              <li>
                <Link to="/sources" className="hover:text-cyan-400">
                  Data Sources &amp; Methodology
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Governance &amp; Contact
            </h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>Contact: research@evmantra.example.in</li>
              <li>
                <Link to="/about" className="hover:text-cyan-400">
                  About EV Mantra
                </Link>
              </li>
              <li>
                <Link to="/sources" className="hover:text-cyan-400">
                  Disclaimer &amp; Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col sm:flex-row justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} EV MANTRA. Static Research Edition.</p>
          <p>
            Demonstration analytics &amp; sample charging records are clearly labeled. Verify OEM
            pricing before purchase.
          </p>
        </div>
      </div>
    </footer>
  );
}
