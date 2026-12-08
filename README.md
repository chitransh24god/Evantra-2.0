# EV MANTRA 2.0

**Understand. Compare. Analyse. Electrify.**

India's Electric Vehicle Intelligence Platform — combining EV discovery, side-by-side comparison, Total Cost of Ownership (TCO) analysis, battery intelligence, charging network mapping, and EV market analytics.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, React Router (`HashRouter`)
- **Charts:** Recharts
- **Maps:** Leaflet, React Leaflet, OpenStreetMap
- **Validation & Data:** Zod, PapaParse, LocalStorage, structured JSON datasets

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## GitHub Pages Deployment

1. Push this repository to GitHub on the `main` branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow will automatically build and deploy `dist/` to GitHub Pages.
4. `HashRouter` and relative `base: './'` in `vite.config.ts` ensure all routes and assets work under any repository subpath without 404s.

## Data Ethics & Architecture

- Verification badges (`Verified Source`, `Demonstration Data`, `Unverified`) are displayed across all modules.
- Missing specifications are never treated as zero.
- `src/services/dataService.ts` decouples UI from local JSON so a FastAPI + PostgreSQL backend can be connected later.
