// Les runes des marque-pages et la suite de touches.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { RUNES, suite } = require('../reliure.js');
const touches = (ids, t0 = 0, pas = 300) => ids.map((rubrique, i) => ({ rubrique, t: t0 + i * pas }));

test('3 touches : rien', () => { assert.equal(suite(touches(['a', 'b', 'c']), 5000), null); });
test('4 touches puis une pause de 1 600 ms', () => {
  const h = touches(['a', 'b', 'c', 'd']); assert.equal(suite(h, h[3].t + 1600), 'runes:a-b-c-d');
});
test('4 touches, la dernière il y a 800 ms : rien', () => {
  const h = touches(['a', 'b', 'c', 'd']); assert.equal(suite(h, h[3].t + 800), null);
});
test('10 touches : les 8 dernières', () => {
  const h = touches('abcdefghij'.split('')); assert.equal(suite(h, h[9].t + 1600), 'runes:c-d-e-f-g-h-i-j');
});
test('une pause coupe la série', () => {
  const h = [...touches(['x', 'y']), ...touches(['a', 'b', 'c', 'd'], 5000)];
  assert.equal(suite(h, 5000 + 900 + 1600), 'runes:a-b-c-d');
});
test('une rune par onglet de rubrique, toutes différentes', () => {
  const bac = { window: {} }; vm.runInNewContext(readFileSync(new URL('../donnees.js', import.meta.url), 'utf8'), bac);
  const ids = Array.from(bac.window.HARMONIA.departs).filter(d => d.pret).map(d => d.page.replace(/\.html$/, ''));
  assert.deepEqual(Object.keys(RUNES).sort(), ids.sort());
  const dessins = Object.values(RUNES);
  assert.equal(new Set(dessins).size, dessins.length);
  dessins.forEach(s => assert.ok(s.startsWith('<svg') && !/<text/.test(s)));
});
