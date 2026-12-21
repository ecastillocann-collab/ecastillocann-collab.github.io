import { useEffect, useState } from 'react'
import { navLinks, site } from '../data/site'
import { CloseIcon, GitHubIcon, MenuIcon } from './Icons'

export function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="group flex min-w-0 items-baseline gap-3" aria-label={`${site.name} — back to top`}>
          <span className="truncate text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink">{site.name}</span>
          <span className="hidden font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted sm:inline">
            {site.role}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm text-slate transition-colors hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-card px-3 text-sm font-medium text-ink transition-colors hover:border-line-strong"
          >
            <GitHubIcon />
            <span className="hidden sm:inline">GitHub</span>
            <span className="sr-only sm:hidden">GitHub (opens in new tab)</span>
          </a>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-card text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Primary mobile"
        hidden={!open}
        className="border-t border-line bg-canvas lg:hidden"
      >
        <ul className="container-page grid grid-cols-2 gap-x-4 py-3 sm:grid-cols-3">
          {navLinks.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-2 py-2.5 text-sm text-ink"
              >
                <span className="tnum font-mono text-[0.6875rem] text-muted">{String(i + 1).padStart(2, '0')}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
