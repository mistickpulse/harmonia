/* La poussière qui reste : un schéma caché (.schema-poussiere) est une page vide, et la traînée de paillettes (traine.js)
   le découvre autour de son passage. Ce qui est découvert reste visible tant que la double page est affichée ; tourner
   la feuille, changer de rubrique ou refermer le carnet le remet à zéro (effacer, appelé par le carnet ; et ici même,
   dès que la double page affichée de la rubrique change).
   Rien en clair : le schéma (chemins + textes en JSON, brouillé par encoder-schema.mjs, même clé que traine.js) est dans
   data-schema ; il est décodé en mémoire, l'attribut est retiré, et le dessin n'existe que peint sur un canevas.
   Mode MJ (html.voir-encre) : tout le schéma est visible. */
(function (racine) {
  const RAYON = 28;   // comme DISTANCE dans traine.js
  const etats = new WeakMap();

  const decoder = b64 => {
    if (racine.HarmoniaTraine && racine.HarmoniaTraine.decoder) return JSON.parse(racine.HarmoniaTraine.decoder(b64));
    const CLE = [104, 97, 114, 109, 111, 110, 105, 97];
    const o = Uint8Array.from(atob(b64), c => c.charCodeAt(0)).map((x, i) => x ^ CLE[i % CLE.length]);
    return JSON.parse(new TextDecoder().decode(o));
  };

  // Les styles de l'essai (schema-qui-tient.html), en unités du dessin (viewBox)
  const ENCRE = '#3b3128';
  function styleTexte(c) {
    const s = { italique: false, poids: 400, taille: 11, famille: '"IM Fell English", serif', couleur: '#33291f', espace: 0 };
    for (const k of (c || '').split(/\s+/)) {
      if (k === 'titre') { s.famille = '"IM Fell English SC", serif'; s.taille = 13; s.espace = .26; }
      else if (k === 'sous') { s.italique = true; s.couleur = '#5b4d3d'; }
      else if (k === 'lien') { s.italique = true; s.taille = 10.5; s.couleur = '#5b4d3d'; }
      else if (k === 'note') { s.famille = '"Caveat", cursive'; s.taille = 15; s.poids = 500; s.couleur = '#24425a'; }
      else if (k === 'vu') s.couleur = '#8a1c1c';
    }
    s.police = `${s.italique ? 'italic ' : ''}${s.poids} ${s.taille}px ${s.famille}`;
    return s;
  }

  function preparer(doc) {
    doc = doc || racine.document;
    doc.querySelectorAll('.schema-poussiere[data-schema]').forEach(el => {
      let schema;
      try { schema = decoder(el.dataset.schema); } catch (e) { schema = null; }
      el.removeAttribute('data-schema');
      if (!schema || !schema.vue) return;
      const win = doc.defaultView, [vx, vy, vl, vh] = schema.vue;
      el.setAttribute('aria-hidden', 'true');
      el.style.aspectRatio = `${vl} / ${vh}`;
      if (win.getComputedStyle(el).position === 'static') el.style.position = 'relative';
      const toile = doc.createElement('canvas'); toile.className = 'schema-poussiere-toile';
      toile.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;';
      el.appendChild(toile);
      const e = { el, doc, schema, toile, dessin: doc.createElement('canvas'), masque: doc.createElement('canvas'),
        points: [], vus: new Set(), w: 0, h: 0, dpr: 1, prevu: false };
      etats.set(el, e); el.dataset.poussiere = '1';
      dimensionner(e);
      // Les polices : celles du canevas ne se chargent pas d'elles-mêmes (rien dans la page ne les utilise)
      if (doc.fonts && doc.fonts.load) {
        const polices = [...new Set(schema.textes.map(t => styleTexte(t.c).police))];
        Promise.all(polices.map(p => doc.fonts.load(p, '★Aé').catch(() => null))).then(() => { e.w = 0; dimensionner(e); });
        doc.fonts.ready.then(() => { e.w = 0; dimensionner(e); });
      }
      if (win.ResizeObserver) new win.ResizeObserver(() => dimensionner(e)).observe(el);
    });
    if (!doc.__poussiere) {
      doc.__poussiere = true;
      const win = doc.defaultView;
      // Mode MJ : quand « voir l'encre » change, on repeint
      new win.MutationObserver(() => tous(doc).forEach(composer)).observe(doc.documentElement, { attributes: true, attributeFilter: ['class'] });
      // La double page affichée change (une feuille tournée, dans le carnet ou seule) : la poussière retombe
      const main = doc.querySelector('main.page');
      if (main) {
        const rang = () => { const pas = main.clientWidth + (parseFloat(win.getComputedStyle(main).columnGap) || 0); return pas ? Math.round(main.scrollLeft / pas) : 0; };
        let dernier = rang();
        main.addEventListener('scroll', () => { const r = rang(); if (r !== dernier) { dernier = r; effacer(doc); } }, { passive: true });
      }
    }
  }

  const tous = doc => [...doc.querySelectorAll('.schema-poussiere[data-poussiere]')].map(el => etats.get(el)).filter(Boolean);

  // Le canevas suit la taille du bloc ; le dessin complet est peint une fois (hors de la page), le masque est refait
  function dimensionner(e) {
    const win = e.doc.defaultView;
    const w = e.el.clientWidth, h = e.el.clientHeight, dpr = Math.min(2, win.devicePixelRatio || 1);
    if (!w || !h) return;
    if (w === e.w && h === e.h && dpr === e.dpr) return;
    e.w = w; e.h = h; e.dpr = dpr;
    for (const c of [e.toile, e.dessin, e.masque]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    dessiner(e);
    const pts = e.points; e.points = []; e.vus.clear(); pts.forEach(([x, y]) => poser(e, x, y));
    composer(e);
  }

  const echelle = e => e.w / e.schema.vue[2];
  function enDessin(e, ctx) {
    const k = echelle(e) * e.dpr, [vx, vy] = e.schema.vue;
    ctx.setTransform(k, 0, 0, k, -vx * k, -vy * k);
  }

  function dessiner(e) {
    const ctx = e.dessin.getContext('2d'); if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, e.dessin.width, e.dessin.height);
    enDessin(e, ctx);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const { d, c } of e.schema.chemins) {
      const cl = (c || '').split(/\s+/), reprise = cl.includes('reprise');
      // Un décalque (bandes d'un pixel) se remplit : « plein » à l'encre, « bleu » dans le bleu des tatouages
      if (cl.includes('plein') || cl.includes('bleu')) {
        const bleu = cl.includes('bleu');
        ctx.fillStyle = bleu ? '#2f7fe0' : ENCRE; ctx.globalAlpha = bleu ? .9 : .85;
        try { ctx.fill(new Path2D(d)); } catch (err) { /* chemin illisible : ignoré */ }
        continue;
      }
      ctx.strokeStyle = ENCRE; ctx.globalAlpha = reprise ? .4 : .85; ctx.lineWidth = reprise ? .55 : 1.1;
      ctx.setLineDash(cl.includes('pointille') ? [2.5, 3.5] : []);
      try { ctx.stroke(new Path2D(d)); } catch (err) { /* chemin illisible : ignoré */ }
    }
    ctx.globalAlpha = 1; ctx.setLineDash([]); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    for (const t of e.schema.textes) {
      const s = styleTexte(t.c); ctx.font = s.police;
      if ('letterSpacing' in ctx) ctx.letterSpacing = s.espace + 'px';
      // L'étoile ★ en tête : en rouge, puis le reste de la ligne à la suite (comme le <tspan class="vu"> de l'essai)
      const etoile = t.t.startsWith('★'), large = ctx.measureText(t.t).width;
      let x = t.x - (t.a === 'middle' ? large / 2 : t.a === 'end' ? large : 0);
      if (etoile) { ctx.fillStyle = styleTexte('vu').couleur; ctx.fillText('★', x, t.y); x += ctx.measureText('★').width; }
      ctx.fillStyle = s.couleur; ctx.fillText(etoile ? t.t.slice(1) : t.t, x, t.y);
    }
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  }

  // Un disque de poussière au masque (en unités du dessin, pour survivre à un changement de taille), bord adouci
  function poser(e, x, y) {
    const r = RAYON / echelle(e), cle = Math.round(x / (r / 3)) + ',' + Math.round(y / (r / 3));
    if (e.vus.has(cle)) return false;
    e.vus.add(cle); e.points.push([x, y]);
    const ctx = e.masque.getContext('2d'); if (!ctx) return true;
    enDessin(e, ctx);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.55, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    return true;
  }

  function composer(e) {
    e.prevu = false;
    const ctx = e.toile.getContext('2d'); if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, e.toile.width, e.toile.height);
    if (e.doc.documentElement.classList.contains('voir-encre')) { ctx.drawImage(e.dessin, 0, 0); return; }
    if (!e.points.length) return;
    ctx.drawImage(e.masque, 0, 0);
    ctx.globalCompositeOperation = 'source-in'; ctx.drawImage(e.dessin, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
  }
  const plusTard = e => { if (!e.prevu) { e.prevu = true; e.doc.defaultView.requestAnimationFrame(() => composer(e)); } };

  // Le passage de la traînée en (x, y), coordonnées de la fenêtre du document
  function balayer(doc, x, y) {
    doc = doc || racine.document;
    if (doc.querySelector('.schema-poussiere[data-schema]')) preparer(doc);
    for (const e of tous(doc)) {
      const b = e.el.getBoundingClientRect();
      if (x < b.left - RAYON || x > b.right + RAYON || y < b.top - RAYON || y > b.bottom + RAYON) continue;
      dimensionner(e);
      if (!e.w) continue;
      const k = echelle(e), [vx, vy] = e.schema.vue;
      if (poser(e, (x - b.left) / k + vx, (y - b.top) / k + vy)) plusTard(e);
    }
  }

  // Tout redevient vide
  function effacer(doc) {
    doc = doc || racine.document;
    for (const e of tous(doc)) {
      e.points = []; e.vus.clear();
      const ctx = e.masque.getContext('2d');
      if (ctx) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, e.masque.width, e.masque.height); }
      composer(e);
    }
  }

  racine.HarmoniaPoussiere = { preparer, balayer, effacer };
})(window);
