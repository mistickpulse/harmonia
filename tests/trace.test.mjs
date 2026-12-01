// Le tracé sur la grille 3×3 (règles du déverrouillage Android) et le seuil de 5 points.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { pointsDuTrace, pointsDansGrille, suivreTraces } = require('../trace.js');

const CADRE = { left: 0, top: 0, width: 300, height: 300 };
const C = n => ({ x: 50 + ((n - 1) % 3) * 100, y: 50 + Math.floor((n - 1) / 3) * 100 });   // centre du point n
// un chemin lent : beaucoup d'échantillons le long des segments
const lent = (sommets, n) => {
  const out = [];
  for (let s = 0; s < sommets.length - 1; s++) for (let i = 0; i < n; i++) {
    const t = i / n, a = sommets[s], b = sommets[s + 1];
    out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  }
  out.push(sommets[sommets.length - 1]); return out;
};
const Z = [C(1), C(3), C(7), C(9)];

test('un Z', () => {
  assert.deepEqual(pointsDuTrace([C(1), C(2), C(3), C(5), C(7), C(8), C(9), C(9)], CADRE), [1, 2, 3, 5, 7, 8, 9]);
  assert.deepEqual(pointsDuTrace(Z, CADRE), [1, 2, 3, 5, 7, 8, 9]);
});
test('sauts directs : le point du milieu est pris', () => {
  assert.deepEqual(pointsDansGrille([C(1), C(3)], CADRE), [1, 2, 3]);
  assert.deepEqual(pointsDansGrille([C(1), C(9)], CADRE), [1, 5, 9]);
  assert.deepEqual(pointsDansGrille([C(3), C(7)], CADRE), [3, 5, 7]);
});
test('un point déjà pris ne compte qu’une fois', () => {
  assert.deepEqual(pointsDansGrille([C(1), C(2), C(1), C(4), C(5), C(2)], CADRE), [1, 2, 4, 5]);
});
test('lentement ou vite, même résultat', () => {
  const l = lent(Z, 133); assert.ok(l.length >= 400);
  assert.deepEqual(pointsDuTrace(l, CADRE), pointsDuTrace(Z, CADRE));
});
test('une ligne verticale (défilement) : rien', () => {
  assert.deepEqual(pointsDuTrace(lent([{ x: 150, y: 0 }, { x: 150, y: 300 }], 50), CADRE), []);
  assert.deepEqual(pointsDansGrille(lent([{ x: 150, y: 0 }, { x: 150, y: 300 }], 50), CADRE), [2, 5, 8]);
});
test('un Z tracé n’importe où, de n’importe quelle taille, sans viser les centres', () => {
  const zDe = (x, y, l, hh) => lent([{ x, y }, { x: x + l, y }, { x, y: y + hh }, { x: x + l, y: y + hh }], 30);
  assert.deepEqual(pointsDuTrace(zDe(5, 5, 290, 290), CADRE), [1, 2, 3, 5, 7, 8, 9]);      // bord à bord
  assert.deepEqual(pointsDuTrace(zDe(180, 200, 70, 60), CADRE), [1, 2, 3, 5, 7, 8, 9]);    // petit, dans un coin
  const large = { left: 0, top: 0, width: 700, height: 288 };
  assert.deepEqual(pointsDuTrace(zDe(10, 8, 680, 270), large), [1, 2, 3, 5, 7, 8, 9]);    // zone très large
  // tremblé : ±8 px de bruit
  const bruit = zDe(20, 20, 200, 180).map((p, i) => ({ x: p.x + ((i * 7) % 17) - 8, y: p.y + ((i * 11) % 17) - 8 }));
  assert.deepEqual(pointsDuTrace(bruit, CADRE), [1, 2, 3, 5, 7, 8, 9]);
});
test('frotter (va-et-vient sur 30 px) : rien', () => {
  const frotte = []; for (let i = 0; i < 20; i++) frotte.push({ x: 100 + (i % 2) * 30, y: 100 + (i % 3) * 4 });
  assert.deepEqual(pointsDuTrace(frotte, CADRE), []);
});
test('hors du cadre : rien', () => {
  assert.deepEqual(pointsDuTrace([{ x: 400, y: 400 }, { x: 600, y: 420 }], CADRE), []);
  assert.deepEqual(pointsDuTrace([], CADRE), []);
});
test('cadre décalé et rectangulaire', () => {
  const cadre = { left: 100, top: 20, width: 600, height: 300 };
  const P = n => ({ x: 100 + 100 + ((n - 1) % 3) * 200, y: 20 + 50 + Math.floor((n - 1) / 3) * 100 });
  assert.deepEqual(pointsDuTrace([P(1), P(3), P(7), P(9)], cadre), [1, 2, 3, 5, 7, 8, 9]);
});

