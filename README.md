# Erick Castillo-Canas — Portfolio

Single-page portfolio for remote Senior BI, Analytics Engineering and Data Engineering roles.

**Live site:** https://ecastillocann-collab.github.io/

## Case studies

1. **[Ontario Grid Load Forecasting & Peak Anomaly Pipeline](https://github.com/ecastillocann-collab/ontario-grid-forecast-pipeline)**: Python and DuckDB ingest IESO demand and Open-Meteo weather. A daily GitHub Actions workflow refreshes the 7-day hourly forecast, the peak anomaly detection and the Gold data behind a 3-page Power BI report.
2. **[Northbank 311 — Microsoft Fabric Lakehouse Analytics](https://github.com/ecastillocann-collab/northbank-311-fabric-analytics)**: a Microsoft Fabric F2 medallion portfolio project over 1,000,000 synthetic service requests, with idempotent Delta Lake `MERGE` and late-closure reconciliation. All records are synthetic and describe a fictional city.
3. **[Public Software & SaaS Margin & Efficiency Benchmark](https://github.com/ecastillocann-collab/saas-benchmark-dbt-portfolio)**: SEC EDGAR, FRED and BLS data in DuckDB, modelled with dbt Core into a Kimball star schema with SCD2 snapshots, covering 49 US-GAAP software peers.

## Sections

| No. | Section | Content |
| --- | --- | --- |
| – | Hero | Positioning, availability and a system card for the Ontario Grid pipeline |
| 01 | Ontario Grid | Case Study 01: metrics, report viewer, grid anomalies, architecture |
| 02 | Northbank 311 | Case Study 02: metrics, report viewer, staffing decision, architecture |
| 03 | SaaS Benchmark | Case Study 03: metrics, report viewer, findings, architecture |
| 04 | Projects | Card grid linking to the three case studies |
| 05 | Client systems | Two production client systems, Copperline and Handal C Plumbing, described in text with no repository links |
| 06 | Enterprise Impact | OPAAC work, described without internal data |
| 07 | Stack | Three-column capability matrix |
| 08 | Contact | Email, copy-email button and GitHub |

## Stack

Vite 7, React 19, TypeScript and Tailwind CSS 4. Inter and JetBrains Mono are self-hosted through `@fontsource-variable`. The build is fully static.

## Local development

```sh
npm install
npm run dev        # local dev server
npm run build      # type-check (tsc -b) + production build to dist/
npm run preview    # serve the built dist/ locally
```

## Editing content

| File | Content |
| --- | --- |
| `src/data/ontarioGrid.ts` | Ontario Grid report pages, metrics, anomalies, pipeline |
| `src/data/northbank.ts` | Northbank 311 report pages, metrics, pipeline |
| `src/data/saasBenchmark.ts` | SaaS Benchmark report pages, metrics, findings, pipeline |
| `src/data/projects.ts` | Project cards (typed `Project[]`) |
| `src/data/clientSystems.ts` | Client system panels (typed `ClientSystem[]`) |
| `src/data/site.ts` | Contact details and navigation links |

Section introductions, Enterprise Impact and Stack copy live in their components under `src/components/`.

To add a project card, append to `projects.ts`. Set `status` to `'Live'` and add a `repoUrl`, `liveUrl` or `caseStudyAnchor`; only Live cards are linked.

## Deployment

Every push to `main` runs `.github/workflows/deploy-pages.yml`, which builds the site and deploys `dist/` to GitHub Pages. The workflow can also be started manually.

- Images live in `public/images/` and are referenced as `./images/...`; `vite.config.ts` uses `base: './'`.
- `og:image` in `index.html` is the absolute URL https://ecastillocann-collab.github.io/images/01-grid-overview-forecast.png.
- `public/robots.txt` and `public/sitemap.xml` are copied to the site root.
