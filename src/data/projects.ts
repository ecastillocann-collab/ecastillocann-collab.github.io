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
    id: 'northbank-311',
    number: '01',
    title: 'Northbank 311 — Microsoft Fabric Lakehouse Analytics',
    subtitle: 'Flagship case study',
    summary:
      'End-to-end Fabric lakehouse over 1,000,000 synthetic service requests: SHA-256 source checks, a quarantining data-quality gate, idempotent Delta Lake MERGE, release-versioned gold tables, T-SQL review and a Power BI PBIP report ending in a staffing recommendation.',
    stack: ['Microsoft Fabric', 'OneLake', 'PySpark', 'Delta Lake', 'Data Factory', 'T-SQL', 'Power BI PBIP', 'DAX'],
    status: 'Live',
    repoUrl: 'https://github.com/ecastillocann-collab/northbank-311-fabric-analytics',
  },
  {
    id: 'ontario-grid-forecasting',
    number: '02',
    title: 'Ontario Grid Load Forecasting & Peak Anomaly Pipeline',
    subtitle: 'Python + DuckDB + scikit-learn + Power BI PBIP/TMDL',
    summary:
      'Live IESO hourly demand and Open-Meteo weather feed a 12-month walk-forward backtested 7-day hourly forecast (3.56% MAPE vs 6.57% seasonal baseline), weather-adjusted peak anomaly detection, a Gold star schema and a 3-page Power BI PBIP/TMDL report.',
    stack: ['Python', 'DuckDB', 'Parquet', 'scikit-learn', 'Power BI PBIP/TMDL', 'GitHub Actions'],
    status: 'Live',
    repoUrl: ONTARIO_GRID_REPO,
  },
  {
    id: 'commerce-margin-warehouse',
    number: '03',
    title: 'Multi-Channel Commerce & Margin Warehouse',
    subtitle: 'dbt + Kimball SCD2 + CI/CD + Power BI',
    summary:
      'A Kimball-style warehouse modelled in dbt, with Type 2 slowly changing dimensions, tested CI/CD deployment and a Power BI margin layer across sales channels.',
    stack: ['dbt', 'SQL', 'Kimball', 'SCD Type 2', 'CI/CD', 'Power BI'],
    status: 'Queued',
  },
  {
    id: 'saas-revenue-retention',
    number: '04',
    title: 'SaaS Revenue, Retention & Unit Economics',
    subtitle: 'Power BI PBIP / TMDL Flagship',
    summary:
      'A source-controlled Power BI semantic model in PBIP and TMDL covering recurring revenue, cohort retention and unit economics, built for review like application code.',
    stack: ['Power BI PBIP', 'TMDL', 'DAX', 'Dimensional Modeling'],
    status: 'Queued',
  },
]
