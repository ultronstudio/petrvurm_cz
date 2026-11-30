import test from 'node:test';
import assert from 'node:assert/strict';
import { priceSpecification, projectEntity, schemaDate, sitemapEntries } from '../lib/structured-data.ts';
import { getProjects, getProject } from '../lib/projects.ts';
import { getPublishedBlogPosts } from '../lib/blog.ts';
import { STATIC_ROUTES } from '../lib/navigation.ts';
import { MANUAL_CITIES_CONFIG } from '../lib/cities-config.ts';

test('cena od není pevná cena a hodinová sazba má jednotku', () => {
  assert.deepEqual(priceSpecification({ amount: 800, unit: 'h' }), {
    '@type': 'UnitPriceSpecification', price: 800, priceCurrency: 'CZK', unitCode: 'HUR', unitText: 'hodina',
  });
  const minimum = priceSpecification({ amount: 1500, from: true, plusHardware: true });
  assert.equal(minimum.minPrice, 1500);
  assert.equal(minimum.price, undefined);
  assert.match(minimum.description, /hardware/i);
  assert.equal(priceSpecification({ amount: 650, unit: '60 min' }).unitText, '60 minut');
});

test('přesné datum se převádí bez doplňování vymyšlených dnů', () => {
  assert.equal(schemaDate('20. prosince 2020'), '2020-12-20');
  assert.equal(schemaDate('1. září 2023'), '2023-09-01');
  assert.equal(schemaDate('2024-02-29'), '2024-02-29');
  assert.equal(schemaDate('2025-02-29'), undefined);
  assert.equal(schemaDate('31. dubna 2026'), undefined);
  assert.equal(schemaDate('2026'), undefined);
  assert.equal(schemaDate(''), undefined);
});

test('typ a identita projektu jsou stejné ve výpisu i na detailu, autorství odpovídá datům', () => {
  const origin = 'https://petrvurm.cz';
  const person = origin + '/#person';
  for (const project of getProjects()) {
    const summary = projectEntity(project, origin, person);
    const detail = projectEntity(project, origin, person, true);
    assert.equal(summary['@type'], detail['@type']);
    assert.equal(summary['@id'], detail['@id']);
    assert.equal(detail.mainEntityOfPage['@id'], detail.url + '#page');
    assert.equal(Boolean(detail.creator), project.authorship === 'author');
    assert.equal(Boolean(detail.contributor), project.authorship === 'contributor');
  }
  assert.equal(getProject('bacha').schemaType, 'MobileApplication');
  const bacha = projectEntity(getProject('bacha'), origin, person, true);
  assert.equal(bacha.applicationCategory, 'Bezpečnostní aplikace');
  assert.equal(bacha.operatingSystem, undefined);
  assert.equal(bacha.softwareVersion, undefined);
  assert.equal(getProject('shadowless').schemaType, 'VideoGame');
  assert.equal(getProject('faketube').schemaType, 'WebApplication');
  const twitch = projectEntity(getProject('twitch-chatbot-red-light-green-light'), origin, person, true);
  assert.equal(twitch['@type'], 'SoftwareSourceCode');
  assert.equal(twitch.codeRepository, getProject('twitch-chatbot-red-light-green-light').codeRepository);
  assert.deepEqual(twitch.programmingLanguage, ['JavaScript']);
  assert.equal(twitch.dateCreated, '2025-02-10');
});

test('sitemap odpovídá publikovaným a indexovatelným zdrojům, bez duplicit', () => {
  const projects = getProjects();
  const posts = getPublishedBlogPosts();
  const entries = sitemapEntries(STATIC_ROUTES, projects, MANUAL_CITIES_CONFIG, posts);
  const paths = new Set(entries.map((entry) => entry.path));
  assert.equal(paths.size, entries.length);
  for (const path of STATIC_ROUTES) assert.ok(paths.has(path), path);
  for (const project of projects) assert.equal(paths.has('/projekty/' + project.slug), project.index, project.slug);
  for (const post of posts) assert.equal(paths.has('/blog/' + post.slug), post.index, post.slug);
  for (const city of MANUAL_CITIES_CONFIG) assert.ok(paths.has('/it-servis/' + city.slug), city.slug);
  assert.ok(!paths.has('/projekty/sportsphoto'));
  assert.ok(!paths.has('/projekty/argothost'));
});

test('sitemap zahrne nový indexovatelný obsah automaticky a použije skutečné datum změny', () => {
  const entries = sitemapEntries(['/'], [
    { slug: 'novy', index: true, updated: '5. května 2026' },
    { slug: 'skryty', index: false, updated: '' },
  ], [{ slug: 'nova-lokalita' }], [
    { slug: 'clanek', index: true, publishedAt: '2026-04-01', updatedAt: '2026-04-02' },
    { slug: 'skryty-clanek', index: false, publishedAt: '2026-04-01', updatedAt: null },
  ]);
  assert.deepEqual(entries, [
    { path: '/' },
    { path: '/projekty/novy', lastModified: '2026-05-05' },
    { path: '/it-servis/nova-lokalita' },
    { path: '/blog/clanek', lastModified: '2026-04-02' },
  ]);
});
