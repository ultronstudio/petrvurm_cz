// Kontrola běžícího webu: node scripts/check-site.mjs [http://localhost:8001]
// Ověřuje sitemap, canonical, strukturovaná data, interní odkazy, obrázky, přesměrování a základní přístupnost.
import { getProjects } from '../lib/projects.ts';
import { getPublishedBlogPosts } from '../lib/blog.ts';
import { STATIC_ROUTES } from '../lib/navigation.ts';
import { MANUAL_CITIES_CONFIG } from '../lib/cities-config.ts';

const ALLOWED_HOSTS = [/^localhost$/, /^127\.0\.0\.1$/, /^petrvurm\.cz$/, /^www\.petrvurm\.cz$/, /\.vercel\.app$/];

/** Kontrola se spouští jen proti místnímu serveru, produkci nebo preview na Vercelu. */
function parseBase(value) {
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol) || !ALLOWED_HOSTS.some((pattern) => pattern.test(url.hostname))) {
    throw new Error(`Nepovolená adresa ${url.origin}. Povoleno: localhost, petrvurm.cz a *.vercel.app.`);
  }
  return url;
}

const base = parseBase(process.argv[2] ?? process.env.SEO_BASE_URL ?? 'http://localhost:8001');
const errors = [];
const fail = (message) => errors.push(message);

async function get(path, init) {
  return fetch(new URL(path, base), { redirect: 'manual', headers: { 'user-agent': 'petrvurm.cz site check' }, ...init });
}

const decode = (value) => value.replaceAll('&amp;', '&');

function attr(tag, name) {
  return decode(tag.match(new RegExp(`\\b${name}=["']([^"']*)["']`, 'i'))?.[1] ?? '');
}

const sitemap = await (await get('/sitemap.xml')).text();
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
if (pages.length === 0) fail('sitemap neobsahuje žádné URL');
if (new Set(pages).size !== pages.length) fail('sitemap obsahuje duplicitní URL');

const projects = getProjects();
const posts = getPublishedBlogPosts();
const expectedPages = new Set([
  ...STATIC_ROUTES,
  ...projects.filter((project) => project.index).map((project) => '/projekty/' + project.slug),
  ...posts.filter((post) => post.index).map((post) => '/blog/' + post.slug),
  ...MANUAL_CITIES_CONFIG.map((city) => '/it-servis/' + city.slug),
]);
const actualPages = new Set(pages);
for (const path of expectedPages) if (!actualPages.has(path)) fail(`v sitemap chybí ${path}`);
for (const path of actualPages) if (!expectedPages.has(path)) fail(`v sitemap je neočekávaná URL ${path}`);

const linkTargets = new Map(); // cílová cesta -> odkud
const imageTargets = new Map();

