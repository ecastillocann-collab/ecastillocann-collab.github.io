import {
  SAAS_BENCHMARK_ANCHOR,
  SAAS_BENCHMARK_REPO,
  saasDashboards,
  saasFindings,
  saasMetrics,
  saasPipeline,
  saasStack,
} from '../data/saasBenchmark'
import { DashboardViewer } from './DashboardViewer'
import { ArrowRight, ArrowUpRight, GitHubIcon } from './Icons'
import { SectionHeading } from './SectionHeading'

function MetricsStrip() {
  return (
    <dl className="grid grid-cols-2 border-l border-t border-line bg-card sm:grid-cols-3 lg:grid-cols-6">
      {saasMetrics.map((m) => (
        <div key={m.label} className="flex min-w-0 flex-col border-b border-r border-line p-4 sm:p-5">
          <dt className="order-2 mt-2 text-[0.8125rem] font-medium leading-snug text-ink">{m.label}</dt>
          <dd className="order-1 tnum whitespace-nowrap font-mono text-[1.375rem] font-medium leading-none tracking-[-0.02em] text-ink sm:text-[1.625rem]">
            {m.value}
          </dd>
          <dd className="order-3 mt-1 font-mono text-[0.6875rem] leading-snug text-muted">{m.detail}</dd>
        </div>
      ))}
    </dl>
  )
}

function Findings() {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-[-0.01em] text-ink">Why it matters · verified peer-group findings</h3>
        <p className="tnum font-mono text-[0.6875rem] text-muted">49 peers · 1,583 company-quarters · verified Dec 22, 2026</p>
      </div>
      <ul className="mt-5 grid gap-5 md:grid-cols-3">
        {saasFindings.map((f) => (
          <li key={f.id}>
            <article
              aria-labelledby={`saas-finding-${f.id}`}
              className="flex h-full flex-col rounded-lg border border-line bg-card p-5 sm:p-6"
            >
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-teal-ink">{f.kicker}</p>
              <h4 id={`saas-finding-${f.id}`} className="mt-3 text-[0.9375rem] font-semibold leading-snug text-ink">
                {f.headline}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-slate">{f.body}</p>
              <dl className="mt-auto border-t border-line pt-2">
                {f.stats.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-3 border-b border-line py-2.5 last:border-b-0">
                    <dt className="text-xs leading-snug text-slate">{s.label}</dt>
                    <dd className="tnum shrink-0 font-mono text-base font-medium tracking-tight text-ink">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Architecture() {
  const last = saasPipeline.length - 1
  return (
    <div>
      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted">Architecture</p>
      <ol
        className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-5"
        aria-label="SaaS benchmark pipeline architecture flow"
      >
        {saasPipeline.map((p, i) => (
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
          {saasStack.map((t) => (
            <li key={t} className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[0.6875rem] text-ink">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function SaasBenchmark() {
  return (
    <section id={SAAS_BENCHMARK_ANCHOR} aria-labelledby="saas-benchmark-title" className="border-t border-line py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          number="03"
          label="Case Study 03 · Live"
          id="saas-benchmark-title"
          title="Public Software & SaaS Margin & Efficiency Benchmark"
        >
          <p>
            Live multi-source public APIs — <span className="font-mono text-[0.95em] text-ink">SEC EDGAR XBRL</span> +{' '}
            <span className="font-mono text-[0.95em] text-ink">FRED 10Y Treasury</span> +{' '}
            <span className="font-mono text-[0.95em] text-ink">BLS Software Employment &amp; CPI-U</span> — land in{' '}
            <span className="font-mono text-[0.95em] text-ink">DuckDB</span> and are modelled by{' '}
            <span className="font-mono text-[0.95em] text-ink">dbt Core</span> into a Kimball star schema (14 models, 2
            SCD2 snapshots, 42 dbt tests, 5/5 freshness, 21/21 pytest), published as a{' '}
            <span className="font-mono text-[0.95em] text-ink">Power BI PBIP/TMDL</span> semantic model with 28 explicit
            DAX measures.
          </p>
          <p className="mt-4">
            <strong className="font-semibold text-ink">
              Why it matters: across the ZIRP (<span className="tnum font-mono text-[0.95em]">&lt;2.0%</span>) →
              Higher-for-Longer (<span className="tnum font-mono text-[0.95em]">&gt;=3.5%</span>) rate shift, median peer
              YoY growth fell <span className="tnum font-mono text-[0.95em]">−13.00 pp</span> (
              <span className="tnum font-mono text-[0.95em]">30.36%</span> →{' '}
              <span className="tnum font-mono text-[0.95em]">17.36%</span>) while GAAP operating margin expanded{' '}
              <span className="tnum font-mono text-[0.95em]">+8.89 pp</span>
            </strong>{' '}
            — the peer group traded growth for profitability, and the benchmark shows which companies and tiers did it
            efficiently across <span className="tnum font-mono text-[0.95em]">49</span> US-GAAP software peers.
          </p>
        </SectionHeading>

        <div className="mt-12 md:grid md:grid-cols-12 md:gap-8">
          <div className="md:col-span-9 md:col-start-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
              <a
                href={SAAS_BENCHMARK_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-0 max-w-full items-center gap-2 text-sm font-medium text-royal underline decoration-royal/30 underline-offset-4 hover:decoration-royal"
              >
                <GitHubIcon className="shrink-0" />
                <span className="min-w-0 [overflow-wrap:anywhere]">ecastillocann-collab/saas-benchmark-dbt-portfolio</span>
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
          <MetricsStrip />
        </div>

        <div className="mt-16">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="text-lg font-semibold tracking-[-0.01em] text-ink">Power BI report</h3>
            <p className="font-mono text-[0.6875rem] text-muted">PBIP · TMDL semantic model · 28 DAX measures</p>
          </div>
          <DashboardViewer items={saasDashboards} reportLabel="SaaS Benchmark" idPrefix="saas-benchmark" />
          <p className="mt-4 font-mono text-[0.6875rem] text-muted">Report preview rendered from Gold data</p>
        </div>

        <div className="mt-16">
          <Findings />
        </div>

        <div className="mt-16">
          <Architecture />
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-[0.8125rem] leading-relaxed text-muted">
            Built on live public data, refreshed weekly by GitHub Actions: SEC EDGAR XBRL filings, FRED daily 10Y
            Treasury yields and BLS Software Publishers employment and CPI-U. Fiscal calendars are aligned by period
            midpoint, and SCD2 snapshots track company metadata and filed financial revisions.
          </p>
          <a
            href={SAAS_BENCHMARK_REPO}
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
