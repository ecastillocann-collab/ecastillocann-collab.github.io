import { projects } from '../data/projects'
import type { Project, ProjectStatus } from '../data/projects'
import { ArrowDown, ArrowUpRight } from './Icons'
import { SectionHeading } from './SectionHeading'

const statusStyles: Record<ProjectStatus, { pill: string; dot: string }> = {
  Live: { pill: 'border-teal/40 bg-teal-soft text-teal-ink', dot: 'bg-teal' },
  'In Progress': { pill: 'border-royal/30 bg-royal-soft text-royal', dot: 'bg-royal' },
  Queued: { pill: 'border-line-strong bg-canvas text-slate', dot: 'bg-muted' },
}

function StatusPill({ status }: { status: ProjectStatus }) {
  const s = statusStyles[status]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.6875rem] ${s.pill}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} aria-hidden="true" />
      <span className="sr-only">Status: </span>
      {status}
    </span>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const live = project.status === 'Live'
  const anchor = live && project.caseStudyAnchor ? `#${project.caseStudyAnchor}` : undefined
  const external = live && !anchor ? (project.liveUrl ?? project.repoUrl) : undefined

  return (
    <article
      id={`project-${project.id}`}
      aria-labelledby={`project-${project.id}-title`}
      className={
        'relative flex h-full flex-col rounded-lg p-6 sm:p-7 ' +
        (live
          ? 'border border-line bg-card shadow-[0_1px_2px_rgba(11,25,44,0.04)] transition-colors hover:border-line-strong'
          : 'border border-dashed border-line-strong bg-card/60')
      }
    >
      <div className="flex items-center justify-between gap-3">
        <span className="tnum font-mono text-sm text-muted">P/{project.number}</span>
        <StatusPill status={project.status} />
      </div>

      <h3 id={`project-${project.id}-title`} className="mt-6 text-lg font-semibold leading-snug tracking-[-0.01em] text-ink text-balance">
        {anchor ? (
          <a href={anchor} className="after:absolute after:inset-0 after:rounded-lg">
            {project.title}
          </a>
        ) : external ? (
          <a href={external} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:rounded-lg">
            {project.title}
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        ) : (
          project.title
        )}
      </h3>
      {project.subtitle ? <p className="mt-1 font-mono text-xs text-slate">{project.subtitle}</p> : null}
      <p className="mt-4 text-[0.9375rem] leading-relaxed text-slate">{project.summary}</p>

      <div className="mt-auto pt-6">
        <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
          {project.stack.map((t) => (
            <li key={t} className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[0.6875rem] text-ink">
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-4 font-mono text-xs">
          {anchor ? (
            <span className="inline-flex items-center gap-1.5 text-royal">
              View case study <ArrowDown width={13} height={13} />
            </span>
          ) : external ? (
            <span className="inline-flex items-center gap-1.5 text-royal">
              View repository <ArrowUpRight width={13} height={13} />
            </span>
          ) : (
            <span className="text-muted">
              {project.status === 'In Progress' ? 'In build — case study to follow' : 'Scoped — next in the build queue'}
            </span>
          )}
          {project.statusNote ? (
            <span className="inline-flex min-w-0 items-center gap-1.5 text-[0.6875rem] text-muted">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
              <span className="[overflow-wrap:anywhere]">{project.statusNote}</span>
            </span>
          ) : null}
        </p>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line bg-card/40 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading number="02" label="Projects" id="projects-title" title="A portfolio built one verified case study at a time.">
          <p>
            Each project ships with its data model, pipeline, tests and report — then lands here.
          </p>
        </SectionHeading>
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <li key={p.id}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
