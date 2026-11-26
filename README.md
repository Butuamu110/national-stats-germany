# Germany in Numbers — national statistics portal

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Butuamu110/national-stats-germany/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Butuamu110/national-stats-germany/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An independent, offline-first statistics portal for Germany — population, GDP, industry, foreign trade, the 16 Länder and the Energiewende — built for the make.fun bounty **Best National Statistics Site** (`best-national-statistics-site-20261126-0539`).

Every figure is real and published, with its source institution and reference year shown on the page: 83.6 million people (Destatis, 31 Dec 2024), GDP €4,387 billion (Destatis, revised series), exports €1,560 billion, renewables at 54.4% of gross electricity consumption (AGEE-Stat, 2024), and all 16 Länder compared in a sortable, filterable table. Nothing is invented; the [Data & Sources](app/data.html) page lists all twelve sources and the methodology notes (including the 2022 census revision and the 2026 GDP revision).

## Pages

- `app/index.html` — home: 8 key indicators, switchable headline chart (population / GDP / renewables), at-a-glance facts
- `app/population.html` — population trend 2016–2025, age structure, five largest Länder
- `app/economy.html` — GDP trend and real growth, sector shares, foreign trade, labour market
- `app/regions.html` — all 16 Länder (sortable table + group filter + search) and the electricity mix (TWh / % toggle)
- `app/data.html` — full source list, methodology notes, about the site

## How it works

- Static site, no build step, no network, no external fonts (system font stack only).
- Charts are inline SVG drawn from the published figures (`app/charts.js`); all figures live in one place (`app/data.js`); all controls — tabs, sortable tables, filters, chart switchers — are wired in `app/app.js` and verified working in headless Chrome with zero console errors.
- Responsive: desktop 1280×800 and phone 390×844 layouts (see `screenshots/`).

## Run it locally

```sh
# serve the site
python3 -m http.server 8000 --directory app
# open http://localhost:8000/

# or build the hand-in output (what the judge runs)
MAKEFUN_OUTPUT_DIR=/tmp/out-stats-rojanon11-a node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`. Two runs produce byte-identical output.

## Design

Original design — deep pine green + amber on warm paper, with a thin black-red-gold rule as a quiet nod to the flag. It does not copy the branding or layout of Destatis or any other statistics site. The home page is the "dense dashboard" winner of an internal two-variant duel (dashboard vs. editorial): it puts four key indicators and the full trend chart in the first screen, keeps all five pages reachable by navigation, and carries the most working controls per screen.

## License

MIT — see [LICENSE](LICENSE).
