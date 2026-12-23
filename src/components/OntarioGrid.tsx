import {
  accuracy,
  anomalySummary,
  gridDashboards,
  gridEvents,
  gridMetrics,
  gridPipeline,
  gridStack,
  ONTARIO_GRID_ANCHOR,
  ONTARIO_GRID_REPO,
} from '../data/ontarioGrid'
import type { GridEvent } from '../data/ontarioGrid'
import { DashboardViewer } from './DashboardViewer'
import { ArrowRight, ArrowUpRight, GitHubIcon } from './Icons'
import { SectionHeading } from './SectionHeading'

const cell = 'flex flex-col border-b border-r border-line p-4 sm:p-5'
const metricValue =
  'order-1 tnum font-mono text-[1.375rem] font-medium leading-none tracking-[-0.02em] text-ink sm:text-[1.625rem]'
const metricLabel = 'order-2 mt-2 text-[0.8125rem] font-medium leading-snug text-ink'
const metricDetail = 'order-3 mt-1 font-mono text-[0.6875rem] leading-snug text-muted'

function AccuracyCell() {
  const scaleMax = accuracy.baselineMape
  const bars = [
    { name: 'HistGradientBoosting', value: accuracy.modelMape, tone: 'bg-teal', text: 'text-ink' },
    { name: 'Seasonal Naive 168h', value: accuracy.baselineMape, tone: 'bg-slate/45', text: 'text-slate' },
  ]
  return (
    <div className={`${cell} col-span-2 lg:row-span-2`}>
      <dt className={metricLabel}>Walk-forward MAPE · HistGradientBoosting</dt>
      <dd className={metricValue}>{accuracy.modelMape.toFixed(2)}%</dd>
      <dd className={metricDetail}>
        <span className="whitespace-nowrap">{accuracy.wape} WAPE ·</span>{' '}
        <span className="whitespace-nowrap">{accuracy.rmse} RMSE ·</span>{' '}
        <span className="whitespace-nowrap">{accuracy.hours}-hour 12-month backtest</span>
      </dd>
      <dd className={`${metricDetail} text-pretty`}>Backtested on archived weather forecasts, not observed weather.</dd>
      <dd className="order-4 mt-4">
        <ul className="space-y-2" aria-label="MAPE, model vs baseline">
          {bars.map((b) => (
            <li key={b.name} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 sm:grid-cols-[9.5rem_1fr_auto]">
              <span className={`col-span-2 font-mono text-[0.6875rem] sm:col-span-1 sm:truncate ${b.text}`}>{b.name}</span>
              <span className="relative h-2" aria-hidden="true">
                <span className="absolute inset-0 rounded-sm bg-canvas" />
                <span
                  className={`absolute inset-y-0 left-0 rounded-r-[3px] ${b.tone}`}
                  style={{ width: `${(b.value / scaleMax) * 100}%` }}
                />
              </span>
              <span className={`tnum font-mono text-xs ${b.text}`}>{b.value.toFixed(2)}%</span>
            </li>
          ))}
        </ul>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Error reduction vs baseline">
          {accuracy.reductions.map((r) => (
            <li
              key={r.label}
              className="inline-flex items-baseline gap-1.5 rounded border border-teal/30 bg-teal-soft px-2 py-0.5 font-mono text-[0.6875rem] text-teal-ink"
            >
              <span className="tnum font-medium">{r.value}</span>
              <span>{r.label}</span>
            </li>
          ))}
        </ul>
      </dd>
    </div>
  )
}

