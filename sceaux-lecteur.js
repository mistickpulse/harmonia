/* Les sceaux du carnet : une réponse (suite de marque-pages touchés, figure tracée) est la clé d'un sceau de sceaux.js.
   Bonne réponse : le sceau s'ouvre et donne un code, que le carnet montre au lecteur. Mauvaise réponse : rien.
   Module UMD : window.HarmoniaSceaux dans le navigateur ; module.exports dans Node (tests). */
(function (racine, fabrique) {
  const m = fabrique(racine);
  if (typeof module === 'object' && module.exports) module.exports = m;
  else racine.HarmoniaSceaux = m;
})(typeof window !== 'undefined' ? window : globalThis, function (racine) {
  const normaliser = t => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const deB64 = s => typeof atob === 'function' ? Uint8Array.from(atob(s), c => c.charCodeAt(0)) : new Uint8Array(Buffer.from(s, 'base64'));
  const sub = () => (racine.crypto && racine.crypto.subtle) || (globalThis.crypto && globalThis.crypto.subtle);

  // La clé d'une réponse est calculée une seule fois (PBKDF2 est lent exprès), puis essayée sur chaque entrée (AES-GCM, immédiat)
  const cles = new Map();
  const cleDe = (reponse, donnees) => {
    const k = reponse + '|' + donnees.sel;
    if (!cles.has(k)) cles.set(k, sub().importKey('raw', new TextEncoder().encode(reponse), 'PBKDF2', false, ['deriveKey'])
      .then(base => sub().deriveKey({ name: 'PBKDF2', salt: deB64(donnees.sel), iterations: donnees.iterations, hash: 'SHA-256' },
        base, { name: 'AES-GCM', length: 256 }, false, ['decrypt'])));
    return cles.get(k);
  };

  async function ouvrirSceau(reponseBrute, donnees) {
    const reponse = normaliser(reponseBrute || '');
    if (!reponse || !donnees || !donnees.liste || !donnees.liste.length || !sub()) return null;
    const cle = await cleDe(reponse, donnees);
    for (const e of donnees.liste) {
      try {
        const clair = await sub().decrypt({ name: 'AES-GCM', iv: deB64(e.iv) }, cle, deB64(e.d));
        const { code } = JSON.parse(new TextDecoder().decode(clair));
        if (code) return code;
      } catch (_) { /* pas ce sceau */ }
    }
    return null;
  }

  const tenter = reponse => ouvrirSceau(reponse, racine.HARMONIA_SCEAUX).catch(() => null);

  // Le code apparaît sur un bout de papier posé sur la page ; un clic le referme
  function montrer(code, doc) {
    doc = doc || racine.document; if (!doc) return;
    const ancien = doc.querySelector('.sceau-ouvert'); if (ancien) ancien.querySelector('button:last-child').click();
    const note = doc.createElement('div'); note.className = 'sceau-ouvert'; note.setAttribute('role', 'dialog'); note.setAttribute('aria-live', 'polite');
    note.style.cssText = 'position:fixed;left:50%;top:50%;z-index:2147483000;transform:translate(-50%,-50%) rotate(-1.5deg);max-width:min(22rem,86vw);padding:1.1rem 1.4rem 1rem;'
      + 'background:#f3e6c6;color:#2f2114;border-radius:2px 4px 3px 2px;box-shadow:0 14px 40px rgba(0,0,0,.55),inset 0 0 22px -8px rgba(110,70,25,.45);'
      + 'font-family:"Caveat","Segoe Print",cursive;font-size:1.35rem;line-height:1.3;text-align:center;cursor:pointer';
    const p = doc.createElement('p'); p.style.margin = '0 0 .5rem';
    p.append('Un code apparaît : ');
    const c = doc.createElement('strong'); c.textContent = code; c.style.cssText = 'font-family:"Overpass Mono",monospace;font-size:1.05rem;letter-spacing:.12em;color:#24425a;user-select:all';
    p.append(c, '. Entrez-le dans Handouts.');
    const b = doc.createElement('button'); b.type = 'button'; b.textContent = 'Copier';
    b.style.cssText = 'font:inherit;font-size:1.1rem;color:#24425a;background:none;border:0;border-bottom:1.5px solid currentColor;padding:0;cursor:pointer';
    b.addEventListener('click', e => {
      e.stopPropagation();
      const nav = doc.defaultView && doc.defaultView.navigator;
      const fait = () => { b.textContent = 'Copié'; };
      const choisir = () => { const sel = doc.getSelection && doc.getSelection(); if (sel) { sel.removeAllRanges(); const r = doc.createRange(); r.selectNodeContents(c); sel.addRange(r); } };
      if (nav && nav.clipboard) nav.clipboard.writeText(code).then(fait, choisir); else choisir();
    });
    const x = doc.createElement('button'); x.type = 'button'; x.textContent = 'Fermer'; x.style.cssText = b.style.cssText + ';margin-left:1.2rem;color:#6a4f33';
    note.append(p, b, x);
    // La note se ferme : bouton Fermer, Échap, ou un clic n'importe où ailleurs que sur le code et « Copier »
    const fermer = () => { note.remove(); doc.removeEventListener('keydown', clavier, true); doc.removeEventListener('pointerdown', dehors, true); };
    const clavier = e => { if (e.key === 'Escape') fermer(); };
    const dehors = e => { if (!note.contains(e.target)) fermer(); };
    x.addEventListener('click', e => { e.stopPropagation(); fermer(); });
    note.addEventListener('click', e => { if (e.target !== b && e.target !== c) fermer(); });
    doc.addEventListener('keydown', clavier, true);
    setTimeout(() => doc.addEventListener('pointerdown', dehors, true), 0);
    doc.body.appendChild(note);
    b.focus({ preventScroll: true });
    return note;
  }

  return { tenter, montrer, normaliser, ouvrirSceau };
});
