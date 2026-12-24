import type { DashboardView } from './dashboard'

export type { DashboardView }

export const NORTHBANK_REPO = 'https://github.com/ecastillocann-collab/northbank-311-fabric-analytics'

export const dashboards: DashboardView[] = [
  {
    id: 'service-operations',
    tab: '01 Service operations',
    title: 'Service operations',
    src: './images/01-service-operations.png',
    width: 1920,
    height: 1214,
    alt: 'Northbank 311 Service operations Power BI page, reporting period Apr 2024 – Mar 2026: 15,250 open requests, 3,119 open 30+ days, 20.5% aged share, 145 urgent 30+ days; monthly requests received vs closed; month-end backlog of open and 30+ day requests; top 8 teams by requests open for at least 30 days, led by Eastbank / Roads with 1,239; Eastbank / Roads holds 39.7% of the aged backlog.',
    caption:
      'Demand, closures and the age of outstanding work across Apr 2024 – Mar 2026. Eastbank / Roads holds 1,239 requests open 30+ days — 39.7% of the city’s aged backlog.',
  },
  {
    id: 'closure-corrections',
    tab: '02 Closure corrections',
    title: 'Closure corrections',
    src: './images/02-closure-corrections.png',
    width: 1920,
    height: 1214,
    alt: 'Northbank 311 Closure corrections Power BI page: initial backlog 19,250 (Release B, March 2026) vs revised backlog 15,250 (Release C, March 2026), change in backlog −4,000 (−20.8%), change in aged requests −910 (−22.6%); initial vs revised aged requests by district; March reconciliation 19,155 + 46,630 − 50,535 = 15,250; monthly revision history table comparing releases B and C.',
    caption:
      'Release B vs release C. 4,000 late-reported March closures restated by effective date: 19,155 + 46,630 − 50,535 = 15,250 open, aged backlog down 910.',
  },
  {
    id: 'team-performance',
    tab: '03 Team performance',
    title: 'Team performance',
    src: './images/03-team-performance.png',
    width: 1920,
    height: 1214,
    alt: 'Northbank 311 Team performance Power BI page: 15,250 open requests, 3,119 open 30+ days, 20.5% aged share, 145 urgent 30+ days; team workload table ranked by aged requests, Eastbank / Roads first with 1,951 open, 1,239 aged, 83 urgent aged, 63.5% aged share, Brookside / Lighting second with 426 aged; aged backlog by service led by Roads with 2,050; aged share by district led by Eastbank at 44.0%.',
    caption:
      'Teams ranked by requests open 30+ days at month end. Eastbank / Roads: 1,239 aged of 1,951 open (63.5%), 83 urgent aged — 813 ahead of Brookside / Lighting.',
  },
]

export const metrics = [
  { value: '1,000,000', label: 'Synthetic service requests', detail: 'Apr 2024 – Mar 2026' },
  { value: 'F2', label: 'Fabric capacity', detail: 'Canada East' },
  { value: '83s', label: 'Full run (F2), measured', detail: 'Ingest → validate → merge → aggregate' },
  { value: 'MERGE', label: 'Idempotent Delta Lake', detail: 'Update only if revision is newer' },
  { value: '36', label: 'Invalid rows quarantined', detail: 'nb311_rejects' },
  { value: '4,000', label: 'Late March closures', detail: 'Restated cleanly by effective date' },
] as const

export const pipeline = [
  { step: '01', label: 'OneLake', detail: 'Bronze raw copies, SHA-256 checked' },
  { step: '02', label: 'Bronze / Silver / Gold', detail: 'Delta Lakehouse, releases A · B · C' },
  { step: '03', label: 'PySpark / Data Factory', detail: 'DQ gate, MERGE, VERIFY pipeline' },
  { step: '04', label: 'T-SQL review queries', detail: 'SQL analytics endpoint review' },
  { step: '05', label: 'Power BI PBIP / DAX', detail: 'Semantic model + report pages' },
] as const
