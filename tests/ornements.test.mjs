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
  assert.throws(() => O.svgFleuron(3, 5)); assert.throws(() => O.svgFleuron(2.5, 1));
});
test('étoile : branches et points', () => {
  const s = O.svgEtoile(7, 2);
  assert.equal(compter(s, 'branche'), 7); assert.equal(compter(s, 'point'), 2);
  assert.equal(compter(O.svgEtoile(1, 1), 'branche'), 1); assert.equal(compter(O.svgEtoile(2, 4), 'branche'), 2);
  assert.throws(() => O.svgEtoile(0, 1)); assert.equal(compter(O.svgEtoile(5, 0), 'point'), 0); assert.throws(() => O.svgEtoile(4, 5));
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

test('fleur de décor : un cœur vide', () => {
  const s = O.svgFleuron(6, 0); assert.equal(compter(s, 'petale'), 6); assert.equal(compter(s, 'point'), 0);
});
test('encadré : les fleurs-clés se noient parmi des fleurs au cœur vide', () => {
  const cles = [[7, 1], [6, 2], [5, 3], [4, 4]];
  const s = O.svgEncadre(320, 120, { cles, graine: 12 });
  assert.equal(compter(s, 'fleur fleur-cle'), 4);
  assert.ok(compter(s, 'fleur') >= 10, 'assez de fleurs de décor');
  assert.equal(compter(s, 'point'), 1 + 2 + 3 + 4);          // seuls les cœurs des fleurs-clés ont des points
  assert.equal(O.svgEncadre(320, 120, { cles, graine: 12 }), s);   // même graine, même dessin
  assert.notEqual(O.svgEncadre(320, 120, { cles, graine: 13 }), s);
  assert.throws(() => O.svgEncadre(60, 40, { cles }));        // trop petit pour 4 fleurs-clés
});

test('frise de rosaces : le symbole se lit en ignorant les rosaces pleines', () => {
  const Z = [1, 2, 3, 5, 7, 8, 9];
  const s = O.svgFriseRosaces(Z, { graine: 4 });
  const rosaces = s.split('class="rosace-place"').slice(1);
  assert.equal(rosaces.length, 14);                              // autant de rosaces décoratives que de points
  const lu = [];
  for (const r of rosaces) {
    const perles = [...r.matchAll(/class="(perle(?: pleine)?)"/g)].map(m => m[1]).slice(0, 9);
    const pleines = perles.map((c, i) => c === 'perle pleine' ? i + 1 : 0).filter(Boolean);
    if (pleines.length === 9) continue;                          // décorative : à ignorer
    assert.equal(pleines.length, 1); lu.push(pleines[0]);
  }
  assert.deepEqual(lu, Z);
  assert.equal(O.svgFriseRosaces(Z, { graine: 4 }), s);
  assert.throws(() => O.svgFriseRosaces([]));
  assert.equal(O.svgFriseRosaces([], { leurres: 6 }).split('class="rosace-place"').length - 1, 6);   // frise de décor
});

test('frontispice : les étoiles-clés sont les seules avec des points', () => {
  const cles = [[3, 1], [1, 2], [4, 3], [2, 4]];
  const s = O.svgFrontispice(620, 150, { cles, graine: 7 });
  assert.equal(compter(s, 'etoile etoile-cle'), 4);
  assert.ok(compter(s, 'etoile') >= 8, 'des étoiles de décor');
  assert.equal(compter(s, 'point'), 1 + 2 + 3 + 4);
  assert.equal(O.svgFrontispice(620, 150, { cles, graine: 7 }), s);
  assert.throws(() => O.svgFrontispice(80, 40, { cles }));
});

const lirePerles = morceau => [...morceau.matchAll(/class="(perle(?: pleine)?)"/g)].slice(0, 9).map((m, i) => m[1] === 'perle pleine' ? i + 1 : 0).filter(Boolean);
test('frise de rosaces variée : seules les rosaces à une perle comptent', () => {
  const Z = [1, 2, 3, 5, 7, 8, 9];
  const s = O.svgFriseRosaces(Z, { graine: 4, decor: 'variee' });
  const lu = [], decor = [];
  for (const r of s.split('class="rosace-place"').slice(1)) { const p = lirePerles(r); if (p.length === 1) lu.push(p[0]); else decor.push(p.length); }
  assert.deepEqual(lu, Z);
  assert.equal(decor.length, 7); assert.ok(decor.every(n => n >= 2 && n <= 7));
});
test('encadré à rosaces : le symbole se lit dans le sens des aiguilles d’une montre', () => {
  const Z = [1, 2, 3, 5, 7, 8, 9];
  const s = O.svgEncadre(420, 160, { graine: 3, rosaces: Z });
  const lu = [];
  for (const r of s.split('class="rosace-tour').slice(1)) { const p = lirePerles(r); if (p.length === 1) lu.push(p[0]); }
  assert.deepEqual(lu, Z);
  assert.equal(s.split('rosace-decor').length - 1, 4);
});

test('frise en pixels : même lecture, des blocs 3×3', () => {
  const Z = [1, 2, 3, 5, 7, 8, 9];
  const s = O.svgFriseRosaces(Z, { graine: 4, decor: 'variee', style: 'pixel' });
  const lu = [];
  for (const r of s.split('class="rosace-place"').slice(1)) { const p = lirePerles(r); if (p.length === 1) lu.push(p[0]); }
  assert.deepEqual(lu, Z);
  assert.ok(s.includes('<rect'));
});

const lireEncre = s => s.split('class="rosace-tour').slice(1).map(r => { const m = [...r.matchAll(/class="(perle(?: pleine)?(?: pixel-encre)?)"/g)].slice(0, 9); const i = m.findIndex(x => x[1].includes('pixel-encre')); return i + 1; }).filter(Boolean);
test('tour de bloc en pixels : le Z se lit dans les pixels d’encre, sens des aiguilles d’une montre', () => {
  const Z = [1, 2, 3, 5, 7, 8, 9];
  const s = O.svgEncadre(420, 160, { graine: 6, rosaces: Z, style: 'pixel', motif: 'varie' });
  assert.deepEqual(lireEncre(s), Z);
  assert.ok(s.split('rosace-decor').length - 1 > 30, 'une bande continue de décor');
});
test('tour de bloc à motif : le motif n’est jamais interrompu, le Z se lit dans l’encre', () => {
  const Z = [1, 2, 3, 5, 7, 8, 9];
  for (const motif of ['vague', 'creneau', 'varie']) {
    const s = O.svgEncadre(420, 160, { graine: 6, rosaces: Z, style: 'pixel', motif });
    assert.deepEqual(lireEncre(s), Z, motif);
    for (const r of s.split('class="rosace-tour').slice(1)) assert.ok(lirePerles(r).length >= 2, 'aucun bloc à un seul pixel');
  }
});
