/**
 * Client systems: production work in private repositories.
 *
 * These entries have no repository links. Set `liveUrl` only for a public site.
 */
export interface ClientSystem {
  /** Stable slug, used as React key and heading id. */
  id: string
  /** Small monospace label above the title. */
  kicker: string
  title: string
  summary: string
  engineering: Array<{ name: string; detail: string }>
  stack: string[]
  /** Shown in the panel footer in place of a repository link. */
  accessLabel: string
  liveUrl?: string
}

export const CLIENT_SYSTEMS_ANCHOR = 'client-systems'

export const clientSystems: ClientSystem[] = [
  {
    id: 'copperline',
    kicker: 'Internal business app',
    title: 'Copperline: Multi-\u2060tenant invoicing and receivables platform',
    summary:
      'Built for two Canadian trades businesses to replace manual Word and PDF invoicing. A single multi-tenant app handles invoices, receivables, supplier costs and HST reporting.',
    engineering: [
      {
        name: 'Integer-cent ledger and derived status',
        detail:
          'Amounts are stored as whole cents in BIGINT columns. Paid and overdue are computed from payments and due dates, not stored as statuses. Recording a payment locks the invoice row.',
      },
      {
        name: 'Invoice import and payment matching',
        detail:
          '259 historical invoices for 24 customers were imported under their original numbers. Two reconciliation scripts loaded cheque and e-Transfer payments into the ledger, for 239 payment entries in total. Each script runs in a single transaction and is written to skip payments already recorded.',
      },
      {
        name: 'Tenant isolation and operator access',
        detail:
          'Business records carry a business_id, and the app refuses to link invoices or payments across businesses. Only operators can manage user accounts.',
      },
      {
        name: 'Invoice links, email and reminders',
        detail:
          "Staff can turn off a customer's private invoice link. They send invoices and overdue reminders manually through Postmark. Newly issued invoices save their printed details, so later customer or business changes do not alter the PDF.",
      },
      {
        name: 'Online payments with Stripe Connect',
        detail:
          "Each business receives online payments in its own Stripe account. Copperline stores the account ID but never the account's API keys. Checkout offers Canadian pre-authorized debit and optional card. Both work end to end in Stripe's sandbox but have not yet taken a live payment.",
      },
      {
        name: 'Stripe webhooks',
        detail:
          'Copperline records online payments only from signed webhooks and ignores repeated events. Bank payments remain pending until they clear or fail. A refund or dispute reverses the affected payment amount and raises the balance due.',
      },
      {
        name: 'Nightly off-site backups',
        detail:
          'A scheduled nightly job backs up PostgreSQL to a private Cloudflare R2 bucket and keeps the newest 30 backups.',
      },
      {
        name: 'Automated tests and a pinned Stripe API',
        detail:
          'Over 1,000 tests pass on PostgreSQL 18 in CI. A sandbox test exposed a breaking Stripe API change that the mocked tests missed, so the API version is now pinned.',
      },
    ],
    stack: [
      'Laravel 13',
      'Filament 5',
      'PostgreSQL',
      'Stripe Connect',
      'Postmark',
      'DomPDF',
      'Cloudflare R2',
      'Docker',
      'Render',
      'GitHub Actions',
    ],
    accessLabel: 'Private Client System',
  },

  {
    id: 'handal-c-plumbing',
    kicker: 'Public website and admin panel',
    title: 'Handal C Plumbing: Production website, lead capture and automated backups',
    summary:
      'The live marketing site for a Durham Region plumbing contractor, with a service catalog, moderated reviews and a contact form that captures leads. Staff manage the content in a Filament admin panel.',
    engineering: [
      {
        name: 'Server-side rendered React',
        detail: 'Inertia renders the React pages to HTML on the server, and React hydrates them in the browser.',
      },
      {
        name: 'Hydration behind Cloudflare',
        detail:
          'The rendered markup is wrapped in Cloudflare email_off comments. Email Address Obfuscation then cannot rewrite mailto links and break hydration.',
      },
      {
        name: 'Nightly backups',
        detail:
          'A scheduled command takes a SQLite snapshot with VACUUM INTO, compresses it with gzip and uploads it to Cloudflare R2. It keeps the newest 30 backups per environment.',
      },
      {
        name: 'SQLite on a persistent disk',
        detail: 'The database is one file on a Render persistent disk, so the site needs no database server.',
      },
      {
        name: 'Public form protection',
        detail:
          'The contact and review forms have a honeypot field and a throttle keyed on the real visitor IP from Cloudflare.',
      },
      {
        name: 'Automated tests',
        detail:
          '34 automated tests pass in GitHub Actions. The same CI workflow builds the Vite client and SSR bundles.',
      },
    ],
    stack: [
      'Laravel 13',
      'Inertia.js',
      'React SSR',
      'Filament 5',
      'Tailwind CSS',
      'SQLite',
      'Cloudflare',
      'Cloudflare R2',
      'Docker',
      'Render',
      'GitHub Actions',
    ],
    accessLabel: 'Private Client Repo',
    liveUrl: 'https://handalcplumbing.ca',
  },
]
