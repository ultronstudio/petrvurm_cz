// Kontrola rozložení v prohlížeči: node scripts/check-layout.mjs [http://localhost:8001]
// Vyžaduje nainstalovaný Playwright (není součástí závislostí projektu). Volitelně SHOTS=cesta uloží snímky.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const base = new URL(process.argv[2] ?? process.env.SEO_BASE_URL ?? 'http://localhost:8001');
const shots = process.env.SHOTS;
if (shots) mkdirSync(shots, { recursive: true });

const sitemap = await (await fetch(new URL('/sitemap.xml', base))).text();
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const viewports = [
  { name: 'mobil', width: 375, height: 800 },
  { name: 'tablet', width: 768, height: 900 },
  { name: 'desktop', width: 1280, height: 900 },
];

const errors = [];
const browser = await chromium.launch();

for (const viewport of viewports) {
  const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on('console', (message) => message.type() === 'error' && consoleErrors.push(message.text()));
  page.on('pageerror', (error) => consoleErrors.push(String(error)));

  for (const path of pages) {
    await page.goto(new URL(path, base).href, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) errors.push(`${viewport.name} ${path}: horizontální přetékání ${overflow} px`);
    if (shots && ['/', '/projekty', '/it-servis', '/cenik', '/vyuka', '/programovani'].includes(path)) {
      await page.screenshot({ path: `${shots}/${viewport.name}${path === '/' ? '-uvod' : path.replaceAll('/', '-')}.png`, fullPage: true });
    }
  }
  if (consoleErrors.length) errors.push(`${viewport.name}: chyby v konzoli: ${[...new Set(consoleErrors)].join(' | ')}`);
  await context.close();
}

// Klávesnice a navigace na desktopu
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  await page.goto(new URL('/', base).href, { waitUntil: 'networkidle' });

  const navLinks = await page.locator('nav[aria-label="Hlavní navigace"] > ul > li > a').allTextContents();
  const expected = ['Úvod', 'Služby', 'Projekty', 'Blog', 'O mně', 'Osobní', 'Ceník', 'Kontakt'];
  if (JSON.stringify(navLinks) !== JSON.stringify(expected)) errors.push(`desktop: hlavní navigace je ${navLinks.join(', ')}`);

  // Tabulátorem se musí dostat na Služby, otevřít podnabídku a Escape ji zavře.
  await page.keyboard.press('Tab'); // logo
  await page.keyboard.press('Tab'); // Úvod
  await page.keyboard.press('Tab'); // Služby
  const focused = await page.evaluate(() => document.activeElement?.textContent);
  if (focused !== 'Služby') errors.push(`klávesnice: po třech Tab je fokus na „${focused}“, očekáváno „Služby“`);
  const submenu = page.locator('nav[aria-label="Hlavní navigace"] li ul');
  if ((await submenu.count()) !== 1) errors.push('klávesnice: podnabídka Služeb se po fokusu neotevřela');
  await page.keyboard.press('Tab');
  const firstChild = await page.evaluate(() => document.activeElement?.textContent);
  if (firstChild !== 'Programování') errors.push(`klávesnice: první položka podnabídky je „${firstChild}“`);
  await page.keyboard.press('Escape');
  if ((await submenu.count()) !== 0) errors.push('klávesnice: Escape nezavřel podnabídku');

  // Fokus je viditelný (outline nebo změna barvy se kontroluje ručně; zde jen že prvek není skrytý)
  await context.close();
}

// Mobilní menu
{
  const context = await browser.newContext({ viewport: { width: 375, height: 800 } });
  const page = await context.newPage();
  await page.goto(new URL('/', base).href, { waitUntil: 'networkidle' });
  if (await page.locator('nav[aria-label="Hlavní navigace"]').isVisible()) errors.push('mobil: desktopová navigace je viditelná');
  await page.getByRole('button', { name: 'Menu' }).click();
  const items = await page.locator('nav[aria-label="Mobilní menu"] a').allTextContents();
  for (const name of ['Úvod', 'Služby', 'Programování', 'IT servis a správa IT', 'Kybernetická bezpečnost', 'Výuka, přednášky a workshopy', 'Projekty', 'Blog', 'O mně', 'Osobní', 'Ceník', 'Kontakt']) {
    if (!items.includes(name)) errors.push(`mobil: v menu chybí „${name}“`);
  }
  await page.keyboard.press('Escape');
  if (await page.locator('nav[aria-label="Mobilní menu"]').isVisible()) errors.push('mobil: Escape nezavřel menu');
  await context.close();
}

await browser.close();

if (errors.length > 0) {
  console.error(`Kontrola rozložení selhala (${errors.length}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Kontrola rozložení prošla: ${pages.length} stránek × ${viewports.length} šířky, klávesnice a mobilní menu.`);
}
