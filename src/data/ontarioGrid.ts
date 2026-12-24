/**
 * Case Study #1 (Flagship) — Ontario Grid Load Forecasting & Peak Anomaly Pipeline.
 *
 * Every figure below is taken from the project README and the verified Gold
 * outputs.
 */
import type { DashboardView } from './dashboard'

export const ONTARIO_GRID_ANCHOR = 'case-study-ontario-grid'
export const ONTARIO_GRID_REPO = 'https://github.com/ecastillocann-collab/ontario-grid-forecast-pipeline'

export const gridDashboards: DashboardView[] = [
  {
    id: 'grid-overview-forecast',
    tab: '01 Overview & 7-Day Forecast',
    title: 'Grid Operations & 7-Day Forecast',
    src: './images/01-grid-overview-forecast.png',
    width: 1920,
    height: 1080,
    alt: 'Ontario Grid Operations Power BI page, Overview & 7-Day Forecast: latest 14-day peak 20,183 MW (Dec 16, 17:00), 7-day forecast peak 19,571 MW (−1,579 MW, −8.9% vs baseline; 90% band 2,816 MW), walk-forward model MAPE 4.50% (baseline 6.57%, −31.5%; forecast weather, 7-day origin), pipeline DQ health 9 / 9 PASS; 14 days of actual hourly demand flowing into the 7-day HistGradientBoosting forecast with 90% interval bounds and the 168h seasonal naive baseline, actuals to 2026-12-20 and forecast to 2026-12-27; Demand vs. Temperature scatter; 24-hour load profile by Ontario TOU peak period.',
    caption:
      '14 days of actual hourly Ontario demand flowing into the 168-hour weather-aware HistGradientBoosting forecast with a calibrated 90% interval (±1,408 MW on average) — 1,579 MW (8.9%) below the Seasonal Naive baseline on average — plus the 4.50% walk-forward MAPE on forecast weather (−31.5% vs baseline), the U-shaped temperature sensitivity curve and the TOU 24-hour load profile.',
  },
  {
    id: 'grid-peak-anomaly-monitor',
    tab: '02 Peak Anomaly Monitor',
    title: 'Peak Anomaly Monitor',
    src: './images/02-peak-anomaly-monitor.png',
    width: 1920,
    height: 1080,
    alt: 'Ontario Grid Operations Power BI page, Peak Anomaly Monitor: 1,134 total anomaly hours (207 severe, 927 moderate, 2.60% of hours), 516 demand surge hours, 618 demand drop hours, detection threshold ±2.5σ; verified grid events strip for the May 2022 Ontario Derecho (−6,290 MW, z = −8.13), Jan 2026 Cold Snap (+2,512 MW, z = +4.01) and Jun 2026 Heatwave (+2,684 MW, z = +3.82); daily column chart of the weather-adjusted residual z-score by day, 2022–2026, with surge and drop columns and dashed ±2.5σ lines; Ranked Peak Anomaly Events table of the top 10 dates.',
    caption:
      'Weather-adjusted residual z-scores with ±2.5σ bands isolate 1,134 anomalous hours (516 surges, 618 drops) across 43,536 observed hours — including the May 2022 Ontario Derecho at −6,290 MW (z = −8.13).',
  },
  {
    id: 'grid-model-accuracy-audit',
    tab: '03 Model Accuracy & Audit',
    title: 'Model Accuracy & Backtest Audit',
    src: './images/03-model-accuracy-audit.png',
    width: 1920,
    height: 1080,
    alt: 'Ontario Grid Operations Power BI page, Model Accuracy & Backtest Audit: HistGradientBoosting MAPE 4.50% (WAPE 4.61%, RMSE 1,061 MW) vs Seasonal Naive 168h MAPE 6.57%, On-Peak MAPE improvement −35.6% (5.01% vs baseline 7.78%), automated DQ controls 9 / 9 PASS; monthly walk-forward MAPE, model vs baseline, 2026-01 to 2026-12; MAPE by TOU peak period (On-Peak 5.01% vs 7.78%); MAPE by season (Summer 6.23% vs 9.60%); Pipeline Data-Quality Scorecard.',
    caption:
      '12-month walk-forward audit on archived forecast weather with a 7-day rolling origin, over 8,473 out-of-sample hours: 4.50% MAPE vs 6.57% for the 168-hour Seasonal Naive (−31.5%; −35.6% On-Peak; −35.1% Summer), ahead in 11 of 12 months, with TOU and seasonal breakdowns and the live 9 / 9 PASS data-quality scorecard.',
  },
]

