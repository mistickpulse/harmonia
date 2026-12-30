/* La traînée de paillettes : une courte poussière d'or suit la souris, ou les doigts, partout sur le site.
   Elle réveille aussi l'encre « couleur du papier » (.encre-fond) : les lettres proches luisent un instant ; et la
   poussière des schémas cachés (poussiere.js). Au téléphone, un doigt fait défiler, deux doigts frottent.
   Les étincelles ne prennent jamais les clics (pointer-events: none) et ne naissent pas sur ce qu'on clique. */
(function (racine) {
  const DUREE = 400, DISTANCE = 28, LUEUR = 600;
  // Ce qu'on clique : pas d'étincelle dessus
  const INTERACTIF = 'a[href], button, input, select, textarea, label, summary, [role="button"], [tabindex]:not([tabindex="-1"]), .glisse, .onglet';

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

    // La traînée : de petites étincelles, des éléments minuscules animés par le compositeur (transform, opacity), nées au
    // point de contact puis recyclées. Pas de canevas, pas de surface réservée : rien n'existe tant qu'on ne frotte pas.
    // Un plafond d'étincelles vivantes et un écart minimal entre deux semis. Pas d'étincelle sur ce qu'on clique.
    const PLAFOND = calme ? 16 : 48, ECART = 14;
    const couche = doc.createElement('div'); couche.className = 'traine'; couche.setAttribute('aria-hidden', 'true');
    couche.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;overflow:visible;pointer-events:none;z-index:2147483646;contain:layout style size;';
    const feuille = doc.createElement('style');
    feuille.textContent = '.traine i{position:absolute;left:0;top:0;border-radius:50%;pointer-events:none;opacity:0;'
      + 'background:radial-gradient(circle,#fff3c4 0 38%,#e2b45a 62%,rgba(226,180,90,0) 72%)}'
      + '.traine i.eclat::before,.traine i.eclat::after{content:"";position:absolute;left:50%;top:50%;background:rgba(240,200,120,.5);transform:translate(-50%,-50%)}'
      + '.traine i.eclat::before{width:180%;height:.6px}.traine i.eclat::after{width:.6px;height:180%}';
    const poser = () => { if (doc.head && !feuille.isConnected) doc.head.appendChild(feuille); if (doc.body && !couche.isConnected) doc.body.appendChild(couche); };
    if (doc.body) poser(); else doc.addEventListener('DOMContentLoaded', poser);
    // La réserve : chaque étincelle garde sa taille (et son éclat), on ne fait que la relancer. Les semis d'un événement
    // sont mis de côté et lancés une fois par image : la page n'est jamais réécrite entre deux lectures de position
    // (sinon chaque point forcerait une mise en page).
    const libres = [], aSemer = []; let vivantes = 0, dernierSemis = 0, prevu = false;
    const nouvelle = () => {
      const s = couche.appendChild(doc.createElement('i')), r = (calme ? .8 : 1) + Math.random() * 1.6;
      s.className = !calme && r > 2 ? 'eclat' : ''; s.style.width = s.style.height = (2 * r).toFixed(1) + 'px'; s.r = r;
      return s;
    };
    const lancer = () => {
      prevu = false;
      for (const [x, y] of aSemer.splice(0)) {
        if (vivantes >= PLAFOND) break;
        const s = libres.pop() || nouvelle(), r = s.r;
        const x0 = x + (Math.random() - .5) * 6 - r, y0 = y + (Math.random() - .5) * 6 - r;
        const vx = (Math.random() - .5) * 7.5, vy = (Math.random() * .3 + .05) * 30;
        vivantes++;
        const anim = s.animate([{ transform: `translate(${x0.toFixed(1)}px,${y0.toFixed(1)}px) scale(1)`, opacity: calme ? .5 : .9 },
          { transform: `translate(${(x0 + vx).toFixed(1)}px,${(y0 + vy).toFixed(1)}px) scale(.5)`, opacity: 0 }], { duration: calme ? DUREE * .6 : DUREE, easing: 'linear' });
        anim.onfinish = anim.oncancel = () => { vivantes--; libres.push(s); };
      }
    };
    const semer = (x, y) => {
      for (let k = 0, n = calme ? 1 : 3; k < n; k++) aSemer.push([x, y]);
      if (aSemer.length > PLAFOND) aSemer.splice(0, aSemer.length - PLAFOND);
      if (!prevu) { prevu = true; win.requestAnimationFrame(lancer); }
    };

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
    // Un point du passage : les zones cachées réagissent toujours ; une étincelle naît, sauf sur ce qu'on clique
    const passer = (x, y, cible) => {
      reveiller(x, y);
      const t = performance.now();
      if (t - dernierSemis < ECART || (cible && cible.closest && cible.closest(INTERACTIF))) return;
      dernierSemis = t; semer(x, y);
    };
    // le trajet entre deux événements, semé tous les 10 px (8 points au plus)
    const trajet = (de, a, cible) => {
      if (de) { const d = Math.hypot(a.x - de.x, a.y - de.y), n = Math.min(8, Math.floor(d / 10));
        for (let i = 1; i <= n; i++) { const t = i / (n + 1); reveiller(de.x + (a.x - de.x) * t, de.y + (a.y - de.y) * t); if (i % 2 === 0) semer(de.x + (a.x - de.x) * t, de.y + (a.y - de.y) * t); } }
      passer(a.x, a.y, cible);
    };
    // La souris (ou le stylet) frotte en passant. Au doigt, un doigt fait défiler la page comme d'habitude, et ne frotte
    // pas : on frotte à DEUX doigts. Deux doigts posés : ni zoom ni défilement, et chaque doigt frotte.
    const suivre = e => {
      if (e.pointerType === 'touch') return;
      const p = { x: e.clientX, y: e.clientY };
      trajet(dernier, p, e.target); dernier = p;
    };
    let dernier = null;
    const doigts = new Map();
    // Si le premier doigt avait déjà commencé à faire défiler quand le second arrive, le navigateur ne laisse plus
    // annuler ce défilement : on le compense, en remettant chaque position (cette page, son cadre, le carnet) où elle
    // était à l'arrivée du second doigt, tant que deux doigts restent posés.
    let fige = null;
    const fenetres = () => { const l = []; for (let w = win; w; w = w.parent === w ? null : w.parent) { try { void w.scrollY; l.push(w); } catch (err) { break; } } return l; };
    const figer = () => {
      const m = doc.querySelector('main.page');
      fige = { m, haut: m ? m.scrollTop : 0, gauche: m ? m.scrollLeft : 0, fenetres: fenetres().map(w => [w, w.scrollX, w.scrollY]) };
      // (le défilement continue entre deux mouvements de doigts : on le reprend aussi à chaque défilement)
      for (const [w] of fige.fenetres) if (!w.__tenir) { w.__tenir = true; w.addEventListener('scroll', () => tenirPartout(), { capture: true, passive: true }); }
    };
    const tenir = () => {
      if (!fige) return;
      // (une page qu'on quitte pendant le geste ne reçoit jamais le lever des doigts : sans nouvelle d'eux, on relâche)
      if (performance.now() - fige.vu > 500) { fige = null; return; }
      if (fige.m && (fige.m.scrollTop !== fige.haut || fige.m.scrollLeft !== fige.gauche)) { fige.m.scrollTop = fige.haut; fige.m.scrollLeft = fige.gauche; }
      for (const [w, x, y] of fige.fenetres) if (w.scrollX !== x || w.scrollY !== y) w.scrollTo(x, y);
    };
    // (chaque page du carnet a son propre « tenir » : celle qui a les deux doigts est la seule à avoir figé)
    const tenirPartout = () => tenir();
    const deuxDoigts = e => {
      if (e.touches.length < 2) { doigts.clear(); fige = null; return; }
      if (e.cancelable) e.preventDefault();
      else { if (!fige) figer(); fige.vu = performance.now(); tenir(); }
      for (const t of e.touches) { const p = { x: t.clientX, y: t.clientY }; trajet(doigts.get(t.identifier), p, t.target); doigts.set(t.identifier, p); }
    };
    doc.addEventListener('pointermove', suivre, { capture: true, passive: true });
    doc.addEventListener('pointerdown', suivre, { capture: true, passive: true });
    doc.addEventListener('pointerleave', () => { dernier = null; }, true);
    doc.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') dernier = null; }, true);
    doc.addEventListener('touchstart', deuxDoigts, { capture: true, passive: false });
    doc.addEventListener('touchmove', deuxDoigts, { capture: true, passive: false });
    const leve = e => { for (const t of e.changedTouches) doigts.delete(t.identifier); if (e.touches.length < 2) { doigts.clear(); fige = null; } };
    doc.addEventListener('touchend', leve, true); doc.addEventListener('touchcancel', leve, true);
    // Safari (iPhone) : le pincement passe aussi par ses « gesture » : bloqués pendant qu'on frotte à deux doigts
    const sansZoom = e => { if (e.cancelable) e.preventDefault(); };
    doc.addEventListener('gesturestart', sansZoom, { capture: true, passive: false });
    doc.addEventListener('gesturechange', sansZoom, { capture: true, passive: false });
  }

  // Un point (x, y) dans une zone : ses rectangles (une ligne de texte à la fois), agrandis de sa marge.
  // rects : [{ left, top, right, bottom }] ; (x, y) dans les mêmes coordonnées (celles de la fenêtre).
  function dansUneZone(rects, x, y, marge) {
    for (const r of rects) if (x >= r.left - marge && x <= r.right + marge && y >= r.top - marge && y <= r.bottom + marge) return true;
    return false;
  }

  racine.HarmoniaTraine = { demarrer, decouper, decoder, suivre, dansUneZone };
})(window);
