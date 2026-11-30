// Le coffre des sceaux : une bonne réponse ouvre son code, une mauvaise n'ouvre rien.
// Données factices uniquement. Lancer depuis la racine du dépôt des notes : node --test site/harmonia/tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ICI = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
// Le script de chiffrement vit dans le dépôt des notes (privé), dont le site est un sous-module
const SCRIPT = path.resolve(ICI, '../../../Harmonia/Harmonia/Outils/Scripts/chiffrer-enigmes.mjs');

test('les sceaux : bonne réponse, normalisation, mauvaise réponse, rien en clair', { skip: !existsSync(SCRIPT) && 'script des notes absent (dépôt du site seul)' }, async () => {
  const dossier = mkdtempSync(path.join(tmpdir(), 'sceaux-'));
  const manifeste = path.join(dossier, 'enigmes.json'), sortie = path.join(dossier, 'sceaux.js');
  writeFileSync(manifeste, JSON.stringify({ enigmes: [
    { id: 'essai-a', reponse: 'runes:a-b-c-d', code: 'ESSAIRUNES' },
    { id: 'essai-b', reponse: 'trace:fil:1-2-3-5-7', code: 'ESSAITRACE' }
  ] }));
  execFileSync(process.execPath, [SCRIPT, '--manifeste', manifeste, '--sortie', sortie]);
  const texte = readFileSync(sortie, 'utf8');
  const bac = { window: {} }; vm.runInNewContext(texte, bac);
  const donnees = bac.window.HARMONIA_SCEAUX;
  assert.equal(donnees.iterations, 150000);
  assert.equal(donnees.liste.length, 2);
  const { ouvrirSceau } = require('../sceaux-lecteur.js');
  assert.equal(await ouvrirSceau('runes:a-b-c-d', donnees), 'ESSAIRUNES');
  assert.equal(await ouvrirSceau('RUNES:A-B-C-D', donnees), 'ESSAIRUNES');
  assert.equal(await ouvrirSceau('trace:fil:1-2-3-5-7', donnees), 'ESSAITRACE');
  assert.equal(await ouvrirSceau('runes:a-b-c-e', donnees), null);
  assert.ok(!texte.includes('ESSAIRUNES') && !texte.includes('ESSAITRACE'));
  assert.ok(!texte.includes('a-b-c-d') && !/abcd/i.test(texte.replace(/[A-Za-z0-9+/=]{12,}/g, '')));
});

test('le script refuse un code trop court et une réponse en double', { skip: !existsSync(SCRIPT) && 'script des notes absent' }, () => {
  const dossier = mkdtempSync(path.join(tmpdir(), 'sceaux-'));
  const lancer = enigmes => {
    const m = path.join(dossier, 'm.json'); writeFileSync(m, JSON.stringify({ enigmes }));
    execFileSync(process.execPath, [SCRIPT, '--manifeste', m, '--sortie', path.join(dossier, 's.js')], { stdio: 'pipe' });
  };
  assert.throws(() => lancer([{ id: 'x', reponse: 'runes:a-b-c-d', code: 'COURT' }]));
  assert.throws(() => lancer([{ id: 'x', reponse: 'runes:a-b-c-d', code: 'ESSAIUN1' }, { id: 'y', reponse: 'RUNES:A-B-C-D', code: 'ESSAIDEUX' }]));
  lancer([]);   // une liste vide est permise (le vrai manifeste, entre deux contenus)
});

test('le script refuse une réponse impossible à donner', { skip: !existsSync(SCRIPT) && 'script des notes absent' }, () => {
  const dossier = mkdtempSync(path.join(tmpdir(), 'sceaux-'));
  const lancer = reponse => {
    const m = path.join(dossier, 'm.json'); writeFileSync(m, JSON.stringify({ enigmes: [{ id: 'x', reponse, code: 'ESSAIUN1' }] }));
    execFileSync(process.execPath, [SCRIPT, '--manifeste', m, '--sortie', path.join(dossier, 's.js')], { stdio: 'pipe' });
  };
  assert.throws(() => lancer('runes:a-b-c'));                       // moins de 4 touches
  assert.throws(() => lancer('runes:a-b-c-d-e-f-g-h-i'));           // plus de 8 : le site n'en garde que 8
  assert.throws(() => lancer('trace:fil:1-2-3-5'));                 // moins de 5 points
  assert.throws(() => lancer('trace:fil:1-3-5-7-9'));               // 1 → 3 prend 2 : impossible à tracer
  assert.throws(() => lancer('trace:fil:1-2-3-2-5'));               // un point deux fois
  assert.throws(() => lancer('enigme:fil'));                        // ni runes ni trace
  lancer('trace:fil:1-2-3-5-7-8-9'); lancer('runes:a-b-c-d');
});
