export const site = {
  name: 'Erick Castillo-Canas',
  role: 'BI & Analytics Engineering',
  email: 'ecastillocann@gmail.com',
  github: 'https://github.com/ecastillocann-collab',
  location: 'Pickering, Ontario, Canada',
  availability: 'Available for remote roles — US & Canada',
} as const

/** `number` matches the section's on-page number and is shown in the mobile menu. */
export const navLinks = [
  { href: '#flagship', number: '01', label: 'Flagship' },
  { href: '#projects', number: '04', label: 'Projects' },
  { href: '#impact', number: '05', label: 'Enterprise Impact' },
  { href: '#stack', number: '06', label: 'Stack' },
  { href: '#contact', number: '07', label: 'Contact' },
] as const
