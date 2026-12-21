import { site } from '../data/site'
import { ArrowRight, ArrowUpRight, GitHubIcon, MailIcon } from './Icons'

const cardRows: Array<[string, string]> = [
  ['source', '1,000,000 requests'],
  ['period', 'Apr 2024 – Mar 2026'],
  ['capacity', 'Fabric F2 · Canada East'],
  ['run.mode', 'FULL → 83s'],
  ['merge', 'revision-gated · idempotent'],
  ['rejects', '36 → nb311_rejects'],
  ['gold', '4,800 rows · releases A B C'],
]

const stages = ['bronze', 'dq gate', 'silver', 'gold', 'pbip']

function SystemCard() {
  return (
    <figure
      className="relative w-full overflow-hidden rounded-lg border border-line bg-card shadow-[0_1px_0_rgba(11,25,44,0.04),0_12px_32px_-16px_rgba(11,25,44,0.18)]"
      aria-label="System card summarizing the Northbank 311 Fabric pipeline"
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted">System card</span>
        <span className="font-mono text-[0.6875rem] text-ink">northbank-311</span>
      </div>

      <div className="px-5 pt-5">
        <ol className="flex flex-wrap items-center gap-y-2 font-mono text-[0.6875rem] text-slate" aria-label="Pipeline stages">
          {stages.map((s, i) => (
            <li key={s} className="flex items-center">
              <span
                className={
                  'rounded border px-1.5 py-0.5 ' +
                  (s === 'dq gate'
                    ? 'border-teal/40 bg-teal-soft text-teal-ink'
                    : s === 'pbip'
                      ? 'border-royal/30 bg-royal-soft text-royal'
                      : 'border-line bg-canvas text-ink')
                }
              >
                {s}
              </span>
              {i < stages.length - 1 ? (
                <span className="px-1.5 text-line-strong" aria-hidden="true">
                  →
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>

      <dl className="tnum grid gap-0 px-5 py-4 font-mono text-[0.75rem] leading-6">
        {cardRows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-4 border-b border-dashed border-line py-1 last:border-b-0">
            <dt className="text-muted">{k}</dt>
            <dd className="text-right text-ink">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="border-t border-line bg-canvas px-5 py-4">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted">Decision · Mar 31, 2026</p>
        <div className="mt-2 flex items-end justify-between gap-4">
          <p className="text-sm font-medium leading-snug text-ink">
            90-day pilot crew
            <br />
            Eastbank Roads
          </p>
          <p className="tnum text-right font-mono">
            <span className="block text-2xl font-medium tracking-tight text-teal-ink">1,239</span>
            <span className="text-[0.6875rem] text-muted">aged 30+ days · 39.7%</span>
          </p>
        </div>
      </div>

      <figcaption className="border-t border-line px-5 py-3 font-mono text-[0.625rem] leading-relaxed text-muted">
        <span className="text-teal-ink">PASS</span> | 24 months | 40 teams | 1,000,000 requests | 15,250 open | 3,119 aged
      </figcaption>
    </figure>
  )
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] grid-paper [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="container-page relative grid gap-14 pb-12 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:pb-16 lg:pt-24">
        <div className="lg:col-span-7">
          <p className="font-mono text-[0.6875rem] uppercase leading-relaxed tracking-[0.14em] text-royal sm:text-xs">
            BI Architecture · Microsoft Fabric · Power BI · Analytics Engineering
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.035em] text-ink text-balance sm:text-[3.5rem] lg:text-[4rem]"
          >
            Turning lakehouse pipelines into decisions executives can trust.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate text-pretty">
            I build end-to-end analytics: Microsoft Fabric lakehouses, dimensional models, Power BI semantic models in
            PBIP, TMDL and DAX, and the automation that keeps them verified — from raw extract to the recommendation on the
            table.
          </p>

          <div className="mt-8 flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:gap-6">
            <p className="flex items-center gap-2.5 text-ink">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-teal opacity-40 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
              </span>
              {site.availability}
            </p>
            <p className="font-mono text-xs text-muted">Pickering, Ontario</p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#flagship"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-ink px-5 text-sm font-medium text-white transition-colors hover:bg-ink-soft"
            >
              View Flagship Work
              <ArrowRight />
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-line-strong bg-card px-5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              <GitHubIcon />
              GitHub
              <ArrowUpRight className="text-muted" />
              <span className="sr-only">(opens in new tab)</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-md px-3 text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
            >
              <MailIcon />
              Contact
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 lg:pt-2">
          <SystemCard />
        </div>
      </div>
    </section>
  )
}
