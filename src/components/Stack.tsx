import { SectionHeading } from './SectionHeading'

interface Capability {
  code: string
  title: string
  summary: string
  items: Array<{ name: string; note: string }>
}

const capabilities: Capability[] = [
  {
    code: 'A',
    title: 'BI & Semantic Modeling',
    summary: 'Semantic models for weekly executive reporting, version-controlled in my portfolio projects.',
    items: [
      { name: 'Power BI', note: 'Reports & semantic models' },
      { name: 'PBIP / TMDL', note: 'Projects under version control' },
      { name: 'DAX', note: 'Measures, time intelligence' },
      { name: 'Power Query', note: 'Shaping & fiscal calendars' },
      { name: 'dbt Core', note: 'Kimball star schema, SCD2 snapshots' },
      { name: 'dbt tests', note: 'Freshness & schema tests' },
      { name: 'Dimensional Modeling', note: 'Star schemas & fact grain' },
      { name: 'Forecasting', note: 'Intake & carry-forward' },
    ],
  },
  {
    code: 'B',
    title: 'Microsoft Fabric & Data Engineering',
    summary: 'Lakehouse pipelines with quality gates, idempotency and reconciliation.',
    items: [
      { name: 'Microsoft Fabric', note: 'F2 capacity, workspaces' },
      { name: 'OneLake', note: 'Lakehouse storage' },
      { name: 'PySpark', note: 'Notebook processing' },
      { name: 'Delta Lake', note: 'MERGE, versioned releases' },
      { name: 'Data Factory', note: 'Orchestration & verification' },
      { name: 'SQL / T-SQL', note: 'Review queries, endpoints' },
    ],
  },
  {
    code: 'C',
    title: 'Automation & Enterprise Systems',
    summary: 'Scripts and integrations that remove manual reconciliation.',
    items: [
      { name: 'Python', note: 'Automation & verification' },
      { name: 'Azure Blob Storage', note: 'Storage audits' },
      { name: 'PowerShell / AzCopy', note: 'Inventory scripting' },
      { name: 'Dataverse / Dynamics 365', note: 'Live Power BI' },
    ],
  },
]

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="border-t border-line bg-card/40 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading number="06" label="Stack" id="stack-title" title="Technical stack, by capability." />

        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
          {capabilities.map((c) => (
            <div key={c.code} className="flex flex-col bg-card p-6 sm:p-7">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted">
                Capability <span className="text-royal">{c.code}</span>
              </p>
              <h3 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.01em] text-ink">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{c.summary}</p>
              <ul className="mt-6 border-t border-line">
                {c.items.map((it) => (
                  <li key={it.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-line py-3 last:border-b-0">
                    <span className="font-mono text-[0.8125rem] text-ink">{it.name}</span>
                    <span className="text-xs text-muted">{it.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
