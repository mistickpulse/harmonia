/* Le coffre des handouts : ouvre les handouts chiffrés de handouts.js avec un code, et se souvient des codes déjà trouvés
   (dans ce navigateur). Utilisé par l'accueil (les marque-pages du carnet) et par handouts.html. */
window.HarmoniaCoffre = (() => {
  const CLE = 'harmonia-handouts';
  const H = window.HARMONIA_HANDOUTS || { iterations: 150000, liste: [] };
  const normaliser = code => String(code).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const deB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

  const codesConnus = () => { try { return JSON.parse(localStorage.getItem(CLE)) || []; } catch { return []; } };
  const retenir = code => {
    const c = codesConnus();
    if (!c.includes(code)) { c.push(code); try { localStorage.setItem(CLE, JSON.stringify(c)); } catch {} }
  };

  // La clé d'un code est calculée une seule fois (PBKDF2 est lent exprès), puis essayée sur chaque entrée
  const cles = new Map();
  const cleDe = (code, sel) => {
    const k = code + '|' + sel;
    if (!cles.has(k)) cles.set(k, crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey'])
      .then(base => crypto.subtle.deriveKey({ name: 'PBKDF2', salt: deB64(sel), iterations: H.iterations, hash: 'SHA-256' },
        base, { name: 'AES-GCM', length: 256 }, false, ['decrypt'])));
    return cles.get(k);
  };
  async function essayer(entree, code) {
    try {
      const cle = await cleDe(code, entree.s || H.sel);
      const clair = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: deB64(entree.iv) }, cle, deB64(entree.d));
      return JSON.parse(new TextDecoder().decode(clair));
    } catch { return null; }
  }

  // Un code ouvre au plus un handout ; on essaie toutes les entrées (le code ne dit pas laquelle).
  // Le code MJ ouvre le trousseau (tous les codes) : on renvoie alors { mj: true }.
  async function ouvrirAvec(codeSaisi) {
    const code = normaliser(codeSaisi);
    if (code.length < 8 || !window.crypto || !crypto.subtle) return null;
    for (let k = 0; k < H.liste.length; k++) {
      const h = await essayer(H.liste[k], code);
      if (h) { retenir(code); noter(code, k); return h; }
    }
    if (H.mj && await essayer(H.mj, code)) { retenir(code); return { mj: true }; }
    return null;
  }

  // Le trousseau du MJ, si son code est connu de ce navigateur
  async function trousseau() {
    if (!H.mj) return null;
    for (const code of codesConnus()) { const t = await essayer(H.mj, code); if (t) return { code, codes: t.codes }; }
    return null;
  }
  const modeMJ = async () => !!(await trousseau());
  const quitterMJ = async () => {
    const t = await trousseau(); if (!t) return;
    try { localStorage.setItem(CLE, JSON.stringify(codesConnus().filter(c => c !== t.code))); } catch {}
  };

  // Le navigateur retient quelle entrée va avec quel code : l'ouverture suivante est immédiate
  const CLE_POS = 'harmonia-handouts-pos';
  const positions = (() => { try { return JSON.parse(localStorage.getItem(CLE_POS)) || {}; } catch { return {}; } })();
  const noter = (code, i) => { positions[code] = i; try { localStorage.setItem(CLE_POS, JSON.stringify(positions)); } catch {} };
  const ouvrirCode = async code => {
    const i = positions[code];
    if (H.liste[i]) { const h = await essayer(H.liste[i], code); if (h) return h; }
    for (let k = 0; k < H.liste.length; k++) { const h = await essayer(H.liste[k], code); if (h) { noter(code, k); return h; } }
    return null;
  };

  // Tous les handouts déjà débloqués dans ce navigateur, dans l'ordre où ils ont été trouvés.
  // avecMJ : si le code MJ est connu, tous les handouts, dans l'ordre du manifeste, marqués « mj ».
  async function debloques({ avecMJ = false } = {}) {
    const t = avecMJ ? await trousseau() : null;
    const trouves = [];
    if (t) {
      // Le MJ voit tout sans rien débloquer : ces codes ne sont pas retenus comme trouvés
      const ouverts = await Promise.all(t.codes.map(([code, i, brut]) => H.liste[i] ? essayer(H.liste[i], code).then(h => h && { ...h, mj: true, code: brut || code }) : null));
      ouverts.forEach(h => { if (h) trouves.push(h); });
      return trouves;
    }
    (await Promise.all(codesConnus().map(ouvrirCode))).forEach(h => { if (h) trouves.push(h); });
    return trouves;
  }

  // Le calque des points d'accord ne se pose que sur les plans de quartier que le joueur a trouvés (le MJ les voit tous)
  async function preparerCalque(racine, toutes) {
    const a = racine.querySelector('.atelier-calque'); if (!a) return;
    const ids = toutes ? null : new Set((await debloques()).map(h => h.id));
    if (ids) a.querySelectorAll('[data-carte]').forEach(el => { if (!ids.has(el.dataset.carte)) el.remove(); });
    const radios = [...a.querySelectorAll('input[type=radio]')];
    if (!radios.length) { a.innerHTML = '<p class="indication">Il vous faut le plan d’un quartier de la ville pour y poser ce calque.</p>'; return; }
    if (!radios.some(r => r.checked)) radios[0].checked = true;
  }

  return { ouvrirAvec, debloques, modeMJ, quitterMJ, preparerCalque, total: H.liste.length };
})();
