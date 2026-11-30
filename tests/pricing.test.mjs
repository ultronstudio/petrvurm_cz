import test from 'node:test';
import assert from 'node:assert/strict';
import { BASE_HOURLY_RATE, calculateLocalServicePrice, formatPriceSpec } from '../lib/pricing.ts';
import { MANUAL_CITIES_CONFIG } from '../lib/cities-config.ts';
import { GROUP_TOPICS, TEACHING_MAX_PRICE, TEACHING_MIN_PRICE, TEACHING_TOPICS } from '../lib/teaching.ts';

const plain = (value) => value.replace(/ /g, ' ');

test('formát ceny zachová „od“, jednotku i dodatek + hardware', () => {
  assert.equal(plain(formatPriceSpec({ amount: 1500, from: true, plusHardware: true })), 'od 1 500 Kč + hardware');
  assert.equal(plain(formatPriceSpec({ amount: BASE_HOURLY_RATE, unit: 'h' })), '800 Kč / h');
  assert.equal(plain(formatPriceSpec({ amount: 800 })), '800 Kč');
});

test('úprava ceny podle vzdálenosti zachovává dosavadní součty', () => {
  assert.equal(calculateLocalServicePrice(1500, 1.2), 1800);
  assert.equal(calculateLocalServicePrice(800, 1.2), 1000);
  assert.equal(calculateLocalServicePrice(1500, 1.1), 1700);
  assert.equal(calculateLocalServicePrice(1500, 1.15), 1700);
  assert.equal(calculateLocalServicePrice(800, 1), 800);
});

test('standardní hodinová sazba je 800 Kč', () => {
  assert.equal(BASE_HOURLY_RATE, 800);
});

test('lokality: jedinečné URL, Pardubice po domluvě, původní lokality zachovány', () => {
  const slugs = MANUAL_CITIES_CONFIG.map((city) => city.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of ['nechanice', 'tune', 'sobetus', 'sucha', 'mokrovousy', 'tresovice', 'strezetice', 'komarov', 'hradec-kralove', 'novy-bydzov', 'horice']) {
    assert.ok(slugs.includes(slug), `chybí lokalita ${slug}`);
  }
  const pardubice = MANUAL_CITIES_CONFIG.find((city) => city.slug === 'pardubice');
  assert.equal(pardubice?.availability, 'on-request');
});

test('výuka: Python je v nabídce, cena zatím nepotvrzena, ostatní ceny zachovány', () => {
  const python = TEACHING_TOPICS.find((topic) => topic.id === 'python');
  assert.ok(python, 'chybí Python');
  assert.equal(python.price, null);
  assert.equal(TEACHING_MIN_PRICE, 650);
  assert.equal(TEACHING_MAX_PRICE, 800);
});

test('přednášky a workshopy: povinná témata, délky a žádné vymyšlené termíny', () => {
  const names = GROUP_TOPICS.map((topic) => topic.name);
  for (const name of [
    'Co se děje na internetu, když se nedíváme',
    'Co o nás vědí internetové stránky',
    'Jak funguje internet',
    'Programování v době umělé inteligence',
    'Od localhostu k produkci',
    'Git a GitHub v praxi',
    'Základy programování',
    'Základy tvorby webových stránek',
    'Bezpečné používání internetu',
  ]) {
    assert.ok(names.includes(name), `chybí téma ${name}`);
  }
  for (const topic of GROUP_TOPICS) {
    assert.ok(topic.duration, `${topic.name}: chybí délka`);
    if (topic.format === 'prednaska') assert.match(topic.duration, /45–60/);
  }
});
