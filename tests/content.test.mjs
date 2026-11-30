import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;

function walk(dir, extensions, skip = []) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const rel = relative(root, full);
    if (skip.some((s) => rel === s || rel.startsWith(`${s}/`))) continue;
    if (statSync(full).isDirectory()) out.push(...walk(full, extensions, skip));
    else if (extensions.some((ext) => full.endsWith(ext))) out.push(full);
  }
  return out;
}

// Texty pro návštěvníky. Blog je záměrně vyňat (články o AI a vibe codingu).
const contentFiles = [
  ...walk(join(root, 'app'), ['.ts', '.tsx']),
  ...walk(join(root, 'components'), ['.tsx'], ['components/Blog']),
  ...walk(join(root, 'lib'), ['.ts']),
  ...walk(join(root, 'projekty'), ['.md']),
];

const BANNED_PHRASES = [
  'software na míru',
  'moderní digitální řešení',
  'komplexní řešení',
  'komplexní it služby',
  'spolehlivý it partner',
  'technologie, které dávají smysl',
  'od nápadu k realizaci',
  'bez kompromisů',
  'posuňte své podnikání',
  'weby, které prodávají',
  'férové ceny',
  'proč právě já',
  'pojďme tvořit společně',
  'více než jen',
  'důkazy místo slibů',
  'ai slop',
  'vibe coder',
];

test('texty webu neobsahují zakázané marketingové fráze', () => {
  const hits = [];
  for (const file of contentFiles) {
    const text = readFileSync(file, 'utf8').toLowerCase();
    for (const phrase of BANNED_PHRASES) {
      if (text.includes(phrase)) hits.push(`${relative(root, file)}: „${phrase}“`);
    }
  }
  assert.deepEqual(hits, []);
});

test('kód nepoužívá zakázané designové vzory', () => {
  const patterns = [
    [/\buppercase\b/, 'eyebrow (uppercase)'],
    [/\btracking-(wide|wider|widest)\b/, 'eyebrow (tracking)'],
    [/\bbackdrop-blur/, 'glassmorphism'],
    [/\bbg-gradient-/, 'gradient'],
    [/\bfrom-\[?[a-z0-9#]+\]?\s+(via-|to-)/, 'gradient'],
    [/\banimate-/, 'animace'],
    [/\bshadow-(lg|xl|2xl)\b/, 'dekorativní stín'],
    [/\brounded-(2xl|3xl)\b/, 'nadměrně zaoblené rohy'],
    [/framer-motion/, 'scrollovací animace'],
    [/\bcursor-(none|\[url)/, 'vlastní kurzor'],
  ];
  const hits = [];
  for (const file of walk(join(root, 'app'), ['.tsx']).concat(walk(join(root, 'components'), ['.tsx']))) {
    const text = readFileSync(file, 'utf8');
    for (const [pattern, label] of patterns) {
      if (pattern.test(text)) hits.push(`${relative(root, file)}: ${label}`);
    }
  }
  assert.deepEqual(hits, []);
});

test('texty se neoddělují tečkami (·), odkazy a údaje jsou samostatné řádky nebo věty', () => {
  const hits = [];
  for (const file of walk(join(root, 'app'), ['.tsx']).concat(walk(join(root, 'components'), ['.tsx']))) {
    if (readFileSync(file, 'utf8').includes('·')) hits.push(relative(root, file));
  }
  assert.deepEqual(hits, []);
});

test('odkazy na profily (GitHub, LinkedIn, Facebook, Instagram) jsou jen v patičce', () => {
  const hits = [];
  for (const file of walk(join(root, 'app'), ['.tsx'])) {
    if (/IDENTITY\.profiles|github\.com\/ultronstudio|linkedin\.com|facebook\.com|instagram\.com/.test(readFileSync(file, 'utf8'))) hits.push(relative(root, file));
  }
  assert.deepEqual(hits, []);
});

test('robots.ts neblokuje /_next/', () => {
  const robots = readFileSync(join(root, 'app/robots.ts'), 'utf8');
  assert.ok(!/disallow/i.test(robots) || !robots.includes('_next'), 'robots.ts nesmí blokovat /_next/');
});
