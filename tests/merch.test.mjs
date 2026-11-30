import test from 'node:test';
import assert from 'node:assert/strict';
import { MERCH_LINKS, MERCH_PRODUCTS, MERCH_PRODUCTS_BASE } from '../lib/merch.ts';

test('aliasy merche jsou jedinečné a cíle míří na cestu produktů', () => {
  const aliases = MERCH_PRODUCTS.flatMap((product) => product.aliases.map((alias) => alias.toLowerCase()));
  assert.equal(new Set(aliases).size, aliases.length, 'duplicitní alias');
  assert.equal(MERCH_LINKS.size, aliases.length);
  for (const url of MERCH_LINKS.values()) {
    assert.ok(url.startsWith(MERCH_PRODUCTS_BASE), `${url} nezačíná ${MERCH_PRODUCTS_BASE}`);
    assert.ok(!url.includes('//', 'https://'.length), `${url} obsahuje zdvojené lomítko`);
  }
});

// Živá kontrola obchodu: MERCH_LIVE=1 npm test
test('všechny produkty merche existují v obchodě', { skip: !process.env.MERCH_LIVE }, async () => {
  for (const url of new Set(MERCH_LINKS.values())) {
    const response = await fetch(url, { method: 'HEAD', redirect: 'follow' });
    assert.equal(response.status, 200, `${url} vrací ${response.status}`);
  }
});
