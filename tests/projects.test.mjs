import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { getFeaturedProjects, getProject, getProjectGroups, getProjects } from '../lib/projects.ts';

const EXISTING_PROJECT_SLUGS = ['bresskamp', 'faketube', 'hophub', 'megen', 'petrvurm', 'raj-vlny', 'sspt-ivan', 'twitch-chatbot-red-light-green-light'];
const NEW_PROJECT_SLUGS = ['bacha', 'sova', 'noq', 'shadowless'];

test('všechny dosavadní stránky projektů zůstaly zachovány', () => {
  for (const slug of EXISTING_PROJECT_SLUGS) assert.ok(getProject(slug), `chybí projekt ${slug}`);
});

test('nové projekty jsou publikované, koncepty SportsPhoto a ArgotHost nikoli', () => {
  for (const slug of NEW_PROJECT_SLUGS) assert.ok(getProject(slug), `chybí projekt ${slug}`);
  assert.equal(getProject('sportsphoto'), null);
  assert.equal(getProject('argothost'), null);
});

test('každý projekt má platná metadata a existující obrázek', () => {
  for (const project of getProjects()) {
    assert.ok(project.title && project.description, project.slug);
    if (project.previewImage) assert.ok(existsSync(new URL(`../public${project.previewImage}`, import.meta.url)), `${project.slug}: obrázek`);
    assert.ok(project.content.trim().length > 0, `${project.slug}: prázdný obsah`);
  }
});

test('stránky bez dostatečného obsahu nejsou indexované', () => {
  for (const project of getProjects()) {
    if (project.index) assert.ok(project.content.trim().length >= 150, `${project.slug}: příliš krátká stránka s index: true`);
  }
});

test('stav „ukončeno“ je ve výpisu ve vlastní skupině, rozlišení kategorií', () => {
  const groups = getProjectGroups();
  const discontinued = groups.find((group) => group.id === 'discontinued');
  assert.ok(discontinued?.projects.some((project) => project.slug === 'faketube'));
  assert.ok(groups.some((group) => group.id === 'commercial'));
  assert.ok(groups.some((group) => group.id === 'school'));
  assert.ok(groups.some((group) => group.id === 'open-source'));
  assert.ok(groups.some((group) => group.id === 'experimental'));
});

test('na homepage je vybrán alespoň jeden projekt', () => {
  assert.ok(getFeaturedProjects().length > 0);
});
