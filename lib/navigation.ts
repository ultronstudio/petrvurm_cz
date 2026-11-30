// Jediný zdroj navigace pro hlavní menu, mobilní menu, patičku, sitemap a llms.txt.
// Žádné lokální importy (načítají ho i testy).

export type NavLink = { name: string; href: string };
export type NavItem = NavLink & { children?: readonly NavLink[] };

export const SERVICE_PAGES = [
  {
    name: 'Programování',
    href: '/programovani',
    summary: 'Weby a aplikace, e-shopy, propojení systémů přes API, opravy a revize existujícího kódu.',
  },
  {
    name: 'IT servis a správa IT',
    href: '/it-servis',
    summary: 'Počítače, domácí i firemní sítě, Linux servery, domény a zálohování.',
  },
  {
    name: 'Kybernetická bezpečnost',
    href: '/kyberbezpecnost',
    summary: 'Kontrola zabezpečení aplikací a kódu, zabezpečení serverů a počítačů, ochrana před podvody.',
  },
  {
    name: 'Výuka, přednášky a workshopy',
    href: '/vyuka',
    summary: 'Doučování, mentoring, přednášky a workshopy pro školy, knihovny, firmy i veřejnost.',
  },
] as const;

export const MAIN_NAV: readonly NavItem[] = [
  { name: 'Úvod', href: '/' },
  { name: 'Služby', href: '/#sluzby', children: SERVICE_PAGES },
  { name: 'Projekty', href: '/projekty' },
  { name: 'Blog', href: '/blog' },
  { name: 'O mně', href: '/o-mne' },
  { name: 'Osobní', href: '/osobni' },
  { name: 'Ceník', href: '/cenik' },
  { name: 'Kontakt', href: '/kontakt' },
];

export const LEGAL_NAV: readonly NavLink[] = [
  { name: 'Obchodní podmínky', href: '/obchodni-podminky' },
  { name: 'Zásady ochrany osobních údajů', href: '/gdpr' },
];

/** Statické stránky zařazené do sitemap (dynamické – projekty, články, lokality – přidává sitemap sám). */
export const STATIC_ROUTES: readonly string[] = [
  ...new Set([
    ...MAIN_NAV.flatMap((item) => [item.href, ...(item.children?.map((child) => child.href) ?? [])]),
    ...LEGAL_NAV.map((item) => item.href),
  ].map((href) => href.split('#')[0] || '/')),
];
