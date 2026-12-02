// Jediný zdroj identity a kontaktních údajů. Žádné lokální importy (načítají ho i testy).

export const IDENTITY = {
  name: 'Petr Vurm',
  givenName: 'Petr',
  familyName: 'Vurm',
  jobTitle: 'Programátor a poskytovatel IT služeb',
  email: 'kontakt@petrvurm.cz',
  phone: '+420732361259',
  phoneDisplay: '+420 732 361 259',
  ico: '21180164',
  vatStatus: 'neplátce DPH',
  location: 'Nechanice u Hradce Králové',
  programmingSince: 2017,
  businessSince: 2024,
  portrait: '/images/me/cro_interview.webp',
  portraitSize: { width: 360, height: 480 },
  profiles: {
    github: 'https://github.com/ultronstudio',
    linkedin: 'https://www.linkedin.com/in/petrvurm/',
    facebook: 'https://www.facebook.com/vurmpetr',
    instagram: 'https://www.instagram.com/ultronek/',
  },
} as const;

/** Veřejně doložené certifikáty, zobrazené na profilu. */
export const CREDENTIALS = [
  { name: 'Cisco Networking Academy – Network Technician Career Path', path: '/docs/certificates/cisco/network-technician-career-path.pdf', issuer: 'Cisco Networking Academy' },
  { name: 'Cisco Networking Academy – JavaScript Essentials 1', path: '/docs/certificates/cisco/javascript-essentials-1.pdf', issuer: 'Cisco Networking Academy' },
  { name: 'DofE – bronzová úroveň', path: '/docs/certificates/dofe/bronze.pdf', issuer: 'DofE' },
] as const;

export const SOCIAL_LINKS = [
  { name: 'GitHub', href: IDENTITY.profiles.github },
  { name: 'LinkedIn', href: IDENTITY.profiles.linkedin },
  { name: 'Facebook', href: IDENTITY.profiles.facebook },
  { name: 'Instagram', href: IDENTITY.profiles.instagram },
] as const;

export const SITE_TITLE = `${IDENTITY.name} – programátor a poskytovatel IT služeb`;
export const SITE_DESCRIPTION =
  'Osobní web Petra Vurma: programování, IT servis a správa IT, kybernetická bezpečnost, výuka, přednášky a workshopy, projekty a blog.';

export function mailto(subject?: string): string {
  return subject
    ? `mailto:${IDENTITY.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${IDENTITY.email}`;
}

/** Typy poptávek na stránce Kontakt. Předmět e-mailu se skládá z názvu. */
export const REQUEST_TYPES = [
  { name: 'Programování', hint: 'co má aplikace nebo úprava dělat, odkaz na stávající web či repozitář, termín' },
  { name: 'IT servis', hint: 'o jaké zařízení jde, co se s ním děje a kde se nachází' },
  { name: 'Správa IT', hint: 'kolik máte počítačů a serverů, jaké služby používáte a v jakém je to stavu' },
  { name: 'Kybernetická bezpečnost', hint: 'co se má zkontrolovat, komu systém patří a jaký rozsah požadujete' },
  { name: 'Výuka', hint: 'téma, úroveň, počet lekcí, online nebo osobně' },
  { name: 'Přednášky a workshopy', hint: 'téma, cílová skupina, počet účastníků, termín a místo' },
  { name: 'B2B spolupráce', hint: 'rozsah práce, technologie a představa o spolupráci' },
  { name: 'Ostatní dotazy', hint: 'cokoli, co se nevešlo do předchozích oblastí' },
] as const;