// De faux événements sur un élément factice
function faux() {
  const doc = new EventTarget(); const el = new EventTarget();
  el.ownerDocument = doc; el.getBoundingClientRect = () => CADRE;
  const envoyer = (cible, type, p) => { const e = new Event(type); Object.assign(e, { clientX: p.x, clientY: p.y, pointerId: 1, isPrimary: true, button: 0 }); cible.dispatchEvent(e); };
  const tracer = (chemin, fin = 'pointerup') => {
    envoyer(el, 'pointerdown', chemin[0]);
    chemin.slice(1).forEach(p => envoyer(doc, 'pointermove', p));
    envoyer(doc, fin, chemin[chemin.length - 1]);
  };
  return { el, tracer };
}
test('suivreTraces : un Z appelle le rappel, un défilement non', () => {
  const { el, tracer } = faux(); const recus = [];
  const debrancher = suivreTraces(el, pts => recus.push(pts));
  tracer(lent([{ x: 150, y: 0 }, { x: 150, y: 300 }], 40));
  assert.equal(recus.length, 0);
  tracer(lent(Z, 20));
  assert.deepEqual(recus, [[1, 2, 3, 5, 7, 8, 9]]);
  tracer(lent(Z, 20), 'pointercancel');
  assert.equal(recus.length, 1);
  debrancher(); tracer(lent(Z, 20));
  assert.equal(recus.length, 1);
});

// Au doigt, sur une zone qui défile, le navigateur envoie pointercancel dès qu'il défile, mais les touchmove continuent :
// la figure doit quand même être lue (le défilement, lui, n'est pas empêché).
function fauxDoigt() {
  const doc = new EventTarget(); const el = new EventTarget();
  el.ownerDocument = doc; el.getBoundingClientRect = () => CADRE;
  const pointeur = (cible, type, p) => { const e = new Event(type); Object.assign(e, { clientX: p.x, clientY: p.y, pointerId: 7, pointerType: 'touch', isPrimary: true, button: 0 }); cible.dispatchEvent(e); };
  const toucher = (type, p) => { const e = new Event(type); const t = p ? [{ clientX: p.x, clientY: p.y, identifier: 0 }] : []; Object.assign(e, { touches: t, changedTouches: t.length ? t : [{ identifier: 0 }] }); doc.dispatchEvent(e); };
  const tracer = (chemin, fin = 'touchend') => {
    pointeur(el, 'pointerdown', chemin[0]); pointeur(doc, 'pointermove', chemin[1]); pointeur(doc, 'pointercancel', chemin[1]);
    chemin.slice(2).forEach(p => toucher('touchmove', p));
    toucher(fin, null);
  };
  return { el, tracer };
}
test('suivreTraces au doigt : la figure survit au défilement (pointercancel puis touchmove)', () => {
  const { el, tracer } = fauxDoigt(); const recus = [];
  suivreTraces(el, pts => recus.push(pts));
  tracer(lent(Z, 20));
  assert.deepEqual(recus, [[1, 2, 3, 5, 7, 8, 9]]);
  tracer(lent([{ x: 150, y: 0 }, { x: 150, y: 300 }], 40));
  assert.equal(recus.length, 1);                 // un défilement vertical reste sous le seuil
  tracer(lent(Z, 20), 'touchcancel');
  assert.equal(recus.length, 1);                 // touchcancel : rien
});

