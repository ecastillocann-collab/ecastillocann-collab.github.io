interface Props {
  label: string
  className?: string
}

/** Monospace status badge used where a project has no public repository link yet. */
export function RepoStatusBadge({ label, className = '' }: Props) {
  return (
    <span
      className={
        'inline-flex max-w-full items-center gap-1.5 rounded border border-line bg-card px-2 py-0.5 font-mono text-[0.6875rem] text-slate ' +
        className
      }
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
      <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
    </span>
  )
}
