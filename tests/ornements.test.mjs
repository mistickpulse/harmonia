// Les ornements : on doit pouvoir compter pétales, branches, points, et lire le morse.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const O = require('../ornements.js');
const compter = (svg, classe) => (svg.match(new RegExp(`class="${classe}"`, 'g')) || []).length;

test('fleuron : pétales et points du cœur', () => {
  const s = O.svgFleuron(5, 3);
  assert.equal(compter(s, 'petale'), 5); assert.equal(compter(s, 'point'), 3);
  assert.ok(s.startsWith('<svg'));
  for (let p = 1; p <= 9; p++) for (let c = 1; c <= 4; c++) {
    const t = O.svgFleuron(p, c); assert.equal(compter(t, 'petale'), p); assert.equal(compter(t, 'point'), c);
  }
});
test('fleuron : hors limites', () => {
  assert.throws(() => O.svgFleuron(0, 1)); assert.throws(() => O.svgFleuron(10, 1));
  assert.throws(() => O.svgFleuron(3, 0)); assert.throws(() => O.svgFleuron(3, 5)); assert.throws(() => O.svgFleuron(2.5, 1));
});
test('étoile : branches et points', () => {
  const s = O.svgEtoile(7, 2);
  assert.equal(compter(s, 'branche'), 7); assert.equal(compter(s, 'point'), 2);
  assert.equal(compter(O.svgEtoile(1, 1), 'branche'), 1); assert.equal(compter(O.svgEtoile(2, 4), 'branche'), 2);
  assert.throws(() => O.svgEtoile(0, 1)); assert.throws(() => O.svgEtoile(4, 5));
});
test('morse : points et tirets, rien d’autre', () => {
  const s = O.svgMorse('.- -...');
  assert.equal(compter(s, 'm-point'), 4); assert.equal(compter(s, 'm-tiret'), 2);
  assert.equal(compter(O.svgMorse('... --- / ...'), 'm-point'), 6);
  assert.throws(() => O.svgMorse('ABC')); assert.throws(() => O.svgMorse(''));
  assert.ok(!/[A-Z]{2}/.test(O.svgMorse('-.-. .... .. ..-. ..-. .-. . ...').replace(/<[^>]*>/g, '')));
});
test('empreinte : un SVG', () => { assert.ok(O.svgEmpreinte().startsWith('<svg')); });

test('rosace : une perle pleine, aucune ou toutes', () => {
  for (let i = 1; i <= 9; i++) { const r = O.svgRosace(i); assert.equal(compter(r, 'perle pleine'), 1); assert.equal(compter(r, 'perle'), 8); }
  assert.equal(compter(O.svgRosace(0), 'perle pleine'), 0); assert.equal(compter(O.svgRosace(0), 'perle'), 9);
  assert.equal(compter(O.svgRosace(10), 'perle pleine'), 9);
  assert.throws(() => O.svgRosace(11)); assert.throws(() => O.svgRosace(-1)); assert.throws(() => O.svgRosace(2.5));
});
