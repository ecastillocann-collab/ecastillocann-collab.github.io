import { CLIENT_SYSTEMS_ANCHOR, clientSystems } from '../data/clientSystems'
import type { ClientSystem } from '../data/clientSystems'
import { ArrowUpRight } from './Icons'
import { RepoStatusBadge } from './RepoStatusBadge'
import { SectionHeading } from './SectionHeading'

/** On large screens each panel spans four shared rows, so its parts line up with the panel beside it. */
function SystemPanel({ system }: { system: ClientSystem }) {
  const titleId = `client-system-${system.id}`

  return (
    <article
      aria-labelledby={titleId}
      className="flex min-w-0 flex-col rounded-lg border border-line bg-card p-6 shadow-[0_1px_2px_rgba(11,25,44,0.04)] sm:p-8 lg:row-span-4 lg:grid lg:grid-rows-subgrid"
    >
      <div>
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-teal-ink">{system.kicker}</p>
        <h3
          id={titleId}
          className="mt-3 text-xl font-semibold leading-snug tracking-[-0.02em] text-ink text-balance sm:text-2xl sm:leading-tight"
        >
          {system.title}
        </h3>
      </div>

      <p className="mt-4 text-[0.9375rem] leading-relaxed text-slate">{system.summary}</p>

      <div className="mt-8">
        <h4 className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted">Engineering</h4>
        <dl className="mt-3 border-t border-line">
          {system.engineering.map((e) => (
            <div key={e.name} className="border-b border-line py-4">
              <dt className="text-[0.9375rem] font-semibold leading-snug text-ink">{e.name}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate [overflow-wrap:anywhere]">{e.detail}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-6 flex flex-col">
        <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
          {system.stack.map((t) => (
            <li key={t} className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[0.6875rem] text-ink">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <div className="flex min-h-6 flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <RepoStatusBadge label={system.accessLabel} />
            {system.liveUrl ? (
              <a
                href={system.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-royal underline decoration-royal/30 underline-offset-4 hover:decoration-royal"
              >
                Live site
                <ArrowUpRight className="shrink-0" />
                <span className="sr-only">(opens in new tab)</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}

export function ClientSystems() {
  return (
    <section id={CLIENT_SYSTEMS_ANCHOR} aria-labelledby="client-systems-title" className="border-t border-line py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          number="05"
          label="Client systems"
          id="client-systems-title"
          title="Production systems for client businesses."
        >
          <p>
            I built these two production systems for client businesses. They cover full-stack and database engineering
            alongside the BI case studies above.
          </p>
        </SectionHeading>

        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-y-0">
          {clientSystems.map((s) => (
            <SystemPanel key={s.id} system={s} />
          ))}
        </div>
      </div>
    </section>
  )
}
