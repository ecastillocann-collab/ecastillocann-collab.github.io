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
    title: 'Copperline: Multi-tenant invoicing and job costing platform',
    summary:
      'Built for two Canadian trades businesses to replace manual Word and PDF invoicing and spreadsheet tracking. One multi-tenant app handles invoicing, payments, supplier-bill job costing and HST reporting.',
    engineering: [
      {
        name: 'Integer-cent ledger',
        detail:
          'Every stored amount is a whole number of cents in a BIGINT column. No money is stored as floating point.',
      },
      {
        name: 'Derived payment state',
        detail:
          'Paid and overdue are computed from payments and due dates, not stored as statuses. Recording a payment locks the invoice row with SELECT ... FOR UPDATE.',
      },
      {
        name: 'Tenant isolation',
        detail:
          "Business tables carry a business_id. Lookups and dashboard widgets filter on the current business, and the PDF route checks that the user belongs to the invoice's business.",
      },
      {
        name: 'Operator-only account management',
        detail:
          'The is_operator flag is not mass assignable. UserPolicy defines every ability, because Filament allows an ability that has no policy method.',
      },
      {
        name: 'Word import and 2026 reconciliation',
        detail:
          'Console commands import 259 historical 2026 Word invoices across 24 customer accounts under their original numbers. Idempotent single-transaction reconciliation scripts then applied 239 verified cheque and e-Transfer payment rows.',
      },
      {
        name: 'Nightly off-site backups',
        detail:
          'A nightly pg_dump --format=custom backs up PostgreSQL 18 to a private Cloudflare R2 bucket that keeps the newest 30 backups. A pg_restore drill finished in 153 ms with 0 errors and exact row and balance parity.',
      },
      {
        name: 'Dashboard design system',
        detail:
          'The admin dashboard and receivables overview use a custom CSS design-token system and Archivo typography built on top of Filament.',
      },
      {
        name: 'Automated tests',
        detail: '253 automated tests pass on PostgreSQL 18 in GitHub Actions. CI also runs the suite on SQLite.',
      },
    ],
    stack: [
      'Laravel 13',
      'Filament 5',
      'PostgreSQL',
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