function GridMetricsStrip() {
  return (
    <dl className="grid grid-cols-2 border-l border-t border-line bg-card lg:grid-cols-4">
      <AccuracyCell />
      {gridMetrics.map((m) => (
        <div key={m.label} className={`${cell} min-w-0`}>
          <dt className={metricLabel}>{m.label}</dt>
          <dd className={`${metricValue} whitespace-nowrap`}>{m.value}</dd>
          <dd className={metricDetail}>
            {m.detail.map((line) => (
              <span key={line.join(' ')} className="block">
                {line.map((chunk, i) => (
                  <span key={chunk}>
                    {i > 0 && ' '}
                    <span className="whitespace-nowrap">{chunk}</span>
                  </span>
                ))}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}

const directionStyles = {
  drop: { bar: 'bg-royal', pill: 'border-royal/30 bg-royal-soft text-royal', value: 'text-royal', label: 'Drop' },
  surge: { bar: 'bg-teal', pill: 'border-teal/40 bg-teal-soft text-teal-ink', value: 'text-teal-ink', label: 'Surge' },
} as const

function EventCard({ event }: { event: GridEvent }) {
  const s = directionStyles[event.direction]
  return (
    <article
      aria-labelledby={`grid-event-${event.id}`}
      className="relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-card p-5 sm:p-6"
    >
      <span className={`absolute inset-y-0 left-0 w-[3px] ${s.bar}`} aria-hidden="true" />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="tnum font-mono text-xs text-muted">
          {event.date} · {event.hour}
        </span>
        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[0.6875rem] ${s.pill}`}>
          {s.label}
        </span>
      </div>
      <h4 id={`grid-event-${event.id}`} className="mt-4 text-[0.9375rem] font-semibold leading-snug text-ink">
        {event.name}
      </h4>
      <dl className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <div className="flex flex-col">
          <dt className="sr-only">Residual vs expected</dt>
          <dd className={`tnum font-mono text-2xl font-medium tracking-tight ${s.value}`}>{event.residual}</dd>
        </div>
        <div className="flex flex-col">
          <dt className="sr-only">Residual z-score</dt>
          <dd className="tnum font-mono text-sm text-ink">z = {event.z}</dd>
        </div>
      </dl>
      <p className="tnum mt-auto border-t border-line pt-3 font-mono text-[0.6875rem] leading-relaxed text-muted [overflow-wrap:anywhere]">
        <span className="text-ink">{event.actual} MW</span> actual vs {event.expected} MW expected
        {event.context ? <> · {event.context}</> : null}
      </p>
    </article>
  )
}

function Anomalies() {
  const total = anomalySummary.surges + anomalySummary.drops
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-[-0.01em] text-ink">Real grid anomalies caught</h3>
        <p className="tnum font-mono text-[0.6875rem] text-muted">
          {anomalySummary.threshold} · weather-adjusted residual · trailing 720h z-score
        </p>
      </div>

      <div className="mt-5 rounded-lg border border-line bg-card p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <p className="flex items-baseline gap-2">
            <span className="tnum font-mono text-2xl font-medium tracking-tight text-ink">{anomalySummary.flagged}</span>
            <span className="text-sm text-slate">flagged hours</span>
          </p>
          <p className="tnum flex items-center gap-2 font-mono text-xs text-teal-ink">
            <span className="h-2 w-2 rounded-sm bg-teal" aria-hidden="true" />
            {anomalySummary.surges} surges
          </p>
          <p className="tnum flex items-center gap-2 font-mono text-xs text-royal">
            <span className="h-2 w-2 rounded-sm bg-royal" aria-hidden="true" />
            {anomalySummary.drops} drops
          </p>
        </div>
        <div className="mt-4 flex h-2 gap-0.5 overflow-hidden rounded-sm" aria-hidden="true">
          <span className="bg-teal" style={{ width: `${(anomalySummary.surges / total) * 100}%` }} />
          <span className="bg-royal" style={{ width: `${(anomalySummary.drops / total) * 100}%` }} />
        </div>
      </div>

      <ul className="mt-5 grid gap-5 md:grid-cols-3">
        {gridEvents.map((e) => (
          <li key={e.id}>
            <EventCard event={e} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function Architecture() {
  const last = gridPipeline.length - 1
  return (
    <div>
      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted">Architecture</p>
      <ol
        className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-5"
        aria-label="Ontario grid pipeline architecture flow"
      >
        {gridPipeline.map((p, i) => (
          <li key={p.step} className="relative flex lg:block">
            <div
              className={
                'flex-1 rounded-md border bg-card p-4 lg:h-full ' +
                (i === last ? 'border-royal/40' : 'border-line')
              }
            >
              <span className="tnum font-mono text-[0.6875rem] text-muted">{p.step}</span>
              <p className="mt-1.5 text-sm font-semibold leading-snug text-ink">{p.label}</p>
              <ul className="mt-1 space-y-0.5">
                {p.detail.map((d) => (
                  <li key={d} className="text-[0.8125rem] leading-snug text-slate [overflow-wrap:anywhere]">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            {i < last && (i + 1) % 3 !== 0 ? (
              <span
                aria-hidden="true"
                className="absolute -right-7 top-1/2 hidden w-7 -translate-y-1/2 justify-center text-line-strong lg:flex"
              >
                <ArrowRight width={14} height={14} />
              </span>
            ) : null}
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
          {gridStack.map((t) => (
            <li key={t} className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[0.6875rem] text-ink">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function OntarioGrid() {
  return (
    <section
      id="flagship"
      aria-labelledby="ontario-grid-title"
      className="relative py-20 sm:py-28"
    >
      <span id={ONTARIO_GRID_ANCHOR} aria-hidden="true" className="absolute top-0" />
      <div className="container-page">
        <SectionHeading
          number="01"
          label="Case Study 01 · Live"
          id="ontario-grid-title"
          title="Ontario Grid Load Forecasting & Peak Anomaly Pipeline"
        >
          <p>
            A live daily automated pipeline: Python + DuckDB ingest Ontario hourly electricity demand from IESO and
            weather from Open-Meteo, and a scheduled GitHub Actions workflow refreshes the 7-day hourly forecast,
            weather-adjusted peak anomaly detection and the Gold data behind the 3-page Power BI report — on{' '}
            <strong className="font-semibold text-ink">
              <span className="tnum font-mono text-[0.95em]">$0/mo</span> serverless DuckDB + GitHub Actions compute
            </strong>
            .
          </p>
          <p className="mt-4">
            <strong className="font-semibold text-ink">
              Why it matters: the weather-aware model cuts On-Peak forecast error by{' '}
              <span className="tnum font-mono text-[0.95em]">35.6%</span>{' '}
              (<span className="tnum font-mono text-[0.95em]">5.01%</span> vs{' '}
              <span className="tnum font-mono text-[0.95em]">7.78%</span> On-Peak MAPE;{' '}
              <span className="tnum whitespace-nowrap font-mono text-[0.95em]">1,060.86 MW</span> overall RMSE)
            </strong>{' '}
            — a tighter hourly picture for Ontario grid reserve and peaker scheduling ahead of extreme weather such as
            the Derecho, cold snaps and heatwaves the anomaly monitor caught.
          </p>
        </SectionHeading>

        <div className="mt-12 md:grid md:grid-cols-12 md:gap-8">
          <div className="md:col-span-9 md:col-start-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
              <a
                href={ONTARIO_GRID_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-0 max-w-full items-center gap-2 text-sm font-medium text-royal underline decoration-royal/30 underline-offset-4 hover:decoration-royal"
              >
                <GitHubIcon className="shrink-0" />
                <span className="min-w-0 [overflow-wrap:anywhere]">ecastillocann-collab/ontario-grid-forecast-pipeline</span>
                <ArrowUpRight className="shrink-0" />
                <span className="sr-only">(opens in new tab)</span>
              </a>
              <span className="rounded border border-line bg-card px-2 py-0.5 font-mono text-[0.6875rem] text-slate">
                Live public data · no API keys
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <GridMetricsStrip />
        </div>

        <div className="mt-16">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="text-lg font-semibold tracking-[-0.01em] text-ink">Power BI report</h3>
            <p className="font-mono text-[0.6875rem] text-muted">PBIP · TMDL semantic model · 28 DAX measures</p>
          </div>
          <DashboardViewer items={gridDashboards} reportLabel="Ontario Grid" idPrefix="ontario-grid" />
          <p className="mt-4 font-mono text-[0.6875rem] text-muted">Report preview rendered from Gold data</p>
        </div>

        <div className="mt-16">
          <Anomalies />
        </div>

        <div className="mt-16">
          <Architecture />
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-[0.8125rem] leading-relaxed text-muted">
            Built on live public data, refreshed daily by GitHub Actions: Ontario IESO hourly demand and Open-Meteo weather for Toronto, 2022-01-01 to
            2026-12-20. Every forecast feature is available at a 7-day horizon, and anomalies are scored on
            out-of-sample expected demand.
          </p>
          <a
            href={ONTARIO_GRID_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-md bg-ink px-5 text-sm font-medium text-white transition-colors hover:bg-ink-soft sm:self-auto"
          >
            <GitHubIcon />
            View repository on GitHub
            <ArrowUpRight />
            <span className="sr-only">(opens in new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
