import { dashboards, metrics, NORTHBANK_REPO, pipeline } from '../data/northbank'
import { DashboardViewer } from './DashboardViewer'
import { ArrowRight, ArrowUpRight, GitHubIcon } from './Icons'
import { SectionHeading } from './SectionHeading'

const comparison = [
  { team: 'Eastbank Roads', revised: 1239, initial: 1621, lead: true },
  { team: 'Brookside Lighting', revised: 426, initial: 556, lead: false },
]
const scaleMax = 1621

function fmt(n: number) {
  return n.toLocaleString('en-US')
}

function MetricsStrip() {
  return (
    <dl className="grid grid-cols-2 border-l border-t border-line bg-card sm:grid-cols-3 lg:grid-cols-6">
      {metrics.map((m) => (
        <div key={m.label} className="flex flex-col border-b border-r border-line p-4 sm:p-5">
          <dt className="order-2 mt-2 text-[0.8125rem] font-medium leading-snug text-ink">{m.label}</dt>
          <dd className="order-1 tnum font-mono text-[1.375rem] font-medium leading-none tracking-[-0.02em] text-ink sm:text-[1.625rem]">
            {m.value}
          </dd>
          <dd className="order-3 mt-1 font-mono text-[0.6875rem] leading-snug text-muted">{m.detail}</dd>
        </div>
      ))}
    </dl>
  )
}

