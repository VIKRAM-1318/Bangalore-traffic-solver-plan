# BUTS — Bengaluru Unified Traffic System

An interactive, single-page blueprint for re-engineering Bengaluru's 2,800
traffic intersections: an edge-first, RL-adaptive mobility plan presented as
a joint proposal between a senior distributed-systems engineer and Bengaluru
Traffic Operations (BTP / BBMP). It is a **planning and visualisation site,
not a live traffic system** — every number on the page comes from the static
dataset in `src/data/butsData.js`; there is no backend, no live sensor feed,
and no API.

## Key Features

- **Interactive traffic simulation** (`src/components/TrafficSimCanvas.jsx`) —
  a canvas map of six junctions (Hebbal, KR Circle, Silk Board, Marathahalli,
  Whitefield, Bellandur) with 42 animated vehicles. Toggle between
  *Legacy Fixed* (fixed 180 s signal cycles, ~13.8 km/h) and
  *BUTS RL-Adaptive* (~29.4 km/h, 18 min / 10 km), or dispatch a 108
  ambulance to trigger a DSRC green corridor.
- **Corridor command matrix** (`CorridorMatrix.jsx`) — five choke points
  (Central Silk Board, ORR Bellandur–Marathahalli, Hebbal Flyover,
  KR Circle & CBD, Whitefield / Tin Factory), each with field reality,
  sensor deployment, AI control policy, and before/after KPIs.
- **9-layer architecture explorer** (`ArchitectureExplorer.jsx`) — L1 Data
  Ingestion through L9 Edge Cases & Fail-Safes, each with its stack, systems
  spec, and Traffic Department operational rule.
- **Economics & ROI** (`EconomicsSection.jsx`) — year switcher (Y1–Y3) over a
  ₹1,150 Cr three-year capex plan (Y1 ₹440 Cr / Y2 ₹380 Cr / Y3 ₹330 Cr)
  against 8 revenue streams (3-yr ₹1,291.9 Cr). Net position by year:
  Y1 −₹294.6 Cr, Y2 −₹11.6 Cr, Y3 +₹448.1 Cr — Year 3 is the first
  cash-flow-positive year.
- **90-day execution roadmap** (`RoadmapSection.jsx`) — Day 30 / 60 / 90 /
  Year 1–3 phases plus the 48-person joint engineering × traffic-operations
  taskforce roster.

## Technology Stack

| Layer | Technology |
| --- | --- |
| UI | React 18.2, React DOM 18.2 |
| Build | Vite 5.2, `@vitejs/plugin-react` 4.2.1 |
| Language | JavaScript (ES modules, JSX), CSS |
| CI / hosting | GitHub Actions → GitHub Pages (see Deployment) |
| Runtime | Node.js 20 in CI; any modern browser at runtime |

## Repository Structure

```text
.
├── .github/workflows/pages.yml   # Build (npm ci, npm test, npm run build) + deploy dist/ to Pages
├── index.html                    # Entry HTML, Google Fonts (Inter, JetBrains Mono, Space Grotesk)
├── package.json                  # Scripts: dev / build / preview / test
├── scripts/smoke-test.mjs        # Dependency-free checks on butsData.js totals
├── src/
│   ├── main.jsx                  # React entry point
│   ├── App.jsx                   # Page assembly: hero, manifesto, sections, footer
│   ├── index.css                 # Theme, layout, responsive breakpoints
│   ├── data/butsData.js          # All content: metrics, corridors, layers, budget, revenue, roadmap
│   └── components/
│       ├── TrafficSimCanvas.jsx  # Canvas traffic simulation
│       ├── CorridorMatrix.jsx    # Corridor selector + detail panel
│       ├── ArchitectureExplorer.jsx
│       ├── EconomicsSection.jsx  # Year-switchable budget/revenue view
│       └── RoadmapSection.jsx
└── vite.config.js                # React plugin; base '/Bangalore-traffic-solver-plan/' for Pages
```

## Installation and Configuration

No environment variables, secrets, or backend services are required.

```bash
npm ci          # install dependencies (Node 20 recommended)
npm run dev     # local dev server (Vite)
npm run build   # production build into dist/
npm run preview # serve the production build locally
npm test        # dependency-free smoke test of the planning data
```

## Usage

Open the site and scroll through the five numbered sections, or use the
navbar: **Joint Blueprint** (manifesto) → **Corridors** → **9-Layer Stack** →
**Economics** → **90-Day Plan**. In the hero simulation, switch between
*Legacy Fixed* and *BUTS RL-Adaptive* to compare flow, then press
**Dispatch 108 Ambulance** to see the emergency green corridor. In
Economics, switch Year 1 / 2 / 3 to see that year's budget, revenue, and net
position.

## Testing

```bash
npm test   # node scripts/smoke-test.mjs
```

The smoke test imports `src/data/butsData.js` and asserts, among other
things: 5 corridors with 3 before/after KPIs each, 9 architecture layers
(L1–L9), budget rows summing to their stated totals (3-yr ₹1,150 Cr), 8
revenue streams (Y1 ₹145.4 Cr / Y2 ₹368.4 Cr / Y3 ₹778.1 Cr), negative net
in Y1 and Y2 and positive net in Y3, and a 48-person team roster. It runs in
CI before the build, so a data edit that breaks a displayed total fails the
deploy.

## Deployment

Pushes to `main` run `.github/workflows/pages.yml`: checkout → Node 20 →
`npm ci` → `npm test` → `npm run build` → upload `dist/` as the Pages
artifact → deploy. The site is served at
`https://vikram-1318.github.io/Bangalore-traffic-solver-plan/` (project
Pages URL; the first successful run of the new workflow publishes it).

Two details matter and both were broken before this pass: the old workflow
(`static.yml`) uploaded the raw repository with no build step, so the
deployed page referenced unbuilt JSX; and `vite.config.js` had no `base`,
so built assets would have been requested from `/assets/...` instead of
`/Bangalore-traffic-solver-plan/assets/...` and returned 404.

## Security

- No secrets, credentials, API keys, or connection strings exist anywhere in
  the repo (verified by reading every tracked source/config file). There is
  nothing to put in a `.env` file, so no `.env.example` is shipped.
- `.gitignore` excludes `node_modules/`, `dist/`, logs, editor files, and
  `.env*` files; `node_modules/` and `dist/` are not tracked.
- The only external requests at runtime are Google Fonts stylesheets and the
  footer link to this GitHub repository. No user data is collected, stored,
  or sent anywhere.

## Limitations and Future Development

- **All figures are planning targets, not measured results.** The −40%
  congestion cut, ₹8,000+ Cr macro ROI, corridor KPIs, and revenue streams
  are proposal numbers in `butsData.js`; none is backed by a live pilot.
- **The simulation is illustrative**, not a traffic model — vehicle speeds,
  signal cycles, and the ambulance corridor are fixed constants in
  `TrafficSimCanvas.jsx`.
- **No live data.** There are no feeds from BTP, BMTC, BMRCL, IMD, or BBMP;
  wiring any of those in would need credentials and a backend, which this
  repo deliberately does not have.
- **Mobile nav:** below 1024 px the navbar links are hidden with no menu
  replacement (known issue, not yet fixed).
- **Accessibility:** the simulation canvas has no text alternative for its
  live state; the telemetry footer duplicates the key numbers as text.
- The local build was **not** run during this pass (see the report); the
  first CI run of the new workflow is the verification that the build works.
