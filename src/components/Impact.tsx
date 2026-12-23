import { SectionHeading } from './SectionHeading'

interface ImpactItem {
  figure: string
  figureLabel: string
  secondary?: { figure: string; label: string }
  title: string
  body: string
  tags: string[]
}

const items: ImpactItem[] = [
  {
    figure: '4',
    figureLabel: 'programs',
    title: 'Weekly executive Power BI models',
    body: 'Rebuilt the weekly executive Activity Summary on a direct Dataverse connection, replacing manual Dynamics 365 exports. Four programs modelled in Power Query on a shared fiscal calendar, with DAX intake measures and carry-forward forecasting.',
    tags: ['Power BI', 'Dataverse', 'Dynamics 365', 'Power Query', 'DAX', 'Forecasting'],
  },
  {
    figure: '716',
    figureLabel: 'PDF summaries matched',
    secondary: { figure: '459', label: 'unmatched records triaged' },
    title: 'Python document-matching automation',
    body: 'Automated matching of 716 PDF summaries to arbitration awards, then triaged 459 unmatched records, prioritizing 31 for first review by grouping on dispute type.',
    tags: ['Python', 'Automation', 'Document Matching'],
  },
  {
    figure: '1,171',
    figureLabel: 'award records standardized',
    secondary: { figure: '2,011', label: 'agreement PDFs audited' },
    title: 'Records standardization & blob audit',
    body: 'Standardized 1,171 arbitration award records and built a PowerShell / AzCopy audit of Azure Blob Storage against 2,011 collective agreement PDFs.',
    tags: ['Azure Blob Storage', 'PowerShell', 'AzCopy', 'Data Quality'],
  },
  {
    figure: '96',
    figureLabel: 'test scenarios',
    secondary: { figure: '4', label: 'UAT cycles led' },
    title: 'Bilingual public website launch',
    body: 'Led four user-acceptance testing cycles across 96 test scenarios for the launch of a bilingual public website.',
    tags: ['UAT', 'Test Scenarios', 'Bilingual Launch'],
  },
]

export function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-title" className="border-t border-line py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading number="05" label="Enterprise Impact" id="impact-title" title="Selected enterprise impact.">
          <p>
            Production analytics and automation inside an Ontario public-sector commission. Work is described at the level of method
            and scale; no internal data is shown.
          </p>
        </SectionHeading>

        <div className="mt-12 md:grid md:grid-cols-12 md:gap-8">
          <div className="mb-8 md:col-span-3 md:mb-0">
            <div className="md:sticky md:top-24">
              <p className="text-sm font-semibold leading-snug text-ink">
                Ontario Police Arbitration and Adjudication Commission (OPAAC)
              </p>
              <p className="mt-2 text-sm text-slate">Senior Program and Research Advisor</p>
              <p className="tnum mt-1 font-mono text-xs text-muted">Dec 2023 — Present</p>
            </div>
          </div>

          <ol className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 md:col-span-9">
            {items.map((item, i) => (
              <li key={item.title} className="flex flex-col bg-card p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <p className="tnum font-mono text-[0.6875rem] text-muted">{String(i + 1).padStart(2, '0')}</p>
                  {item.secondary ? (
                    <p className="tnum text-right font-mono text-xs text-slate">
                      <span className="text-ink">{item.secondary.figure}</span> {item.secondary.label}
                    </p>
                  ) : null}
                </div>
                <p className="mt-5">
                  <span className="tnum block font-mono text-[2.75rem] font-medium leading-none tracking-[-0.04em] text-ink">
                    {item.figure}
                  </span>
                  <span className="mt-2 block font-mono text-xs uppercase tracking-[0.1em] text-teal-ink">{item.figureLabel}</span>
                </p>
                <h3 className="mt-6 text-base font-semibold leading-snug text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate">{item.body}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label="Tools">
                  {item.tags.map((t) => (
                    <li key={t} className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[0.6875rem] text-ink">
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
