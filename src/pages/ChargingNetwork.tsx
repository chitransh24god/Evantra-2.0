import { useMemo, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Upload, MapPin } from 'lucide-react';
import { getChargingStations } from '../services/dataService';
import { parseStationsCsv } from '../services/csvService';
import { storage } from '../utils/storage';
import { useApp } from '../context/AppContext';
import { VerificationBadge } from '../components/common/VerificationBadge';

// Fix Leaflet default marker icons in Vite
const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = defaultIcon;

export function ChargingNetwork() {
  const { showToast } = useApp();
  const [stations, setStations] = useState(() => getChargingStations());
  const [cityFilter, setCityFilter] = useState('');
  const [operatorFilter, setOperatorFilter] = useState('All');
  const [connectorFilter, setConnectorFilter] = useState('All');
  const [powerFilter, setPowerFilter] = useState('All');
  const [importErrors, setImportErrors] = useState<string[]>([]);

  const operators = useMemo(
    () => ['All', ...Array.from(new Set(stations.map((s) => s.operator))).sort()],
    [stations]
  );

  const connectors = useMemo(
    () => ['All', ...Array.from(new Set(stations.flatMap((s) => s.connectorTypes))).sort()],
    [stations]
  );

  const filtered = useMemo(() => {
    return stations.filter((s) => {
      if (
        cityFilter.trim() &&
        !s.city.toLowerCase().includes(cityFilter.toLowerCase()) &&
        !s.state.toLowerCase().includes(cityFilter.toLowerCase())
      ) {
        return false;
      }
      if (operatorFilter !== 'All' && s.operator !== operatorFilter) return false;
      if (connectorFilter !== 'All' && !s.connectorTypes.includes(connectorFilter)) return false;
      if (powerFilter === 'fast' && s.capacityKw < 50) return false;
      if (powerFilter === 'standard' && s.capacityKw >= 50) return false;
      return true;
    });
  }, [stations, cityFilter, operatorFilter, connectorFilter, powerFilter]);

  const handleCsvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await parseStationsCsv(file);
    setImportErrors(res.errors);
    if (res.validRows.length > 0) {
      storage.setImportedStations(res.validRows);
      setStations(getChargingStations());
      showToast(`Imported ${res.validRows.length} stations locally`, 'success');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">EV Charging Network Explorer</h1>
          <p className="text-sm text-slate-600">
            Interactive India map with demonstration charging station records. Real-time
            availability is not claimed without a live OCPP feed.
          </p>
        </div>
        <VerificationBadge status="demonstration" />
      </div>

      {/* Filters + CSV Import */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <input
          type="text"
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          placeholder="Search city or state..."
          className="rounded-lg border border-slate-200 px-3 py-2 text-xs"
        />
        <select
          value={operatorFilter}
          onChange={(e) => setOperatorFilter(e.target.value)}
          aria-label="Filter by operator"
          className="rounded-lg border border-slate-200 px-3 py-2 text-xs bg-white"
        >
          {operators.map((op) => (
            <option key={op} value={op}>
              {op === 'All' ? 'All Operators' : op}
            </option>
          ))}
        </select>
        <select
          value={connectorFilter}
          onChange={(e) => setConnectorFilter(e.target.value)}
          aria-label="Filter by connector"
          className="rounded-lg border border-slate-200 px-3 py-2 text-xs bg-white"
        >
          {connectors.map((c) => (
            <option key={c} value={c}>
              {c === 'All' ? 'All Connectors' : c}
            </option>
          ))}
        </select>
        <select
          value={powerFilter}
          onChange={(e) => setPowerFilter(e.target.value)}
          aria-label="Filter by charging power"
          className="rounded-lg border border-slate-200 px-3 py-2 text-xs bg-white"
        >
          <option value="All">All Power Levels</option>
          <option value="fast">DC Fast (≥ 50 kW)</option>
          <option value="standard">Standard (&lt; 50 kW)</option>
        </select>
        <label className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-navy-900 cursor-pointer hover:bg-slate-100">
          <Upload className="h-3.5 w-3.5 text-electric-600" />
          Import Stations CSV (Local)
          <input type="file" accept=".csv" onChange={handleCsvUpload} className="hidden" />
        </label>
      </div>

      {importErrors.length > 0 && (
        <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
          <p className="font-semibold mb-1">CSV Validation Warnings:</p>
          <ul className="list-disc pl-4 space-y-0.5">
            {importErrors.slice(0, 5).map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Map */}
      <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm h-[420px]">
        <MapContainer center={[21.1458, 79.0882]} zoom={5} className="h-full w-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {filtered.map((s) => (
            <Marker key={s.id} position={[s.latitude, s.longitude]}>
              <Popup>
                <div className="text-xs space-y-1">
                  <p className="font-bold text-navy-900">{s.name}</p>
                  <p className="text-electric-600 font-medium">{s.operator}</p>
                  <p>
                    {s.address}, {s.city}, {s.state}
                  </p>
                  <p>
                    Connectors: {s.connectorTypes.join(', ')} ({s.capacityKw} kW)
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Source: {s.source} · {s.verificationStatus}
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Station Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <div key={s.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-electric-600">{s.operator}</p>
                <h3 className="text-sm font-bold text-navy-900">{s.name}</h3>
              </div>
              <MapPin className="h-4 w-4 text-slate-400 shrink-0" />
            </div>
            <p className="mt-1 text-xs text-slate-600">
              {s.address}, {s.city}, {s.state}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {s.connectorTypes.map((c) => (
                <span
                  key={c}
                  className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                >
                  {c}
                </span>
              ))}
              <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                {s.capacityKw} kW
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