/**
 * Walk-forward backtest on archived forecast weather, 7-day rolling origin,
 * 2026-01 → 2026-12, 8,473 hourly rows.
 */
export const accuracy = {
  modelMape: 4.5,
  baselineMape: 6.57,
  wape: '4.61%',
  rmse: '1,060.86 MW',
  hours: '8,473',
  reductions: [
    { value: '−31.5%', label: 'overall' },
    { value: '−35.6%', label: 'On-Peak' },
    { value: '−35.1%', label: 'Summer cooling peaks' },
  ],
} as const

/**
 * `detail` is split into display lines; each line is a list of chunks that
 * never break internally (dates, ranges, identifiers), so wrapping can only
 * happen between chunks.
 */
export const gridMetrics = [
  {
    value: '43,536',
    label: 'Hourly demand + weather rows',
    detail: [['2022-01-01 →', '2026-12-20'], ['Ontario IESO', '& Open-Meteo']],
  },
  {
    value: '19,571 MW',
    label: '7-day forward forecast peak',
    detail: [['168 h ·', '2026-12-21 → 12-27'], ['calibrated', '90% PI']],
  },
  {
    value: '9 / 9',
    label: 'Automated DQ checks passing',
    detail: [['24 Silver gaps', 'quarantined'], ['silver_rejects']],
  },
  {
    value: '26 / 26',
    label: 'pytest tests passing',
    detail: [['GitHub Actions'], ['daily refresh', 'workflow']],
  },
] as const

export const anomalySummary = {
  flagged: '1,134',
  surges: 516,
  drops: 618,
  threshold: '|z| ≥ 2.5',
} as const

export interface GridEvent {
  id: string
  name: string
  direction: 'drop' | 'surge'
  date: string
  hour: string
  residual: string
  z: string
  actual: string
  expected: string
  context?: string
}

export const gridEvents: GridEvent[] = [
  {
    id: 'derecho-2022',
    name: 'May 2022 Ontario Derecho outage',
    direction: 'drop',
    date: '2022-05-21',
    hour: '15:00',
    residual: '−6,290 MW',
    z: '−8.13',
    actual: '14,287',
    expected: '20,577',
  },
  {
    id: 'cold-snap-2026',
    name: 'Jan 2026 Cold Snap',
    direction: 'surge',
    date: '2026-01-25',
    hour: '12:00',
    residual: '+2,512 MW',
    z: '+4.01',
    actual: '20,849',
    expected: '18,337',
    context: '−7.5°C',
  },
  {
    id: 'heatwave-2026',
    name: 'Jun 2026 Summer Heatwave',
    direction: 'surge',
    date: '2026-06-30',
    hour: '18:00',
    residual: '+2,684 MW',
    z: '+3.82',
    actual: '23,526',
    expected: '20,842',
    context: '29.8°C',
  },
]

export const gridPipeline = [
  {
    step: '01',
    label: 'IESO + Open-Meteo',
    detail: ['Ontario hourly demand CSVs', 'Weather archive + 7-day forecast API'],
  },
  {
    step: '02',
    label: 'Bronze',
    detail: ['Raw snapshots', 'SHA-256 manifest'],
  },
  {
    step: '03',
    label: 'Silver',
    detail: ['DuckDB + Parquet', 'DQ gate → silver_rejects', 'HDD/CDD, holidays, lags'],
  },
  {
    step: '04',
    label: 'Forecast & Anomaly Engine',
    detail: ['Walk-forward backtest', 'HistGradientBoosting vs Seasonal Naive', '7-day forecast + rolling z-score'],
  },
  {
    step: '05',
    label: 'Gold Star Schema',
    detail: ['DuckDB + 6 CSVs'],
  },
  {
    step: '06',
    label: 'Power BI PBIP / TMDL',
    detail: ['Semantic model', '3-page report'],
  },
] as const

export const gridStack = [
  'Python',
  'DuckDB',
  'Parquet',
  'scikit-learn (HistGradientBoosting)',
  'Power BI (PBIP/TMDL, 60 explicit DAX measures)',
  'GitHub Actions daily refresh',
] as const
