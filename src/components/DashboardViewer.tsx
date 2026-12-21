import { useCallback, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { DashboardView } from '../data/dashboard'
import { ExpandIcon } from './Icons'
import { Lightbox } from './Lightbox'

interface Props {
  /** Report pages, in tab order. */
  items: DashboardView[]
  /** Report name, used in the tablist label and lightbox title. */
  reportLabel: string
  /** Unique prefix so several viewers can coexist with distinct tab/panel ids. */
  idPrefix: string
}

export function DashboardViewer({ items: dashboards, reportLabel, idPrefix }: Props) {
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const imageRefs = useRef<Array<HTMLButtonElement | null>>([])

  const select = (i: number) => {
    setActive(i)
    tabRefs.current[i]?.focus()
  }

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = dashboards.length
    let next: number | null = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (active + 1) % n
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (active - 1 + n) % n
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = n - 1
    if (next !== null) {
      e.preventDefault()
      select(next)
    }
  }

  const closeLightbox = useCallback(() => {
    const current = lightbox
    setLightbox(null)
    // Return focus to the trigger of the image that was last shown.
    if (current !== null) requestAnimationFrame(() => imageRefs.current[current]?.focus())
  }, [lightbox])
  const navigateLightbox = useCallback((i: number) => {
    setLightbox(i)
    setActive(i)
  }, [])

  return (
    <div>
      <div
        role="tablist"
        aria-label={`${reportLabel} Power BI report pages`}
        className="grid grid-cols-3 border-b border-line sm:flex sm:gap-1"
      >
        {dashboards.map((d, i) => {
          const selected = i === active
          return (
            <button
              key={d.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              id={`${idPrefix}-tab-${d.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${idPrefix}-panel-${d.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onTabKey}
              className={
                '-mb-px flex min-w-0 flex-col items-start gap-0.5 border-b-2 px-2 py-3 text-left font-mono text-[0.6875rem] leading-snug tracking-[0.02em] transition-colors sm:flex-row sm:gap-2 sm:px-4 sm:text-xs ' +
                (selected ? 'border-royal text-ink' : 'border-transparent text-muted hover:text-ink')
              }
            >
              <span className="tnum text-muted">{d.tab.slice(0, 2)}</span>
              <span className="min-w-0 [overflow-wrap:anywhere]">{d.tab.slice(3)}</span>
            </button>
          )
        })}
      </div>

      {dashboards.map((d, i) => (
        <div
          key={d.id}
          id={`${idPrefix}-panel-${d.id}`}
          role="tabpanel"
          aria-labelledby={`${idPrefix}-tab-${d.id}`}
          hidden={i !== active}
          className="pt-6"
        >
          <figure>
            <div className="group relative overflow-hidden rounded-md border border-line bg-card shadow-[0_1px_2px_rgba(11,25,44,0.04),0_18px_40px_-24px_rgba(11,25,44,0.28)]">
              <button
                ref={(el) => {
                  imageRefs.current[i] = el
                }}
                type="button"
                onClick={() => setLightbox(i)}
                className="block w-full cursor-zoom-in focus-visible:outline-offset-[-3px]"
                aria-label={`Expand ${d.title} dashboard`}
              >
                <img
                  src={d.src}
                  alt={d.alt}
                  width={d.width}
                  height={d.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                  style={{ aspectRatio: `${d.width} / ${d.height}` }}
                />
              </button>
              <button
                type="button"
                onClick={() => setLightbox(i)}
                tabIndex={-1}
                aria-hidden="true"
                className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded border border-line bg-card/95 px-2.5 py-1.5 font-mono text-[0.6875rem] text-ink shadow-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
              >
                <ExpandIcon width={12} height={12} />
                Expand
              </button>
            </div>
            <figcaption className="mt-4 flex flex-col gap-1 sm:flex-row sm:gap-6">
              <span className="tnum shrink-0 font-mono text-xs text-muted">
                Page {String(i + 1).padStart(2, '0')} of {String(dashboards.length).padStart(2, '0')}
              </span>
              <span className="text-sm leading-relaxed text-slate">{d.caption}</span>
            </figcaption>
          </figure>
        </div>
      ))}

      {lightbox !== null ? (
        <Lightbox items={dashboards} index={lightbox} reportLabel={reportLabel} onClose={closeLightbox} onNavigate={navigateLightbox} />
      ) : null}
    </div>
  )
}
