import { HashRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/navigation/Footer';
import { Home } from './pages/Home';
import { ExploreEVs } from './pages/ExploreEVs';
import { EVDetails } from './pages/EVDetails';
import { CompareEVs } from './pages/CompareEVs';
import { CostCalculator } from './pages/CostCalculator';
import { ChargingNetwork } from './pages/ChargingNetwork';
import { BatteryIntelligence } from './pages/BatteryIntelligence';
import { EVAnalytics } from './pages/EVAnalytics';
import { ResearchLab } from './pages/ResearchLab';
import { About } from './pages/About';
import { Sources } from './pages/Sources';

export function App() {
  return (
    <AppProvider>
      <HashRouter>
        <div className="min-h-screen flex flex-col bg-slate-50">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<ExploreEVs />} />
              <Route path="/vehicles/:id" element={<EVDetails />} />
              <Route path="/compare" element={<CompareEVs />} />
              <Route path="/calculator" element={<CostCalculator />} />
              <Route path="/charging" element={<ChargingNetwork />} />
              <Route path="/battery" element={<BatteryIntelligence />} />
              <Route path="/analytics" element={<EVAnalytics />} />
              <Route path="/research" element={<ResearchLab />} />
              <Route path="/about" element={<About />} />
              <Route path="/sources" element={<Sources />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </AppProvider>
  );
}

export default App;
