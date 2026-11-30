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

  async function essayer(entree, code) {
    try {
      const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']);
      const cle = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: deB64(entree.s), iterations: H.iterations, hash: 'SHA-256' },
        base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      const clair = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: deB64(entree.iv) }, cle, deB64(entree.d));
      return JSON.parse(new TextDecoder().decode(clair));
    } catch { return null; }
  }

  // Un code ouvre au plus un handout ; on essaie toutes les entrées (le code ne dit pas laquelle).
  async function ouvrirAvec(codeSaisi) {
    const code = normaliser(codeSaisi);
    if (code.length < 8 || !window.crypto || !crypto.subtle) return null;
    for (const e of H.liste) {
      const h = await essayer(e, code);
      if (h) { retenir(code); return h; }
    }
    return null;
  }

  // Tous les handouts déjà débloqués dans ce navigateur, dans l'ordre où ils ont été trouvés.
  async function debloques() {
    const trouves = [];
    for (const code of codesConnus()) {
      for (const e of H.liste) { const h = await essayer(e, code); if (h) { trouves.push(h); break; } }
    }
    return trouves;
  }

  return { ouvrirAvec, debloques, total: H.liste.length };
})();
