import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { ArrowUpRight, CheckIcon, CopyIcon, GitHubIcon, MailIcon } from './Icons'

const secondaryButton =
  'inline-flex h-12 items-center gap-2.5 rounded-md border border-white/25 px-5 text-sm font-medium text-white transition-colors hover:border-white/60 hover:bg-white/5 focus-visible:border-white/70'

function fallbackCopy(text: string): boolean {
  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '0'
    textarea.style.left = '-9999px'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function handleCopy() {
    let ok = false
    try {
      await navigator.clipboard.writeText(site.email)
      ok = true
    } catch {
      ok = fallbackCopy(site.email)
    }
    if (!ok) return

    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? 'Email address copied' : `Copy email address ${site.email}`}
        className={`${secondaryButton} justify-center`}
      >
        {copied ? (
          <CheckIcon className="shrink-0 text-white" />
        ) : (
          <CopyIcon className="shrink-0 text-white/70" />
        )}
        {/* Both labels share one grid cell so the button width never shifts when the state changes. */}
        <span className="grid text-left">
          <span className={`col-start-1 row-start-1 ${copied ? 'invisible' : ''}`} aria-hidden="true">
            Copy email
          </span>
          <span className={`col-start-1 row-start-1 ${copied ? '' : 'invisible'}`} aria-hidden="true">
            Copied
          </span>
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </>
  )
}

export function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="bg-ink text-white">
      <div className="container-page py-20 sm:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/60">
          <span className="tnum text-white">05</span>
          <span className="mx-2 text-white/30" aria-hidden="true">
            /
          </span>
          Contact
        </p>
        <h2
          id="contact-title"
          className="mt-6 max-w-4xl text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-balance sm:text-[3rem]"
        >
          Hiring for a remote Senior BI, Analytics Engineering or Data Engineering role? Let’s talk.
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
          I’m open to conversations with teams across the US and Canada who need trustworthy models, verified pipelines
          and reporting that drives decisions.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex h-12 min-w-0 items-center gap-2.5 rounded-md bg-white px-5 text-sm font-medium text-ink transition-colors hover:bg-white/90"
          >
            <MailIcon className="shrink-0" />
            <span className="min-w-0 [overflow-wrap:anywhere]">{site.email}</span>
          </a>
          <CopyEmailButton />
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryButton}
          >
            <GitHubIcon className="shrink-0" />
            github.com/ecastillocann-collab
            <ArrowUpRight className="shrink-0 text-white/60" />
            <span className="sr-only">(opens in new tab)</span>
          </a>
        </div>

        <div className="mt-20 flex flex-col gap-2 border-t border-white/15 pt-6 font-mono text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{site.location} · Remote — US &amp; Canada</p>
          <p className="tnum">© 2026 {site.name}</p>
        </div>
      </div>
    </footer>
  )
}
