/* La traînée de paillettes : une courte poussière d'or suit la souris ou le doigt, partout sur le site.
   Elle réveille aussi l'encre « couleur du papier » (.encre-fond) : les lettres proches luisent un instant.
   Le canevas ne prend jamais les clics (pointer-events: none). Chaque document (le carnet, chaque rubrique) a le sien. */
(function (racine) {
  const DUREE = 400, DISTANCE = 28, LUEUR = 600;

  // La phrase cachée n'existe jamais en clair dans la page : ni dans la source (data-texte, brouillée puis en base64),
  // ni dans le document (des cases vides de la largeur de chaque lettre). Les lettres ne vivent qu'en mémoire et ne sont
  // peintes que sur un canevas, au passage de la poussière. Ctrl+A, Ctrl+F, copier-coller et l'inspecteur n'y voient rien.
  const CLE = [104, 97, 114, 109, 111, 110, 105, 97];
  const decoder = b64 => { const o = Uint8Array.from(atob(b64), c => c.charCodeAt(0)).map((x, i) => x ^ CLE[i % CLE.length]); return new TextDecoder().decode(o); };
  const lettres = new WeakMap(), allumees = new WeakMap(), blocs = new Set();

  // Les autres racines à surveiller (par exemple le contenu d'un document sorti du carnet, dans un « shadow DOM »)
  const racines = new Set();
  function suivre(racine) { racines.add(racine); decouper(racine.ownerDocument || document, racine); }
  function decouper(doc, racine) {
    (racine || doc).querySelectorAll('.encre-fond:not([data-decoupe])').forEach(el => {
      let texte = el.textContent;
      if (el.dataset.texte) { try { texte = decoder(el.dataset.texte); } catch (e) { texte = ''; } el.removeAttribute('data-texte'); }
      el.textContent = ''; el.dataset.decoupe = '1';
      el.setAttribute('aria-hidden', 'true');
      const win = doc.defaultView;
      if (win.getComputedStyle(el).position === 'static') el.style.position = 'relative';
      const toile = doc.createElement('canvas'); toile.className = 'encre-fond-toile';
      toile.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;';
      texte.split(/(\s+)/).forEach(bout => {
        if (!bout) return;
        if (/^\s+$/.test(bout)) { el.appendChild(doc.createTextNode(' ')); return; }
        const mot = doc.createElement('span'); mot.className = 'mot';
        for (const l of bout) { const s = doc.createElement('span'); s.className = 'lettre'; lettres.set(s, l); mot.appendChild(s); }
        el.appendChild(mot);
      });
      el.appendChild(toile); blocs.add(el);
      const mesurer = () => {
        const cs = win.getComputedStyle(el), ctx = toile.getContext('2d');
        ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        el.querySelectorAll('.lettre').forEach(s => { s.style.width = ctx.measureText(lettres.get(s)).width + 'px'; });
        peindreBloc(el);
      };
      mesurer();
      if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(mesurer);
    });
  }

  // Peint les lettres allumées (et toutes, en rouge pâle, en mode MJ « voir l'encre »)
  function peindreBloc(el) {
    const doc = el.ownerDocument, win = doc.defaultView, toile = el.querySelector('.encre-fond-toile');
    if (!toile) return false;
    const dpr = Math.min(2, win.devicePixelRatio || 1), b = el.getBoundingClientRect();
    const w = Math.ceil(b.width), h = Math.ceil(b.height);
    if (toile.width !== w * dpr || toile.height !== h * dpr) { toile.width = w * dpr; toile.height = h * dpr; toile.style.width = w + 'px'; toile.style.height = h + 'px'; }
    const ctx = toile.getContext('2d'), cs = win.getComputedStyle(el), mj = doc.documentElement.classList.contains('voir-encre');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; ctx.textBaseline = 'alphabetic';
    const t = performance.now(); let vivant = false;
    el.querySelectorAll('.lettre').forEach(s => {
      const r = s.getBoundingClientRect(), x = r.left - b.left, y = r.top - b.top + r.height * .8;
      const depuis = t - (allumees.get(s) || -1e9), a = Math.max(0, 1 - depuis / LUEUR);
      if (a > 0) {
        vivant = true;
        ctx.globalAlpha = a; ctx.shadowColor = 'rgba(255,214,130,.95)'; ctx.shadowBlur = 6; ctx.fillStyle = '#c8973a';
        ctx.fillText(lettres.get(s), x, y);
      } else if (mj) { ctx.globalAlpha = .55; ctx.shadowBlur = 0; ctx.fillStyle = 'rgb(180,30,30)'; ctx.fillText(lettres.get(s), x, y); }
    });
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    return vivant;
  }

  function demarrer(doc) {
    doc = doc || racine.document;
    if (!doc || doc.__traine) return; doc.__traine = true;
    const win = doc.defaultView;
    const calme = win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches;
    decouper(doc);
    new win.MutationObserver(() => decouper(doc)).observe(doc.documentElement, { childList: true, subtree: true });

    const toile = doc.createElement('canvas'); toile.className = 'traine'; toile.setAttribute('aria-hidden', 'true');
    toile.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483646;';
    const poser = () => { if (doc.body && !toile.isConnected) doc.body.appendChild(toile); };
    if (doc.body) poser(); else doc.addEventListener('DOMContentLoaded', poser);
    const ctx = toile.getContext && toile.getContext('2d');
    let dpr = 1;
    const taille = () => { dpr = Math.min(2, win.devicePixelRatio || 1); toile.width = win.innerWidth * dpr; toile.height = win.innerHeight * dpr; };
    taille(); win.addEventListener('resize', taille);

    const grains = []; let anime = false, dernier = null;
    const semer = (x, y) => {
      const n = calme ? 1 : 3;
      for (let i = 0; i < n; i++) grains.push({ x: x + (Math.random() - .5) * 6, y: y + (Math.random() - .5) * 6,
        vx: (Math.random() - .5) * .25, vy: Math.random() * .3 + .05, t: performance.now(), r: (calme ? .8 : 1) + Math.random() * 1.6 });
      if (grains.length > 160) grains.splice(0, grains.length - 160);
      if (!anime && ctx) { anime = true; win.requestAnimationFrame(peindre); }
    };
    function peindre(maintenant) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, toile.width, toile.height);
      for (let i = grains.length - 1; i >= 0; i--) {
        const g = grains[i], age = (maintenant - g.t) / (calme ? DUREE * .6 : DUREE);
        if (age >= 1) { grains.splice(i, 1); continue; }
        const x = g.x + g.vx * age * 30, y = g.y + g.vy * age * 30, a = (1 - age) * (calme ? .5 : .9);
        ctx.globalAlpha = a; ctx.fillStyle = age < .3 ? '#fff3c4' : '#e2b45a';
        ctx.beginPath(); ctx.arc(x, y, g.r * (1 - age * .5), 0, 6.2832); ctx.fill();
        if (!calme && g.r > 2) { ctx.globalAlpha = a * .5; ctx.fillRect(x - g.r * 1.8, y - .3, g.r * 3.6, .6); ctx.fillRect(x - .3, y - g.r * 1.8, .6, g.r * 3.6); }
      }
      ctx.globalAlpha = 1;
      if (grains.length) win.requestAnimationFrame(peindre); else { anime = false; ctx.clearRect(0, 0, toile.width, toile.height); }
    }

    // Les lettres proches du passage luisent 600 ms (peintes sur le canevas de leur phrase)
    let peint = false;
    const repeindre = () => {
      let vivant = false;
      for (const el of blocs) if (el.ownerDocument === doc && el.isConnected && peindreBloc(el)) vivant = true;
      if (vivant) win.requestAnimationFrame(repeindre); else peint = false;
    };
    const reveiller = (x, y) => {
      // Un schéma caché (poussiere.js) : la poussière y reste
      if (racine.HarmoniaPoussiere) racine.HarmoniaPoussiere.balayer(doc, x, y);
      let touche = false;
      const tous = [...doc.querySelectorAll('.encre-fond')]; for (const r of racines) if (r.isConnected) tous.push(...r.querySelectorAll('.encre-fond'));
      for (const bloc of tous) {
        const b = bloc.getBoundingClientRect();
        if (x < b.left - DISTANCE || x > b.right + DISTANCE || y < b.top - DISTANCE || y > b.bottom + DISTANCE) continue;
        for (const l of bloc.querySelectorAll('.lettre')) {
          const r = l.getBoundingClientRect(), dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom);
          if (dx * dx + dy * dy > DISTANCE * DISTANCE) continue;
          allumees.set(l, performance.now()); touche = true;
        }
      }
      if (touche && !peint) { peint = true; win.requestAnimationFrame(repeindre); }
    };
    // Mode MJ : quand « voir l'encre » change, on repeint
    new win.MutationObserver(() => { for (const el of blocs) if (el.ownerDocument === doc) peindreBloc(el); })
      .observe(doc.documentElement, { attributes: true, attributeFilter: ['class'] });
    const suivre = e => {
      const p = { x: e.clientX, y: e.clientY };
      if (dernier) {   // entre deux événements, on sème le long du trajet
        const d = Math.hypot(p.x - dernier.x, p.y - dernier.y), n = Math.min(8, Math.floor(d / 10));
        for (let i = 1; i <= n; i++) { const t = i / (n + 1); semer(dernier.x + (p.x - dernier.x) * t, dernier.y + (p.y - dernier.y) * t); reveiller(dernier.x + (p.x - dernier.x) * t, dernier.y + (p.y - dernier.y) * t); }
      }
      semer(p.x, p.y); reveiller(p.x, p.y); dernier = p;
    };
    doc.addEventListener('pointermove', suivre, { capture: true, passive: true });
    doc.addEventListener('pointerdown', suivre, { capture: true, passive: true });
    doc.addEventListener('pointerleave', () => { dernier = null; }, true);
    doc.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') dernier = null; }, true);
  }

  racine.HarmoniaTraine = { demarrer, decouper, decoder, suivre };
})(window);
