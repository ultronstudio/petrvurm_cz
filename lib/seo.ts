import type { Metadata } from 'next';
import { SITE_URL } from '@/site.config';
import { IDENTITY, SOCIAL_LINKS } from '@/lib/identity';

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const SOCIAL_PROFILES = SOCIAL_LINKS.map((link) => link.href);

export function absoluteUrl(value: string): string {
  if (/^https?:\/\//i.test(value)) return value;
  return `${SITE_URL}${value.startsWith('/') ? value : `/${value}`}`;
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

/** Výchozí obrázek pro sdílení (skutečná fotografie, žádná generovaná grafika). */
export const DEFAULT_OG_IMAGE = {
  url: IDENTITY.portrait,
  width: IDENTITY.portraitSize.width,
  height: IDENTITY.portraitSize.height,
  alt: IDENTITY.name,
};

type PageMetadataInput = {
  /** Titulek bez názvu webu. Šablona v layoutu doplní „| Petr Vurm“. */
  title: string;
  description: string;
  /** Cesta stránky, např. /programovani. Slouží jako canonical i og:url. */
  path: string;
  type?: 'website' | 'article' | 'profile';
  image?: { url: string; width?: number; height?: number; alt?: string };
  noindex?: boolean;
};

/** Jednotná metadata stránky včetně canonical, Open Graph a Twitter karty. */
export function pageMetadata({ title, description, path, type = 'website', image = DEFAULT_OG_IMAGE, noindex }: PageMetadataInput): Metadata {
  const shareTitle = `${title} – ${IDENTITY.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      type,
      siteName: IDENTITY.name,
      locale: 'cs_CZ',
      images: [image],
    },
    twitter: {
      card: 'summary',
      title: shareTitle,
      description,
      images: [image.url],
    },
  };
}

export const personJsonLd = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: IDENTITY.name,
  givenName: IDENTITY.givenName,
  familyName: IDENTITY.familyName,
  url: SITE_URL,
  mainEntityOfPage: `${SITE_URL}/o-mne`,
  image: absoluteUrl(IDENTITY.portrait),
  jobTitle: IDENTITY.jobTitle,
  description: `Programátor a poskytovatel IT služeb. Programování se věnuje od roku ${IDENTITY.programmingSince}, od roku ${IDENTITY.businessSince} podniká.`,
  email: `mailto:${IDENTITY.email}`,
  telephone: IDENTITY.phone,
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'IČ',
    value: IDENTITY.ico,
  },
  sameAs: SOCIAL_PROFILES,
  knowsAbout: [
    'Vývoj softwaru',
    'Webové aplikace',
    'PHP',
    'Laravel',
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Databáze',
    'API integrace',
    'Počítačové sítě',
    'Správa Linux serverů',
    'Kybernetická bezpečnost',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: IDENTITY.email,
    telephone: IDENTITY.phone,
    availableLanguage: 'cs',
  },
} as const;

export const websiteJsonLd = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: IDENTITY.name,
  description: 'Osobní web Petra Vurma: služby, projekty, blog a osobní tvorba.',
  inLanguage: 'cs-CZ',
  author: { '@id': PERSON_ID },
  publisher: { '@id': PERSON_ID },
  about: { '@id': PERSON_ID },
} as const;

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

type PageGraphInput = {
  path: string;
  name: string;
  description: string;
  /** Typ stránky podle schema.org, výchozí WebPage. */
  type?: string;
  /** Okruh drobečkové navigace bez úvodní stránky (ta se doplní). */
  crumbs?: BreadcrumbItem[];
  /** Další uzly grafu (Service, ItemList, ...). */
  extra?: Record<string, unknown>[];
  /** @id hlavní entity stránky. */
  mainEntityId?: string;
};

/** Sestaví JSON-LD graf stránky: WebPage + BreadcrumbList + další uzly. */
export function pageGraph({ path, name, description, type = 'WebPage', crumbs = [], extra = [], mainEntityId }: PageGraphInput) {
  const url = absoluteUrl(path);
  const breadcrumbId = `${url}#breadcrumb`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': type,
        '@id': `${url}#page`,
        url,
        name: `${name} – ${IDENTITY.name}`,
        description,
        inLanguage: 'cs-CZ',
        isPartOf: { '@id': WEBSITE_ID },
        author: { '@id': PERSON_ID },
        ...(mainEntityId ? { mainEntity: { '@id': mainEntityId } } : {}),
        breadcrumb: { '@id': breadcrumbId },
      },
      {
        ...breadcrumbJsonLd([{ name: IDENTITY.name, path: '/' }, ...crumbs]),
        '@id': breadcrumbId,
      },
      ...extra,
    ],
  };
}
