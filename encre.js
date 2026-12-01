/* L'encre qui se réchauffe : on FROTTE le papier (va-et-vient de la souris SANS cliquer, ou du doigt) pour réchauffer le doigt ; chaud, il révèle l'encre là où il passe, pendant 2 s. Anciennement : là où l'encre est
   cachée (.encre) ; elle chauffe peu à peu, apparaît, reste un moment, puis refroidit et s'efface.
   Un simple passage ne suffit pas : il faut repasser plusieurs fois au même endroit.
   Sur l'encre, le doigt ne fait pas défiler la page (touch-action: none sur la seule zone de l'encre). */
(function (racine) {
  const MARGE = 24;            // on chauffe l'encre jusqu'à 24 px autour d'elle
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
    peindre();
    // La plume (Caveat, graisse 600) n'est demandée par aucun texte de la page : on la charge pour la toile, puis on repeint
    if (doc.fonts && doc.fonts.load) {
      const cs = win.getComputedStyle(e), taille = parseFloat(cs.fontSize) || 18;
      doc.fonts.load(`${cs.fontStyle} 600 ${taille}px ${e.dataset.police || '"Caveat", cursive'}`).then(peindre, () => {});
    }
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(peindre);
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

    // Le doigt (ou la souris) se réchauffe en frottant le papier : de petits allers-retours répétés, n'importe où.
    // Chaud, il révèle l'encre cachée SEULEMENT autour de lui, pendant 2 secondes ; ensuite il refroidit, et il
    // faut le réchauffer en frottant de nouveau.
    const halo = doc.createElement('div'); halo.className = 'halo-chaleur'; halo.setAttribute('aria-hidden', 'true');
    halo.style.cssText = 'position:fixed;left:0;top:0;width:96px;height:96px;pointer-events:none;z-index:2147483645;border-radius:50%;'
      + 'background:radial-gradient(circle, rgba(255,190,110,.32), rgba(255,170,90,.12) 45%, transparent 70%);opacity:0;';
    const DUREE = 1500, FONDU = 450, RAYON = 46;
    let dernier = null, chaudJusqua = 0, pos = null, anime = false, braise = 0, dernierTour = 0;
    // La chaleur qui monte ne baisse pas tant qu'on frotte ; après une pause d'une demi-seconde, elle retombe vite
    const refroidie = t => { const pause = (t - (dernierTour || t)) / 1000 - .5; return pause > 0 ? Math.max(0, braise - pause) : braise; };

    const peindre = () => {
      const t = performance.now(), reste = chaudJusqua - t;
      const o = reste > 0 ? Math.min(1, reste / FONDU) : 0;
      for (const e of zone.querySelectorAll('.encre')) {
        if (o > 0 && pos) {
          const b = e.getBoundingClientRect();
          const m = `radial-gradient(circle ${RAYON}px at ${(pos.x - b.left).toFixed(1)}px ${(pos.y - b.top).toFixed(1)}px, #000 55%, transparent 100%)`;
          e.style.webkitMaskImage = m; e.style.maskImage = m; e.style.setProperty('--vu', o.toFixed(3));
        } else e.style.setProperty('--vu', '0');   // on garde le masque : l'encre s'éteint sur place, sans se montrer toute entière
      }
      if (pos) { if (!halo.isConnected) doc.body.appendChild(halo); halo.style.transform = `translate(${pos.x - 48}px, ${pos.y - 48}px)`; }
      // pendant qu'on frotte, la lueur monte doucement ; une fois chaud, elle est pleine puis s'éteint
      const montee = refroidie(t);
      halo.style.opacity = Math.max(o * .9, montee * .45).toFixed(3);
      if (o > 0 || montee > 0) win.requestAnimationFrame(peindre); else anime = false;
    };
    const lancer = () => { if (!anime) { anime = true; win.requestAnimationFrame(peindre); } };
    const dansZone = (x, y) => { const b = zone.getBoundingClientRect(); return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom; };

    const bouge = e => {
      if (e.isPrimary === false) return;
      // À la souris, on frotte SANS cliquer : bouton enfoncé, c'est un tracé (trace.js) ou une sélection, pas de chaleur
      if (e.pointerType === 'mouse' && e.buttons) { dernier = null; return; }
      if (e.target && e.target.closest && e.target.closest(CHAMP)) { dernier = null; return; }
      const p = { x: e.clientX, y: e.clientY }, t = performance.now();
      if (!dansZone(p.x, p.y)) { dernier = null; return; }
      pos = p;
      if (dernier && dernier.id === e.pointerId) {
        const dx = p.x - dernier.x, dy = p.y - dernier.y, d = Math.hypot(dx, dy);
        if (d >= 200) { course.x = { sens: 0, ampl: 0 }; course.y = { sens: 0, ampl: 0 }; }
        else {
          // un frottement : des demi-tours de 12 à 140 px, répétés sans s'arrêter
          for (const [k, v] of [['x', dx], ['y', dy]]) {
            if (Math.abs(v) < .5) continue;
            const sens = Math.sign(v), c = course[k];
            if (c.sens && sens !== c.sens && Math.abs(c.ampl) >= 12 && Math.abs(c.ampl) <= 140) {
              // chaque demi-tour ajoute un peu de chaleur ; il en faut une vingtaine d'affilée (environ 10 allers-retours)
              braise = refroidie(t) + .05; dernierTour = t;
            }
            if (sens !== c.sens) { c.sens = sens; c.ampl = 0; }
            c.ampl += v;
          }
          if (braise >= 1) { chaudJusqua = t + DUREE; braise = 0; }   // le doigt est chaud
          else if (braise > 0) lancer();                              // la lueur monte pendant qu'on frotte
        }
      }
      dernier = { x: p.x, y: p.y, id: e.pointerId };
      if (chaudJusqua > t) lancer();
    };
    const course = { x: { sens: 0, ampl: 0 }, y: { sens: 0, ampl: 0 } };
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
