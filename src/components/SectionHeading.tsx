import type { ReactNode } from 'react'

interface Props {
  number: string
  label: string
  title: string
  id: string
  children?: ReactNode
}

export function SectionHeading({ number, label, title, id, children }: Props) {
  return (
    <header className="grid gap-6 border-t border-ink/90 pt-5 md:grid-cols-12 md:gap-8">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate md:col-span-3">
        <span className="tnum text-ink">{number}</span>
        <span className="mx-2 text-line-strong" aria-hidden="true">
          /
        </span>
        {label}
      </p>
      <div className="md:col-span-9">
        <h2
          id={id}
          className="text-[1.875rem] font-semibold leading-[1.1] tracking-[-0.025em] text-ink text-balance sm:text-[2.5rem]"
        >
          {title}
        </h2>
        {children ? <div className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-slate">{children}</div> : null}
      </div>
    </header>
  )
}
