// Čisté pomocné funkce pro JSON-LD a sitemap, bez závislosti na Next.js.
type Price = { amount: number; from?: boolean; unit?: 'h' | '60 min'; plusHardware?: boolean };

export function priceSpecification(spec: Price) {
  return {
    '@type': spec.unit ? 'UnitPriceSpecification' : 'PriceSpecification',
    ...(spec.from ? { minPrice: spec.amount } : { price: spec.amount }),
    priceCurrency: 'CZK',
    ...(spec.unit ? { unitCode: 'HUR', unitText: spec.unit === '60 min' ? '60 minut' : 'hodina' } : {}),
    ...(spec.plusHardware ? { description: 'Hardware se účtuje zvlášť.' } : {}),
  };
}

// Nepřevádíme neúplné nebo nepřesné datum na vymyšlený den.
const MONTHS = ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'];

export function schemaDate(value: string): string | undefined {
  let iso = value.trim();
  const localized = iso.match(/^(\d{1,2})\.\s+([^\s]+)\s+(\d{4})$/u);
  if (localized) {
    const month = MONTHS.indexOf(localized[2].toLocaleLowerCase('cs')) + 1;
    if (!month) return undefined;
    iso = localized[3] + '-' + String(month).padStart(2, '0') + '-' + localized[1].padStart(2, '0');
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return undefined;
  const parsed = new Date(iso + 'T00:00:00Z');
  return Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== iso ? undefined : iso;
}

export type ProjectSchemaType = 'CreativeWork' | 'SoftwareApplication' | 'MobileApplication' | 'WebApplication' | 'VideoGame' | 'SoftwareSourceCode';

type ProjectSchemaData = {
  slug: string;
  title: string;
  description: string;
  schemaType: ProjectSchemaType;
  previewImage: string;
  technologies: string[];
  authorship: 'author' | 'contributor';
  created: string;
  updated: string;
  codeRepository: string;
  programmingLanguages: string[];
  operatingSystems: string[];
  applicationCategory: string;
  softwareVersion: string;
};

export function projectEntity(project: ProjectSchemaData, siteUrl: string, personId: string, detail = false, license?: string) {
  const url = siteUrl + '/projekty/' + project.slug;
  const software = ['SoftwareApplication', 'MobileApplication', 'WebApplication', 'VideoGame'].includes(project.schemaType);
  return {
    '@type': project.schemaType,
    '@id': url + '#project',
    url,
    name: project.title,
    description: project.description,
    creator: project.authorship === 'author' ? { '@id': personId } : undefined,
    contributor: project.authorship === 'contributor' ? { '@id': personId } : undefined,
    ...(detail ? {
      image: project.previewImage ? new URL(project.previewImage, siteUrl).href : undefined,
      inLanguage: 'cs-CZ',
      keywords: project.technologies.length ? project.technologies.join(', ') : undefined,
      dateCreated: schemaDate(project.created),
      dateModified: schemaDate(project.updated),
      license,
      ...(software ? {
        applicationCategory: project.applicationCategory || undefined,
        operatingSystem: project.operatingSystems.length ? project.operatingSystems : undefined,
        softwareVersion: project.softwareVersion || undefined,
      } : {}),
      ...(project.schemaType === 'SoftwareSourceCode' ? {
        codeRepository: project.codeRepository || undefined,
        programmingLanguage: project.programmingLanguages.length ? project.programmingLanguages : undefined,
      } : {}),
      mainEntityOfPage: { '@id': url + '#page' },
    } : {}),
  };
}

type IndexableProject = { slug: string; index: boolean; updated: string };
type IndexablePost = { slug: string; index: boolean; publishedAt: string; updatedAt: string | null };
type SitemapEntry = { path: string; lastModified?: string };

/** Vstupem jsou už pouze publikované projekty a články, nikoli koncepty. */
export function sitemapEntries(staticRoutes: readonly string[], projects: readonly IndexableProject[], cities: readonly { slug: string }[], posts: readonly IndexablePost[]): SitemapEntry[] {
  const entries = new Map<string, SitemapEntry>();
  const add = (path: string, lastModified?: string) => {
    entries.set(path, { path, ...(lastModified ? { lastModified } : {}) });
  };
  staticRoutes.forEach((route) => add(route));
  projects.filter((project) => project.index).forEach((project) => add('/projekty/' + project.slug, schemaDate(project.updated)));
  cities.forEach((city) => add('/it-servis/' + city.slug));
  posts.filter((post) => post.index).forEach((post) => add('/blog/' + post.slug, post.updatedAt ?? post.publishedAt));
  return [...entries.values()];
}
