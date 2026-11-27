[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/cocolats18-svg/best-national-statistics-site-20261126-0539-entry/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/cocolats18-svg/best-national-statistics-site-20261126-0539-entry/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# Nusantara Statistics — Indonesia in numbers

An original, independent national statistics site for **Indonesia**, built for the [make.fun "Make the best national statistics site" bounty](https://make.fun/c/best-national-statistics-site-20261126-0539). It runs entirely from its own static files: no build step, no network requests, desktop and phone layouts.

## What it covers

- **Home** — headline indicators (population, GDP, growth, poverty, unemployment, life expectancy), population and GDP charts, at-a-glance table
- **Population** — 2015–2024 trend chart, age-structure donut, poverty series
- **Economy** — GDP bar chart with a level/growth toggle, sector-share donut, inflation and unemployment trend charts, employment by sector
- **Health** — life expectancy (men / all / women), HDI 75.02, stunting
- **Education** — expected vs mean years of schooling, enrolment, pupil–teacher ratios
- **Environment & Energy** — CO₂ per person, renewable electricity share, coal, nickel
- **Regions** — the twelve largest provinces: searchable, sortable, filterable by island, with a comparison chart
- **About & methodology** — how figures are chosen and the full source list

Every figure carries its source and year (BPS — Statistics Indonesia, World Bank, IMF, Ministry of Health, Ember, Global Carbon Budget, Ministry of Energy and Mineral Resources).

## How to run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

Or any static server with `app/` at its root. Charts are hand-drawn on canvas (no libraries); all data lives in `app/data.js`.

## Handing it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, stdlib only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`. Run it twice — both runs write byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
