/* L'encre qui se réchauffe : on FROTTE le papier (va-et-vient de la souris SANS cliquer, ou du doigt) là où l'encre est
   cachée (.encre) ; elle chauffe peu à peu, apparaît, reste un moment, puis refroidit et s'efface.
   Un simple passage ne suffit pas : il faut repasser plusieurs fois au même endroit.
   Sur l'encre, le doigt ne fait pas défiler la page (touch-action: none sur la seule zone de l'encre). */
(function (racine) {
  const MARGE = 24;            // on chauffe l'encre jusqu'à 24 px autour d'elle
  const PASSAGES = 3;          // environ 3 allers-retours sur sa longueur pour la révéler entièrement
  const TENUE = 4000;          // une fois chaude, elle reste visible 4 s
  const REFROIDIT = 0.35;      // puis perd 35 % de sa chaleur par seconde
  const CHAMP = 'input, textarea, select, [contenteditable], [contenteditable] *';

  // Une annotation écrite (data-texte, brouillée comme la phrase cachée) n'est jamais du texte dans la page :
  // elle est peinte à la plume sur un canevas, à l'intérieur de l'encre.
  function ecrire(e) {
    const doc = e.ownerDocument, win = doc.defaultView;
    const dec = win.HarmoniaTraine && win.HarmoniaTraine.decoder;
    let texte = ''; try { texte = dec ? dec(e.dataset.texte) : ''; } catch (err) { texte = ''; }
    e.removeAttribute('data-texte');
    const toile = doc.createElement('canvas'); e.appendChild(toile);
    const peindre = () => {
      const cs = win.getComputedStyle(e), taille = parseFloat(cs.fontSize) || 18;
      const police = `${cs.fontStyle} 600 ${taille}px ${e.dataset.police || '"Caveat", cursive'}`;
      const ctx = toile.getContext('2d'); ctx.font = police;
      const lignes = texte.split('\n'), haut = taille * 1.15;
      const w = Math.ceil(Math.max(...lignes.map(l => ctx.measureText(l).width)) + 4), h = Math.ceil(haut * lignes.length + 4);
      const dpr = Math.min(2, win.devicePixelRatio || 1);
      toile.width = w * dpr; toile.height = h * dpr; toile.style.width = w + 'px'; toile.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.font = police; ctx.fillStyle = e.dataset.couleur || '#24425a'; ctx.textBaseline = 'top';
      lignes.forEach((l, i) => ctx.fillText(l, 2, 2 + i * haut));
    };
    peindre(); if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(peindre);
  }

  function preparer(zone) {
    const win = zone.ownerDocument.defaultView;
    zone.querySelectorAll('.encre:not([data-prete])').forEach(e => {
      e.dataset.prete = '1'; e.setAttribute('aria-hidden', 'true');
      const p = e.parentElement; if (p && win.getComputedStyle(p).position === 'static') p.style.position = 'relative';
      if (e.dataset.texte) ecrire(e);
    });
  }

  function demarrer(doc, zone) {
    doc = doc || racine.document; zone = zone || doc.body;
    if (!zone || zone.__encre) return; zone.__encre = true;
    const win = doc.defaultView;
    preparer(zone);
    new win.MutationObserver(() => preparer(zone)).observe(zone, { childList: true, subtree: true });

    // La lueur chaude sous le pointeur, quand on frotte
    const halo = doc.createElement('div'); halo.className = 'halo-chaleur'; halo.setAttribute('aria-hidden', 'true');
    halo.style.cssText = 'position:fixed;left:0;top:0;width:90px;height:90px;pointer-events:none;z-index:2147483645;border-radius:50%;'
      + 'background:radial-gradient(circle, rgba(255,190,110,.30), rgba(255,170,90,.10) 45%, transparent 70%);opacity:0;transition:opacity .5s ease;';

    const chaleur = new Map();   // .encre → { c: 0..1, pleine: instant où elle a été pleine }
    let dernier = null, anime = false, derniereFrotte = 0;

    const rendre = () => {
      const t = performance.now();
      let encore = false;
      for (const [e, s] of chaleur) {
        if (s.pleine && t - s.pleine < TENUE) { encore = true; }
        else if (t - s.touche > 600) s.c = Math.max(0, s.c - REFROIDIT * (t - (s.vu || t)) / 1000);
        s.vu = t;
        const o = Math.max(0, Math.min(1, (s.c - .15) / .7));
        e.style.setProperty('--vu', o.toFixed(3));
        if (s.c > 0) encore = true; else chaleur.delete(e);
        if (s.c < 1 && s.pleine && t - s.pleine >= TENUE) s.pleine = 0;
      }
      if (t - derniereFrotte > 300) halo.style.opacity = '0';
      if (encore) win.requestAnimationFrame(rendre); else anime = false;
    };

    const frotter = (x, y, d) => {
      let chauffe = false;
      for (const e of zone.querySelectorAll('.encre')) {
        const b = e.getBoundingClientRect();
        if (x < b.left - MARGE || x > b.right + MARGE || y < b.top - MARGE || y > b.bottom + MARGE) continue;
        const s = chaleur.get(e) || { c: 0, pleine: 0, touche: 0 };
        const longueur = Math.max(60, b.width + b.height + 2 * MARGE);
        s.c = Math.min(1, s.c + d / (longueur * PASSAGES));
        s.touche = performance.now();
        if (s.c >= 1 && !s.pleine) s.pleine = s.touche;
        chaleur.set(e, s); chauffe = true;
      }
      if (chauffe) {
        derniereFrotte = performance.now();
        if (!halo.isConnected) doc.body.appendChild(halo);
        halo.style.transform = `translate(${x - 45}px, ${y - 45}px)`; halo.style.opacity = '1';
        if (!anime) { anime = true; win.requestAnimationFrame(rendre); }
      }
    };

    const surEncre = (x, y) => [...zone.querySelectorAll('.encre')].some(e => { const b = e.getBoundingClientRect(); return x >= b.left - MARGE && x <= b.right + MARGE && y >= b.top - MARGE && y <= b.bottom + MARGE; });
    const bouge = e => {
      if (e.isPrimary === false) return;
      // À la souris, on frotte SANS cliquer : bouton enfoncé, c'est un tracé (trace.js) ou une sélection, pas de chaleur
      if (e.pointerType === 'mouse' && e.buttons) { dernier = null; return; }
      if (e.target && e.target.closest && e.target.closest(CHAMP)) { dernier = null; return; }
      const p = { x: e.clientX, y: e.clientY }, t = performance.now();
      if (dernier && dernier.id === e.pointerId) {
        const dx = p.x - dernier.x, dy = p.y - dernier.y, d = Math.hypot(dx, dy);
        if (d >= 200) { course.x = { sens: 0, ampl: 0 }; course.y = { sens: 0, ampl: 0 }; demiTours.length = 0; }   // un saut : on repart de zéro
        else {
          // Un vrai frottement : de petits allers-retours (demi-tours de 8 à 140 px) répétés SUR l'encre.
          // Passer dessus, même plusieurs fois, ou bouger la souris à côté, ne chauffe rien.
          for (const [k, v] of [['x', dx], ['y', dy]]) {
            if (Math.abs(v) < .5) continue;
            const sens = Math.sign(v), c = course[k];
            if (c.sens && sens !== c.sens && Math.abs(c.ampl) >= 8 && Math.abs(c.ampl) <= 140 && surEncre(p.x, p.y)) demiTours.push(t);
            if (sens !== c.sens) { c.sens = sens; c.ampl = 0; }
            c.ampl += v;
          }
          while (demiTours.length && t - demiTours[0] > 900) demiTours.shift();
          if (d > 0 && demiTours.length >= 3) frotter(p.x, p.y, d);
        }
      }
      dernier = { x: p.x, y: p.y, id: e.pointerId };
    };
    const course = { x: { sens: 0, ampl: 0 }, y: { sens: 0, ampl: 0 } }, demiTours = [];
    doc.addEventListener('pointermove', bouge, { capture: true, passive: true });
    doc.addEventListener('pointerleave', () => { dernier = null; }, true);
    doc.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') dernier = null; }, true);

    // Au doigt, sur l'encre : ni menu (copier, loupe) ni sélection
    const bloquer = e => { if (e.target && e.target.closest && e.target.closest('.encre, .empreinte')) e.preventDefault(); };
    doc.addEventListener('contextmenu', bloquer, true);
    doc.addEventListener('selectstart', bloquer, true);
  }

  racine.HarmoniaEncre = { demarrer };
})(window);
