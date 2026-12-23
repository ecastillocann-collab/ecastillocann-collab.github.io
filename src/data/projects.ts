/**
 * Portfolio project registry.
 *
 * The "Projects" grid renders directly from this array. To ship a new case
 * study, flip its `status` to 'Live' and add a `repoUrl` (and optionally a
 * `liveUrl`), or a `caseStudyAnchor` pointing at an in-page case study section.
 * Cards without status 'Live' are rendered as non-linked slots.
 */
import { ONTARIO_GRID_REPO } from './ontarioGrid'

export type ProjectStatus = 'Live' | 'In Progress' | 'Queued'

export interface Project {
  /** Stable slug, used as React key and anchor id. */
  id: string
  /** Display number, zero-padded (e.g. "01"). */
  number: string
  title: string
  /** Short qualifier shown under the title. */
  subtitle?: string
  summary: string
  stack: string[]
  status: ProjectStatus
  repoUrl?: string
  liveUrl?: string
  /** In-page case study section id (without "#"). Takes precedence over external links. */
  caseStudyAnchor?: string
  /** Small monospace note shown on the card, e.g. repository publication status. */
  statusNote?: string
}

export const projects: Project[] = [
  {
    id: 'ontario-grid-forecasting',
    number: '01',
    title: 'Ontario Grid Load Forecasting & Peak Anomaly Pipeline',
    subtitle: 'Flagship case study · Live IESO + Open-Meteo APIs',
    summary:
      'A live daily automated pipeline on $0/mo serverless DuckDB + GitHub Actions compute. Cutting On-Peak forecast error by 35.6% (5.01% vs 7.78% MAPE; 1,060.86\u00a0MW overall RMSE) gives a tighter hourly picture for Ontario grid reserve and peaker scheduling ahead of extreme weather — the Derecho, cold snaps and heatwaves its anomaly monitor caught.',
    stack: ['Python', 'DuckDB', 'Parquet', 'scikit-learn', 'Power BI PBIP/TMDL', 'GitHub Actions'],
    status: 'Live',
    repoUrl: ONTARIO_GRID_REPO,
    caseStudyAnchor: 'flagship',
  },
  {
    id: 'northbank-311',
    number: '02',
    title: 'Northbank 311 — Microsoft Fabric Lakehouse Analytics',
    subtitle: 'Microsoft Fabric F2 medallion portfolio project',
    summary:
      'Fabric F2 medallion build over 1,000,000 synthetic service requests: measured 83s full run, idempotent Delta Lake MERGE and late-closure reconciliation, designed to transfer directly to municipal 311 and public-sector caseload operations like OPAAC. Ends in a 90-day pilot crew recommendation for Eastbank Roads: 1,239 requests aged 30+ days, 39.7% of the city aged backlog.',
    stack: ['Microsoft Fabric', 'OneLake', 'PySpark', 'Delta Lake', 'Data Factory', 'T-SQL', 'Power BI PBIP', 'DAX'],
    status: 'Live',
    repoUrl: 'https://github.com/ecastillocann-collab/northbank-311-fabric-analytics',
    caseStudyAnchor: 'case-study-northbank-311',
  },
  {
    id: 'saas-benchmark',
    number: '03',
    title: 'Public Software & SaaS Margin & Efficiency Benchmark',
    subtitle: 'Live SEC EDGAR + FRED + BLS APIs · dbt Core Kimball + SCD2',
    summary:
      'Live public APIs (SEC EDGAR XBRL, FRED 10Y Treasury, BLS software employment & CPI-U) into DuckDB and a dbt Core Kimball star schema with SCD2 snapshots: 49 US-GAAP software peers, 1,583 scored company-quarters, 58/58 dbt build and 21/21 pytest passing, $0/mo weekly GitHub Actions refresh. Across the ZIRP → Higher-for-Longer shift, median peer YoY growth fell 13.00 pp while GAAP operating margin expanded 8.89 pp.',
    stack: ['Python', 'DuckDB', 'dbt Core', 'Kimball', 'SCD Type 2', 'Power BI PBIP/TMDL', 'GitHub Actions'],
    status: 'Live',
    repoUrl: 'https://github.com/ecastillocann-collab/saas-benchmark-dbt-portfolio',
    caseStudyAnchor: 'case-study-saas-benchmark',
  },
]
