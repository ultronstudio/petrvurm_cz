import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { ProjectSchemaType } from './structured-data';

/**
 * Jednotný zdroj projektů. Čte a validuje projekty/*.md, ze kterých se generuje
 * výpis projektů, homepage, sitemap, llms.txt i detail projektu.
 */

export const PROJECT_CATEGORIES = {
  commercial: 'Komerční a zakázkové projekty',
  own: 'Vlastní projekty',
  school: 'Školní a týmové projekty',
  'open-source': 'Open source',
  experimental: 'Experimentální projekty',
} as const;

export type ProjectCategory = keyof typeof PROJECT_CATEGORIES;

export const PROJECT_STATES = {
  ongoing: 'Probíhá',
  completed: 'Dokončeno',
  discontinued: 'Ukončeno',
} as const;

export type ProjectState = keyof typeof PROJECT_STATES;

export type Project = {
  slug: string;
  title: string;
  description: string;
  category: ProjectCategory;
  /** Textový popis stavu, např. „Průběžná údržba“. Nevyplňuje se, pokud stav není doložen. */
  status: string;
  /** Strojově čitelný stav. Chybí, pokud není doložen. */
  state: ProjectState | null;
  featured: boolean;
  /** false = stránka není v sitemap a má noindex. */
  index: boolean;
  /** false = projekt se nezobrazuje ve výpisech (stránka zůstává dostupná). */
  listed: boolean;
  previewImage: string;
  technologies: string[];
  schemaType: ProjectSchemaType;
  codeRepository: string;
  programmingLanguages: string[];
  operatingSystems: string[];
  applicationCategory: string;
  softwareVersion: string;
  website: string;
  created: string;
  updated: string;
  licence: string;
  /** Skutečný podíl autora na projektu. */
  role: string;
  authorship: 'author' | 'contributor';
  order: number;
  content: string;
};

const PROJECTS_DIRECTORY = path.join(process.cwd(), 'projekty');
const PUBLIC_DIRECTORY = path.join(process.cwd(), 'public');

function fail(file: string, message: string): never {
  throw new Error(`projekty/${file}: ${message}`);
}

function stringValue(data: Record<string, unknown>, key: string, file: string, required = false): string {
  const value = data[key];
  if (value === undefined || value === null || value === '') {
    if (required) fail(file, `chybí povinné pole „${key}“.`);
    return '';
  }
  if (typeof value !== 'string') fail(file, `pole „${key}“ musí být text.`);
  return value.trim();
}

function boolValue(data: Record<string, unknown>, key: string, fallback: boolean, file: string): boolean {
  const value = data[key];
  if (value === undefined) return fallback;
  if (typeof value !== 'boolean') fail(file, `pole „${key}“ musí být true nebo false.`);
  return value;
}

type Frontmatter = Record<string, unknown>;

function parseCategory(data: Frontmatter, file: string): ProjectCategory {
  const category = stringValue(data, 'category', file, true);
  if (!(category in PROJECT_CATEGORIES)) fail(file, `neznámá kategorie „${category}“ (povoleno: ${Object.keys(PROJECT_CATEGORIES).join(', ')}).`);
  return category as ProjectCategory;
}

function parseState(data: Frontmatter, file: string): ProjectState | null {
  const state = stringValue(data, 'state', file);
  if (state && !(state in PROJECT_STATES)) fail(file, `neznámý stav „${state}“ (povoleno: ${Object.keys(PROJECT_STATES).join(', ')}).`);
  return (state || null) as ProjectState | null;
}

function parseAuthorship(data: Frontmatter, file: string): Project['authorship'] {
  const authorship = stringValue(data, 'authorship', file) || 'author';
  if (authorship !== 'author' && authorship !== 'contributor') fail(file, 'pole „authorship“ musí být author nebo contributor.');
  return authorship;
}

function parseTextList(data: Frontmatter, key: string, file: string): string[] {
  const values = data[key] ?? [];
  if (!Array.isArray(values) || values.some((item) => typeof item !== 'string' || !item.trim())) fail(file, `pole „${key}“ musí být seznam neprázdných textů.`);
  return [...new Set((values as string[]).map((value) => value.trim()))];
}

function parseSchemaType(data: Frontmatter, file: string): ProjectSchemaType {
  const value = stringValue(data, 'schemaType', file) || 'CreativeWork';
  const allowed: Record<ProjectSchemaType, true> = {
    CreativeWork: true, SoftwareApplication: true, MobileApplication: true,
    WebApplication: true, VideoGame: true, SoftwareSourceCode: true,
  };
  if (!Object.prototype.hasOwnProperty.call(allowed, value)) fail(file, `neznámý schemaType „${value}“.`);
  return value as ProjectSchemaType;
}

