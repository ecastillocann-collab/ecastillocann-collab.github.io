/**
 * Case Study #3 — Public Software & SaaS Margin & Efficiency Benchmark.
 *
 * Every figure below is taken from the project README ("Verified Live Run
 * Metrics"), docs/decision.md and docs/architecture-decisions.md.
 */
import type { DashboardView } from './dashboard'

export const SAAS_BENCHMARK_ANCHOR = 'case-study-saas-benchmark'
export const SAAS_BENCHMARK_REPO = 'https://github.com/ecastillocann-collab/saas-benchmark-dbt-portfolio'

export const saasDashboards: DashboardView[] = [
  {
    id: 'saas-executive-rule-of-40',
    tab: '01 Executive Rule of 40',
    title: 'Executive Rule of 40 Scorecard',
    src: './images/01-executive-rule-of-40.png',
    width: 1920,
    height: 1080,
    alt: 'Public Software & SaaS Efficiency Benchmark, Executive Rule of 40 page, 2026Q3 Complete, 49 US-GAAP peers: peer median Rule of 40 (OpInc) 29.84%, Rule of 40 pass rate 30.6% (15 / 49 OpInc), top efficiency leader PLTR · 142.76%, Canadian large-cap benchmark SHOP · 46.76% (Rank #11 / 49); scatter of YoY revenue growth vs GAAP operating margin with the Rule of 40 (x + y = 40%) boundary, calling out PLTR 142.8%, APP 133.7%, ORCL 64.4% (−27.9% FCFM) and MSFT 68.6%; Top 13 Rule of 40 Leaders table with PLTR #1, APP #2, MSFT #3, ORCL #4 and SHOP highlighted at #11.',
    caption:
      '2026Q3 cross-section of 49 US-GAAP peers: growth vs GAAP operating margin against the Rule of 40 boundary (x + y = 40%). Leaders PLTR 142.76%, APP 133.72%, MSFT 68.56% and ORCL 64.39%; Canadian benchmark SHOP ranks #11 at 46.76%. Median Rule of 40 is 29.84%; 15 of 49 peers (30.6%) clear the line.',
  },
  {
    id: 'saas-rate-regime-macro-shift',
    tab: '02 Rate-Regime Macro Shift',
    title: 'Rate-Regime Efficiency Shift',
    src: './images/02-rate-regime-macro-shift.png',
    width: 1920,
    height: 1080,
    alt: 'Public Software & SaaS Efficiency Benchmark, Rate-Regime Macro Shift page, macro cycle 1,386 scored peer-quarters since 2019Q1: median YoY growth shift −13.00 pp (Compression), median GAAP operating margin shift +8.89 pp (Expansion), median FCF margin shift +6.10 pp (Cash Discipline), BLS software employment YoY, Higher-for-Longer median +1.10% (down from +11.84%); quarterly peer median growth, GAAP operating margin and FCF margin overlaid with the FRED 10Y Treasury yield, 2019Q1–2026Q3; SaaS efficiency metrics across Treasury yield regimes (ZIRP, Hiking / Transition, Higher-for-Longer); US Software Publishers employment YoY % (2019–2026).',
    caption:
      '2019Q1–2026Q3 across the ZIRP (<2.0%) → Higher-for-Longer (≥3.5%) shift: median peer YoY growth compressed −13.00 pp (30.36% → 17.36%) while median GAAP operating margin expanded +8.89 pp (−1.65% → +7.24%) and FCF margin rose +6.10 pp (17.31% → 23.41%), as BLS software employment growth cooled from +11.84% to +1.10% YoY.',
  },
  {
    id: 'saas-sbc-margin-quality',
    tab: '03 SBC & Margin Quality',
    title: 'SBC Drag & Margin Quality Audit',
    src: './images/03-sbc-margin-quality-audit.png',
    width: 1920,
    height: 1080,
    alt: 'Public Software & SaaS Efficiency Benchmark, SBC & Margin Quality page, TTM 2025Q4–2026Q3 margin quality and governance audit: Cloud & Security SBC drag 21.42% (Highest Tier), Hyperscale & Platform SBC 8.89% (Lowest Dilution), peak SBC outlier GTLB · 26.29%, dbt & warehouse quality gate 58 / 58 PASS (21/21 pytest); GAAP operating margin vs SBC % drag, ex-SBC operating margin and FCF margin by peer tier; Top 10 Highest SBC % of Revenue Peers led by GTLB, SNOW, ZS, FROG and S; Verified Data Contract & FP&A Recommendation panel with bronze, silver and gold lineage and an operational takeaway.',
    caption:
      'TTM 2025Q4–2026Q3 equity-dilution bridge by peer tier: GAAP operating margin vs SBC % of revenue, ex-SBC operating margin and FCF margin. Cloud & Security carries a 21.42% median SBC drag vs 8.89% for Hyperscale & Platform; GTLB leads the highest-SBC peers at 26.29%. Governance gate: 58 / 58 dbt build PASS, 21/21 pytest.',
  },
]

