import { useCallback, useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { DashboardView } from '../data/dashboard'
import { ArrowLeft, ArrowRight, CloseIcon } from './Icons'

interface Props {
  items: DashboardView[]
  index: number
  /** Report name prefixed to the page title, e.g. "Northbank 311". */
  reportLabel: string
  onClose: () => void
  onNavigate: (index: number) => void
}

const FOCUSABLE = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'

export function Lightbox({ items, index, reportLabel, onClose, onNavigate }: Props) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const count = items.length
  const item = items[index]

  const prev = useCallback(() => onNavigate((index - 1 + count) % count), [index, count, onNavigate])
  const next = useCallback(() => onNavigate((index + 1) % count), [index, count, onNavigate])

  // Move focus into the dialog on open; the parent restores focus on close.
  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  // Scroll lock with scrollbar compensation.
  useEffect(() => {
    const { body, documentElement } = document
    const scrollbar = window.innerWidth - documentElement.clientWidth
    const prevOverflow = body.style.overflow
    const prevPadding = body.style.paddingRight
    body.style.overflow = 'hidden'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    return () => {
      body.style.overflow = prevOverflow
      body.style.paddingRight = prevPadding
    }
  }, [])

  // Keyboard: Escape, arrows, focus trap.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        prev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        next()
      } else if (e.key === 'Tab' && dialogRef.current) {
        const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
        if (nodes.length === 0) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, prev, next])

  const navBtn =
    'inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-white/5 text-white transition-colors hover:bg-white/15 focus-visible:outline-white'

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex flex-col bg-ink"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <p className="tnum font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-white/60" aria-live="polite">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </p>
          <h2 id={titleId} className="truncate text-sm font-medium text-white">
            {reportLabel} — {item.title}
          </h2>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" className={navBtn} onClick={prev} aria-label="Previous dashboard">
            <ArrowLeft />
          </button>
          <button type="button" className={navBtn} onClick={next} aria-label="Next dashboard">
            <ArrowRight />
          </button>
          <button ref={closeRef} type="button" className={navBtn} onClick={onClose} aria-label="Close viewer">
            <CloseIcon />
          </button>
        </div>
      </div>

      <div
        className="flex min-h-0 flex-1 items-center justify-center p-3 sm:p-8"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        <img
          key={item.id}
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          className="h-auto max-h-full w-auto max-w-full rounded-sm object-contain shadow-2xl ring-1 ring-white/10"
          decoding="async"
        />
      </div>

      <p className="border-t border-white/10 px-4 py-3 text-center text-sm leading-relaxed text-white/75 sm:px-6">
        {item.caption}
      </p>
    </div>,
    document.body,
  )
}