for (const path of pages) {
  const response = await get(path);
  if (response.status !== 200) {
    fail(`${path}: HTTP ${response.status}`);
    continue;
  }
  const html = await response.text();
  const where = path;

  const canonicals = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]).filter((tag) => /rel=["']canonical["']/i.test(tag));
  if (canonicals.length !== 1) fail(`${where}: očekáván jeden canonical, nalezeno ${canonicals.length}`);
  else {
    const canonical = new URL(attr(canonicals[0], 'href'), 'https://petrvurm.cz');
    const expectedPath = path === '/' ? '/' : path.replace(/\/$/, '');
    if (canonical.pathname.replace(/\/$/, '') !== expectedPath.replace(/\/$/, '') && !(path === '/' && canonical.pathname === '/')) {
      fail(`${where}: canonical ${canonical.pathname} neodpovídá`);
    }
  }

  if (!/<html[^>]*\blang="cs"/i.test(html)) fail(`${where}: chybí lang="cs"`);
  if (!/<title>[^<]+<\/title>/i.test(html)) fail(`${where}: chybí title`);
  if (!/<meta name="description" content="[^"]+"/i.test(html)) fail(`${where}: chybí meta description`);
  if (!/<meta property="og:image" content="[^"]+"/i.test(html)) fail(`${where}: chybí og:image`);
  if (/<meta name="robots" content="[^"]*noindex/i.test(html)) fail(`${where}: stránka v sitemap má noindex`);

  const h1 = (html.match(/<h1\b/g) ?? []).length;
  if (h1 !== 1) fail(`${where}: očekáván jeden h1, nalezeno ${h1}`);

  // pořadí nadpisů bez přeskočení úrovně
  const levels = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  for (let i = 1; i < levels.length; i += 1) if (levels[i] > levels[i - 1] + 1) fail(`${where}: přeskočená úroveň nadpisu h${levels[i - 1]} → h${levels[i]}`);

  const schemaNodes = [];
  for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(match[1]);
      schemaNodes.push(...(data['@graph'] ?? [data]));
    } catch {
      fail(`${where}: neplatný JSON-LD`);
    }
  }

  const types = new Set(schemaNodes.flatMap((node) => [node['@type']].flat()));
  const requireType = (type) => { if (!types.has(type)) fail(`${where}: chybí JSON-LD ${type}`); };
  requireType('Person');
  requireType('Organization');
  requireType('WebSite');
  if (where !== '/') requireType('BreadcrumbList');
  if (where === '/o-mne') requireType('ProfilePage');
  else if (where === '/kontakt') requireType('ContactPage');
  else if (['/cenik', '/projekty', '/osobni', '/blog'].includes(where)) requireType('CollectionPage');
  else requireType('WebPage');
  if (where === '/' || where === '/cenik' || where === '/vyuka') requireType('OfferCatalog');
  if (where === '/projekty') requireType('ItemList');
  if (where === '/blog') requireType('Blog');
  if (where.startsWith('/blog/')) {
    requireType('BlogPosting');
    const post = posts.find((item) => where === '/blog/' + item.slug);
    if (post?.newsArticle) requireType('NewsArticle');
    else if (types.has('NewsArticle')) fail(`${where}: NewsArticle bez příznaku newsArticle`);
  }
  if (where.startsWith('/projekty/')) {
    const project = projects.find((item) => where === '/projekty/' + item.slug);
    if (project) requireType(project.schemaType);
  }
  if (['/programovani', '/it-servis', '/kyberbezpecnost', '/vyuka'].includes(where) || where.startsWith('/it-servis/')) requireType('Service');

  for (const tag of html.match(/<img\b[^>]*>/gi) ?? []) {
    if (!/\balt=/.test(tag)) fail(`${where}: <img> bez atributu alt`);
    const src = attr(tag, 'src');
    if (src) imageTargets.set(src, where);
  }

  const main = html.match(/<main[\s\S]*<\/footer>/i)?.[0] ?? html;
  for (const match of main.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const href = attr(match[1], 'href');
    const text = match[2].replace(/<[^>]+>/g, '').trim();
    const imageAlt = attr(match[2].match(/<img\b[^>]*>/i)?.[0] ?? '', 'alt');
    const hidden = attr(match[1], 'aria-hidden') === 'true';
    if (!hidden && !text && !imageAlt && !attr(match[1], 'aria-label')) fail(`${where}: odkaz ${href} bez textu`);
    if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) continue;
    const url = new URL(href, new URL(path, base));
    // Odkazy mimo web (včetně /m, které přesměrovává na obchod) se otevírají v nové záložce.
    const leavesSite = (url.origin !== base.origin && url.origin !== 'https://petrvurm.cz') || url.pathname === '/m' || url.pathname.startsWith('/m/');
    if (leavesSite && (attr(match[1], 'target') !== '_blank' || !/noopener/.test(attr(match[1], 'rel')))) {
      fail(`${where}: odkaz mimo web ${href} nemá target="_blank" a rel="noopener"`);
    }
    if (url.origin === base.origin || url.origin === 'https://petrvurm.cz') linkTargets.set(url.pathname, where);
  }
}

for (const path of [
  ...projects.filter((project) => !project.index).map((project) => '/projekty/' + project.slug),
  ...posts.filter((post) => !post.index).map((post) => '/blog/' + post.slug),
]) {
  const response = await get(path);
  if (response.status !== 200 || !/<meta name="robots" content="[^"]*noindex/i.test(await response.text())) {
    fail(`${path}: publikovaná stránka mimo index musí vracet 200 a noindex`);
  }
}

const skipPrefixes = ['/m/', '/m'];
for (const [target, from] of linkTargets) {
  if (skipPrefixes.some((prefix) => target === prefix || target.startsWith(prefix + '/'))) continue;
  const response = await get(target);
  if (response.status >= 400) fail(`${from}: interní odkaz ${target} vrací ${response.status}`);
}

for (const [src, from] of imageTargets) {
  const url = new URL(src, base);
  if (url.origin !== base.origin) continue; // externí obrázky se nestahují
  const response = await fetch(url, { headers: { 'user-agent': 'petrvurm.cz site check' } });
  if (!response.ok) fail(`${from}: obrázek ${src} vrací ${response.status}`);
}

// robots.txt, llms.txt, přesměrování
const robots = await (await get('/robots.txt')).text();
if (/Disallow:\s*\/_next/i.test(robots)) fail('robots.txt blokuje /_next/');
if (!/Sitemap:/i.test(robots)) fail('robots.txt neobsahuje sitemap');
if ((await get('/llms.txt')).status !== 200) fail('/llms.txt nevrací 200');

const redirects = [
  ['/kalkulacka/uceni', '/vyuka#kalkulacka'],
  ['/jak-pracuji', '/kontakt'],
  ['/kalkulacka/web', '/kontakt'],
  ['/it-servis/rozhovice', '/it-servis'],
];
for (const [from, to] of redirects) {
  const response = await get(from);
  const location = response.headers.get('location') ?? '';
  if (![301, 302, 307, 308].includes(response.status) || !location.endsWith(to)) fail(`${from}: očekáváno přesměrování na ${to}, vráceno ${response.status} ${location}`);
}
if ((await get('/cenik')).status !== 200) fail('/cenik musí vracet 200, ne přesměrování');
for (const path of ['/projekty/sportsphoto', '/projekty/argothost', '/blog/testovaci-clanek']) {
  if ((await get(path)).status !== 404) fail(`${path} nesmí být veřejné`);
}

if (errors.length > 0) {
  console.error(`Kontrola webu selhala (${errors.length} problémů):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Kontrola webu prošla: ${pages.length} stránek, ${linkTargets.size} interních odkazů, ${imageTargets.size} obrázků.`);
}