export const saasMetrics = [
  { value: '49', label: 'US-GAAP public software peers', detail: 'Incl. SHOP · CFLT excluded' },
  { value: '1,583', label: 'Scored company-quarters', detail: '2018Q1 – 2026Q4 · 36 quarters' },
  { value: '58 / 58', label: 'dbt build passing', detail: '14 models · 2 SCD2 · 42 tests' },
  { value: '5 / 5', label: 'dbt source freshness passing', detail: 'SEC · FRED · BLS sources' },
  { value: '21 / 21', label: 'pytest tests passing', detail: 'Parsers · derivation · invariants' },
  { value: '$0/mo', label: 'Weekly refresh compute', detail: 'Public-repo GitHub Actions' },
] as const

export interface SaasFinding {
  id: string
  kicker: string
  headline: string
  body: string
  stats: Array<{ value: string; label: string }>
}

export const saasFindings: SaasFinding[] = [
  {
    id: 'rate-regime',
    kicker: 'Rate regime · ZIRP → Higher-for-Longer',
    headline: 'Growth gave way to margin discipline',
    body:
      'As the 10Y Treasury moved from ZIRP (<2.0%) to Higher-for-Longer (≥3.5%), median peer YoY growth compressed while GAAP operating and FCF margins expanded — in step with BLS software employment growth cooling from +11.84% to +1.10% YoY.',
    stats: [
      { value: '−13.00 pp', label: 'median YoY growth · 30.36% → 17.36%' },
      { value: '+8.89 pp', label: 'median GAAP op margin · −1.65% → +7.24%' },
      { value: '+6.10 pp', label: 'median FCF margin · 17.31% → 23.41%' },
    ],
  },
  {
    id: 'sbc-drag',
    kicker: 'SBC drag · TTM 2025Q4–2026Q3',
    headline: 'FCF margins hide the cost of equity compensation',
    body:
      'Cloud & Security peers spend far more of revenue on stock-based compensation than Hyperscale & Platform, so FCF margin alone masks a ~20% revenue equity-dilution transfer in the SBC-heavy tiers.',
    stats: [
      { value: '21.42%', label: 'median SBC · Cloud & Security' },
      { value: '8.89%', label: 'median SBC · Hyperscale & Platform' },
      { value: '26.29%', label: 'highest SBC · GTLB, 2026Q3' },
    ],
  },
  {
    id: 'rule-of-40',
    kicker: 'Rule of 40 leaders · 2026Q3',
    headline: 'Leaders pair growth with GAAP profitability',
    body:
      'PLTR (142.76%), APP (133.72%) and MSFT (68.56%) lead. ORCL (64.39%) shows the AI-CapEx divergence: 34.78% GAAP operating margin against −27.89% FCF margin. Canadian benchmark SHOP ranks #11 at 46.76%.',
    stats: [
      { value: '142.76%', label: 'PLTR · #1' },
      { value: '64.39%', label: 'ORCL · −27.89% FCFM' },
      { value: '46.76%', label: 'SHOP · #11 (Canada)' },
    ],
  },
]

export const saasPipeline = [
  {
    step: '01',
    label: 'Live Public APIs',
    detail: ['SEC EDGAR XBRL filings', 'FRED 10Y Treasury (DGS10)', 'BLS software employment + CPI-U'],
  },
  {
    step: '02',
    label: 'Bronze · Python',
    detail: ['Rate-limited idempotent ingest', 'SHA-256 manifest', 'No API keys required'],
  },
  {
    step: '03',
    label: 'DuckDB raw.*',
    detail: ['Bronze warehouse tables', '_ingested_at_utc freshness', '5 / 5 sources fresh'],
  },
  {
    step: '04',
    label: 'dbt Core · Conform & Snapshots',
    detail: ['5 staging views + 3 intermediate tables', 'XBRL tag conformer, quarter derivation', '2 SCD2 snapshots'],
  },
  {
    step: '05',
    label: 'Kimball Star Schema · Gold',
    detail: ['6 mart tables, fiscal-calendar aligned', '42 dbt tests', 'Gold CSV + Parquet extracts'],
  },
  {
    step: '06',
    label: 'Power BI PBIP / TMDL',
    detail: ['70 explicit DAX measures', '3-page report'],
  },
] as const

export const saasStack = [
  'Python',
  'DuckDB',
  'dbt Core (dbt-duckdb)',
  'Kimball star schema',
  'SCD Type 2 snapshots',
  'Parquet',
  'Power BI (PBIP/TMDL, 70 explicit DAX measures)',
  'GitHub Actions weekly refresh',
] as const
