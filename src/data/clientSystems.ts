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
    title: 'Copperline: Multi-tenant invoicing and receivables platform',
    summary:
      "Built to replace manual Word and PDF invoicing for a Canadian business. One multi-tenant app handles invoices, receivables, supplier costs and HST reporting. Online payments have been tested only in Stripe's sandbox.",
    engineering: [
      {
        name: 'Integer-cent ledger and derived status',
        detail:
          'Every stored amount is a whole number of cents in a BIGINT column. Paid and overdue are computed from payments and dates, not stored as statuses. Recording a payment locks the invoice row.',
      },
      {
        name: 'Tenant isolation and operator access',
        detail:
          'Business records carry a business_id, and the models refuse links between businesses. Only operators can manage user accounts.',
      },
      {
        name: 'Invoice links, email and reminders',
        detail:
          'Each customer link is private and can be turned off. Staff send invoices and overdue reminders by hand through Postmark. Issuing an invoice saves a snapshot of its printed details, so later record edits do not change its PDF.',
      },
      {
        name: 'Stripe Connect with Standard accounts',
        detail:
          'Each business owns its Stripe account and receives the money there. The app stores the account ID, never its keys. Checkout supports Canadian pre-authorized debit, with card optional.',
      },
      {
        name: 'Webhook-driven payment records',
        detail:
          'Online payments are recorded only from signed webhooks, and a repeated event changes nothing. Bank payments stay pending until they clear or fail. Refunds and disputes correct the invoice balance.',
      },
      {
        name: 'Word invoice import',
        detail:
          'One console command parses old Word invoices into a report for review. A second imports them under their original numbers, with one transaction per document.',
      },
      {
        name: 'Nightly off-site backups',
        detail:
          'A nightly pg_dump --format=custom backs up PostgreSQL to a private Cloudflare R2 bucket that keeps the newest 30 backups.',
      },
      {
        name: 'Automated tests and a pinned Stripe API',
        detail:
          '1002 tests pass on PostgreSQL 18 in GitHub Actions, and CI also runs the suite on SQLite. A sandbox run caught a breaking Stripe API change that the mocked tests missed, so the API version is now pinned.',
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