function parseCodeRepository(data: Frontmatter, file: string): string {
  const value = stringValue(data, 'codeRepository', file);
  if (value) {
    try {
      if (new URL(value).protocol === 'https:') return value;
    } catch { /* neplatná URL */ }
    fail(file, 'pole „codeRepository“ musí být platná HTTPS adresa.');
  }
  return '';
}

function parsePreviewImage(data: Frontmatter, file: string): string {
  const previewImage = stringValue(data, 'previewImage', file);
  if (previewImage && !fs.existsSync(path.join(PUBLIC_DIRECTORY, previewImage))) fail(file, `obrázek „${previewImage}“ neexistuje v public/.`);
  return previewImage;
}

function parseWebsite(data: Frontmatter, file: string): string {
  const website = stringValue(data, 'website', file);
  if (website && !/^https:\/\//.test(website)) fail(file, 'pole „website“ musí začínat https://.');
  return website;
}

function parseOrder(data: Frontmatter, file: string): number {
  const order = data.order === undefined ? 100 : Number(data.order);
  if (!Number.isFinite(order)) fail(file, 'pole „order“ musí být číslo.');
  return order;
}

function parseProject(file: string): (Project & { published: boolean }) {
  const { data, content } = matter(fs.readFileSync(path.join(PROJECTS_DIRECTORY, file), 'utf8'));

  return {
    slug: file.replace(/\.md$/, ''),
    title: stringValue(data, 'title', file, true),
    description: stringValue(data, 'description', file, true),
    category: parseCategory(data, file),
    status: stringValue(data, 'status', file),
    state: parseState(data, file),
    featured: boolValue(data, 'featured', false, file),
    index: boolValue(data, 'index', true, file),
    listed: boolValue(data, 'listed', true, file),
    published: boolValue(data, 'published', true, file),
    previewImage: parsePreviewImage(data, file),
    technologies: parseTextList(data, 'technologies', file),
    schemaType: parseSchemaType(data, file),
    codeRepository: parseCodeRepository(data, file),
    programmingLanguages: parseTextList(data, 'programmingLanguages', file),
    operatingSystems: parseTextList(data, 'operatingSystems', file),
    applicationCategory: stringValue(data, 'applicationCategory', file),
    softwareVersion: stringValue(data, 'softwareVersion', file),
    website: parseWebsite(data, file),
    created: stringValue(data, 'created', file),
    updated: stringValue(data, 'updated', file),
    licence: stringValue(data, 'licence', file),
    role: stringValue(data, 'role', file),
    authorship: parseAuthorship(data, file),
    order: parseOrder(data, file),
    content,
  };
}

let cache: Project[] | null = null;

/** Všechny publikované projekty (koncepty s published: false se nenačítají). */
export function getProjects(): Project[] {
  if (cache) return cache;

  const files = fs.readdirSync(PROJECTS_DIRECTORY).filter((file) => file.endsWith('.md') && !file.startsWith('_'));
  const projects = files
    .map(parseProject)
    .filter((project) => project.published)
    .map((project) => {
      const { published, ...rest } = project;
      void published;
      return rest;
    })
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'cs'));

  cache = projects;
  return projects;
}

export function getProject(slug: string): Project | null {
  return getProjects().find((project) => project.slug === slug) ?? null;
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((project) => project.featured && project.listed);
}

export type ProjectGroup = { id: string; title: string; label: string; projects: Project[] };

const GROUP_LABELS: Record<string, string> = {
  commercial: 'Komerční',
  own: 'Vlastní',
  school: 'Školní a týmové',
  'open-source': 'Open source',
  experimental: 'Experimentální',
  discontinued: 'Ukončené',
};

/** Projekty pro výpis: ukončené jsou ve vlastní skupině na konci, ostatní podle kategorie. */
export function getProjectGroups(): ProjectGroup[] {
  const listed = getProjects().filter((project) => project.listed);
  const active = listed.filter((project) => project.state !== 'discontinued');
  const discontinued = listed.filter((project) => project.state === 'discontinued');

  const groups: ProjectGroup[] = (Object.keys(PROJECT_CATEGORIES) as ProjectCategory[]).map((category) => ({
    id: category,
    title: PROJECT_CATEGORIES[category],
    label: GROUP_LABELS[category],
    projects: active.filter((project) => project.category === category),
  }));
  groups.push({ id: 'discontinued', title: 'Ukončené projekty', label: GROUP_LABELS.discontinued, projects: discontinued });

  return groups.filter((group) => group.projects.length > 0);
}

export function getLicenseUrl(licence: string): string | undefined {
  return /Apache License 2\.0/i.test(licence) ? 'https://www.apache.org/licenses/LICENSE-2.0' : undefined;
}
