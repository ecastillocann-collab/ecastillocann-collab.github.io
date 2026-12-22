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
      'A live daily automated pipeline on $0/mo serverless DuckDB + GitHub Actions compute. Cutting On-Peak forecast error by 50.8% (3.83% vs 7.78% MAPE; 753 MW overall RMSE) gives a tighter hourly picture for Ontario grid reserve and peaker scheduling ahead of extreme weather — the Derecho, cold snaps and heatwaves its anomaly monitor caught.',
    stack: ['Python', 'DuckDB', 'Parquet', 'scikit-learn', 'Power BI PBIP/TMDL', 'GitHub Actions'],
    status: 'Live',
    repoUrl: ONTARIO_GRID_REPO,
    caseStudyAnchor: 'flagship',
  },
  {
    id: 'northbank-311',
    number: '02',
    title: 'Northbank 311 — Microsoft Fabric Lakehouse Analytics',
    subtitle: 'Enterprise Microsoft Fabric F2 medallion reference architecture',
    summary:
      'Fabric F2 medallion build over 1,000,000 synthetic service requests: 83s full run, idempotent Delta Lake MERGE and late-closure reconciliation, designed to transfer directly to municipal 311 and public-sector caseload operations like OPAAC. Ends in a 90-day pilot crew recommendation for Eastbank Roads: 1,239 requests aged 30+ days, 39.7% of the city aged backlog.',
    stack: ['Microsoft Fabric', 'OneLake', 'PySpark', 'Delta Lake', 'Data Factory', 'T-SQL', 'Power BI PBIP', 'DAX'],
    status: 'Live',
    repoUrl: 'https://github.com/ecastillocann-collab/northbank-311-fabric-analytics',
    caseStudyAnchor: 'case-study-northbank-311',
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
