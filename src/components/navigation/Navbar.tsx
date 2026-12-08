import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Zap,
  Search,
  Bookmark,
  GitCompare,
  Menu,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore EVs' },
  { to: '/compare', label: 'Compare EVs' },
  { to: '/calculator', label: 'Cost Calculator' },
  { to: '/charging', label: 'Charging Network' },
  { to: '/battery', label: 'Battery Intelligence' },
  { to: '/analytics', label: 'EV Analytics' },
  { to: '/research', label: 'Research Lab' },
  { to: '/about', label: 'About Us' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { bookmarks, compareIds } = useApp();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-cyan-400">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-navy-900">EV MANTRA</span>
              <span className="ml-1.5 rounded bg-electric-50 px-1.5 py-0.5 text-[10px] font-semibold text-electric-700 border border-electric-200">
                2.0
              </span>
            </div>
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xs relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search EVs, OEMs..."
              aria-label="Global EV search"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-1.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-electric-500 focus:bg-white focus:outline-none"
            />
          </form>

          <div className="flex items-center gap-2">
            <Link
              to="/explore?saved=true"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              title="Saved Vehicles"
            >
              <Bookmark className="h-4 w-4 text-navy-800" />
              <span className="hidden sm:inline">Saved</span>
              <span className="rounded-full bg-slate-100 px-1.5 py-0.2 text-[11px] font-semibold text-navy-900">
                {bookmarks.length}
              </span>
            </Link>

            <Link
              to="/compare"
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-navy-800"
              title="Compare Vehicles"
            >
              <GitCompare className="h-4 w-4 text-cyan-400" />
              <span className="hidden sm:inline">Compare</span>
              <span className="rounded-full bg-white/15 px-1.5 py-0.2 text-[11px] font-semibold">
                {compareIds.length}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-1 border-t border-slate-100 py-2 overflow-x-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-navy-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-navy-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-3">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search EVs, OEMs..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm"
            />
          </form>
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-xs font-medium ${
                    isActive ? 'bg-navy-900 text-white' : 'text-slate-700 bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