function Architecture() {
  return (
    <div>
      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted">Architecture</p>
      <ol className="mt-4 grid gap-2 md:grid-cols-5 md:gap-x-6 md:gap-y-4" aria-label="Northbank 311 architecture flow">
        {pipeline.map((p, i) => (
          <li key={p.step} className="relative flex md:block">
            <div
              className={
                'flex-1 rounded-md border bg-card p-4 md:h-full ' +
                (i === pipeline.length - 1 ? 'border-royal/40' : 'border-line')
              }
            >
              <span className="tnum font-mono text-[0.6875rem] text-muted">{p.step}</span>
              <p className="mt-1.5 text-sm font-semibold leading-snug text-ink">{p.label}</p>
              <p className="mt-1 text-[0.8125rem] leading-snug text-slate">{p.detail}</p>
            </div>
            {i < pipeline.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute -right-6 top-1/2 hidden w-6 -translate-y-1/2 justify-center text-line-strong md:flex"
              >
                <ArrowRight width={14} height={14} />
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  )
}

function Decision() {
  return (
    <div className="grid overflow-hidden rounded-lg border border-line bg-card lg:grid-cols-12">
      <div className="border-b border-line p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-teal-ink">Decision · Mar 31, 2026</p>
        <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[1.75rem]">
          90-day pilot crew for Eastbank Roads
        </h3>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">
          It leads before and after the reporting correction, carries the most urgent aged work, and has 813 more aged
          requests than the next team.
        </p>
        <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5">
          <div className="flex flex-col">
            <dt className="order-2 mt-1 text-xs leading-snug text-slate">aged 30+ day requests</dt>
            <dd className="order-1 tnum font-mono text-xl font-medium tracking-tight text-ink sm:text-2xl">1,239</dd>
          </div>
          <div className="flex flex-col">
            <dt className="order-2 mt-1 text-xs leading-snug text-slate">of city aged backlog</dt>
            <dd className="order-1 tnum font-mono text-xl font-medium tracking-tight text-ink sm:text-2xl">39.7%</dd>
          </div>
          <div className="flex flex-col">
            <dt className="order-2 mt-1 text-xs leading-snug text-slate">aged share of open</dt>
            <dd className="order-1 tnum font-mono text-xl font-medium tracking-tight text-ink sm:text-2xl">63.5%</dd>
          </div>
        </dl>
      </div>

      <figure className="p-6 sm:p-8 lg:col-span-7">
        <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-sm font-semibold text-ink">Requests open 30+ days, by team</span>
          <span className="font-mono text-[0.6875rem] text-muted">Revised (release C) · initial marked</span>
        </figcaption>
        <ul className="mt-6 space-y-5">
          {comparison.map((c) => (
            <li key={c.team}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm text-ink">{c.team}</span>
                <span className="tnum font-mono text-sm text-ink">
                  {fmt(c.revised)}
                  <span className="ml-2 text-xs text-muted">was {fmt(c.initial)}</span>
                </span>
              </div>
              <div className="relative mt-2 h-3" aria-hidden="true">
                <div className="absolute inset-y-0 left-0 w-full rounded-sm bg-canvas" />
                <div
                  className="absolute inset-y-0 left-0 rounded-sm border border-dashed border-line-strong"
                  style={{ width: `${(c.initial / scaleMax) * 100}%` }}
                />
                <div
                  className={'absolute inset-y-0 left-0 rounded-r-[4px] ' + (c.lead ? 'bg-teal' : 'bg-slate/45')}
                  style={{ width: `${(c.revised / scaleMax) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-baseline gap-3 border-t border-line pt-5">
          <span className="tnum font-mono text-2xl font-medium tracking-tight text-teal-ink">+813</span>
          <span className="text-sm leading-snug text-slate">
            aged requests ahead of the runner-up. The ranking held through the 4,000-record correction.
          </span>
        </div>
      </figure>
    </div>
  )
}

export function Flagship() {
  return (
    <section id="case-study-northbank-311" aria-labelledby="flagship-title" className="border-t border-line py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading number="02" label="Case Study 02 · Live" id="flagship-title" title="Northbank 311 — Microsoft Fabric Lakehouse Analytics">
          <p>
            A <strong className="font-semibold text-ink">Microsoft Fabric F2 medallion portfolio
            project</strong> — <span className="tnum font-mono text-[0.95em] text-ink">83s</span> full run,
            idempotent Delta Lake <span className="font-mono text-[0.95em] text-ink">MERGE</span> and late-closure
            reconciliation — designed to transfer directly to municipal 311 and public-sector caseload operations like
            OPAAC.
          </p>
          <p className="mt-4">
            Would <span className="tnum font-mono text-[0.95em] text-ink">4,000</span> late-reported closure records
            change which team should get an extra service crew?{' '}
            <strong className="font-semibold text-ink">After the correction, Eastbank Roads was still first</strong> —{' '}
            <span className="tnum font-mono text-[0.95em] text-ink">1,239</span> requests aged 30+ days,{' '}
            <span className="tnum font-mono text-[0.95em] text-ink">39.7%</span> of the city aged backlog and a{' '}
            <span className="tnum font-mono text-[0.95em] text-ink">63.5%</span> aged share of open — supporting a
            90-day pilot crew.
          </p>
        </SectionHeading>

        <div className="mt-12 md:grid md:grid-cols-12 md:gap-8">
          <div className="md:col-span-9 md:col-start-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={NORTHBANK_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-0 max-w-full items-center gap-2 text-sm font-medium text-royal underline decoration-royal/30 underline-offset-4 hover:decoration-royal"
              >
                <GitHubIcon className="shrink-0" />
                <span className="min-w-0 [overflow-wrap:anywhere]">ecastillocann-collab/northbank-311-fabric-analytics</span>
                <ArrowUpRight className="shrink-0" />
                <span className="sr-only">(opens in new tab)</span>
              </a>
              <span className="rounded border border-line bg-card px-2 py-0.5 font-mono text-[0.6875rem] text-slate">
                Synthetic data · fictional city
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
            <p className="font-mono text-[0.6875rem] text-muted">PBIP · import semantic model · 13 DAX measures</p>
          </div>
          <DashboardViewer items={dashboards} reportLabel="Northbank 311" idPrefix="northbank" />
          <p className="mt-4 font-mono text-[0.6875rem] text-muted">Design preview, not a Power BI Desktop capture</p>
        </div>

        <div className="mt-16">
          <Decision />
        </div>

        <div className="mt-16">
          <Architecture />
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-[0.8125rem] leading-relaxed text-muted">
            All records are synthetic, generated for a fictional city. The generator deliberately gives selected teams
            longer waits so the ranking has a clear signal; the project demonstrates reconciliation of late corrections
            and a tested recommendation on request counts.
          </p>
          <a
            href={NORTHBANK_REPO}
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
