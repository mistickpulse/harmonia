/* Les figures tracées au doigt ou à la souris sur une grille 3×3 invisible (points 1 à 9, ligne par ligne).
   Règles du déverrouillage Android : chaque point ne sert qu'une fois ; un point survolé entre deux autres est pris.
   La grille se pose sur la figure elle-même (son encombrement), pas sur la page : on peut la tracer n'importe où,
   petite ou grande. Une figure doit donc toucher les trois lignes et les trois colonnes ; un trait, un gribouillis
   ou un défilement (moins de 40 px dans un sens) ne comptent pas.
   Aucun preventDefault, aucun touch-action : le défilement reste intact. Au doigt, le navigateur envoie pointercancel
   dès qu'il défile : la figure est alors suivie par les événements tactiles (passifs) jusqu'au doigt levé.
   Module UMD : window.HarmoniaTrace dans le navigateur, module.exports dans Node. */
(function (racine, fabrique) {
  const m = fabrique();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else racine.HarmoniaTrace = m;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  const RAYON = 0.35;           // un point est pris à moins de 35 % de la taille d'une case de son centre
  const ENCOMBREMENT = 40;      // une figure fait au moins 40 px de large et de haut
  const MINIMUM = 5;            // une figure compte à partir de 5 points

  // La figure, ramenée à sa grille : les points extrêmes de la figure tombent sur les colonnes et lignes extrêmes
  function pointsDuTrace(chemin, cadre) {
    if (!chemin || !chemin.length) return [];
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of chemin) { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }
    if (cadre && (x1 < cadre.left || y1 < cadre.top || x0 > cadre.left + cadre.width || y0 > cadre.top + cadre.height)) return [];
    const w = x1 - x0, h = y1 - y0;
    if (w < ENCOMBREMENT || h < ENCOMBREMENT) return [];
    // les centres des cases extrêmes sont sur les bords de la figure : chaque case fait la moitié de la figure
    return pointsDansGrille(chemin, { left: x0 - w / 4, top: y0 - h / 4, width: w * 1.5, height: h * 1.5 });
  }

  // Les points pris sur une grille donnée (cadre découpé en 3×3 cases)
  function pointsDansGrille(chemin, cadre) {
    const pris = [];
    if (!chemin || !chemin.length || !cadre || !(cadre.width > 0) || !(cadre.height > 0)) return pris;
    const cw = cadre.width / 3, ch = cadre.height / 3;
    const prendre = n => {
      if (pris.includes(n)) return;
      const a = pris[pris.length - 1];
      if (a) {   // le point du milieu, s'il est aligné entre les deux et pas encore pris
        const ra = Math.floor((a - 1) / 3), ca = (a - 1) % 3, rb = Math.floor((n - 1) / 3), cb = (n - 1) % 3;
        if ((ra + rb) % 2 === 0 && (ca + cb) % 2 === 0) {
          const m = ((ra + rb) / 2) * 3 + (ca + cb) / 2 + 1;
          if (m !== a && m !== n && !pris.includes(m)) pris.push(m);
        }
      }
      pris.push(n);
    };
    const examiner = (x, y) => {
      const u = (x - cadre.left) / cw, v = (y - cadre.top) / ch;      // en cases
      const c = Math.floor(u), r = Math.floor(v);
      if (c < 0 || c > 2 || r < 0 || r > 2) return;
      const du = u - (c + .5), dv = v - (r + .5);
      if (du * du + dv * dv <= RAYON * RAYON) prendre(r * 3 + c + 1);
    };
    // Entre deux échantillons, on avance par petits pas : un geste rapide ne saute aucun point
    examiner(chemin[0].x, chemin[0].y);
    for (let i = 1; i < chemin.length; i++) {
      const a = chemin[i - 1], b = chemin[i];
      const pas = Math.max(1, Math.ceil(Math.max(Math.abs(b.x - a.x) / cw, Math.abs(b.y - a.y) / ch) / 0.1));
      for (let k = 1; k <= pas; k++) examiner(a.x + (b.x - a.x) * k / pas, a.y + (b.y - a.y) * k / pas);
    }
    return pris;
  }

  // Un tracé va du bouton (ou du doigt) enfoncé au relâchement : on trace en cliquant, alors que l'encre, elle,
  // se chauffe en frottant SANS cliquer (encre.js) ; les deux gestes ne se mélangent pas.
  // Le rappel ne vient que pour une figure de 5 points ou plus.
  function suivreTraces(element, rappel) {
    const doc = element.ownerDocument || element;
    let encours = null;
    const debut = e => {
      if (e.isPrimary === false || (e.button !== undefined && e.button !== 0)) return;
      const t = e.target;
      if (t && t.closest && t.closest('input, textarea, select, [contenteditable], .choix-liste')) return;
      if (encours) lacher();
      encours = { id: e.pointerId, tactile: e.pointerType === 'touch', cadre: element.getBoundingClientRect(), chemin: [{ x: e.clientX, y: e.clientY }] };
      doc.addEventListener('pointermove', bouge, true);
      doc.addEventListener('pointerup', fin, true);
      doc.addEventListener('pointercancel', annule, true);
    };
    // À la souris, glisser sélectionne du texte. Dès que le geste revient sur lui-même (un vrai dessin, pas une sélection),
    // on efface la sélection et on la suspend jusqu'au relâchement.
    const SANS_SELECTION = 'trace-en-cours';
    const suspendre = () => {
      if (encours.figure) return; encours.figure = true;
      const html = doc.documentElement; if (!html || !html.classList) return;
      if (!doc.getElementById || !doc.getElementById('style-trace')) {
        const st = doc.createElement && doc.createElement('style');
        if (st) { st.id = 'style-trace'; st.textContent = `html.${SANS_SELECTION}, html.${SANS_SELECTION} * { -webkit-user-select: none !important; user-select: none !important; }`; (doc.head || html).appendChild(st); }
      }
      html.classList.add(SANS_SELECTION);
      const sel = doc.getSelection && doc.getSelection(); if (sel) sel.removeAllRanges();
    };
    const tournant = () => {     // deux changements de sens (sur x ou sur y) d'au moins 15 px
      const c = encours.chemin; if (c.length < 3) return false;
      let tours = 0;
      for (const k of ['x', 'y']) {
        let sens = 0, depart = c[0][k];
        for (const p of c) {
          const d = p[k] - depart;
          if (Math.abs(d) < 15) continue;
          const s = Math.sign(d);
          if (sens && s !== sens) tours++;
          sens = s; depart = p[k];
        }
      }
      return tours >= 2;
    };
    const bouge = e => {
      if (!encours || encours.doigt || e.pointerId !== encours.id) return;
      encours.chemin.push({ x: e.clientX, y: e.clientY });
      if (!encours.tactile && !encours.figure && tournant()) suspendre();
      if (encours.figure) { const sel = doc.getSelection && doc.getSelection(); if (sel && !sel.isCollapsed) sel.removeAllRanges(); }
    };
    const lacher = () => {
      if (doc.documentElement && doc.documentElement.classList) doc.documentElement.classList.remove('trace-en-cours');
      doc.removeEventListener('pointermove', bouge, true); doc.removeEventListener('pointerup', fin, true); doc.removeEventListener('pointercancel', annule, true);
      doc.removeEventListener('touchmove', doigtBouge, true); doc.removeEventListener('touchend', doigtLeve, true); doc.removeEventListener('touchcancel', doigtAnnule, true);
      const t = encours; encours = null; return t;
    };
    const conclure = t => { const pts = pointsDuTrace(t.chemin, t.cadre); if (pts.length >= MINIMUM) rappel(pts); };
    // Au doigt, sur une zone qui défile, le navigateur envoie pointercancel dès qu'il commence à défiler :
    // on continue alors à suivre le même doigt par les événements tactiles (écoute passive, le défilement n'est pas gêné).
    const doigtBouge = e => {
      if (!encours) return;
      if (e.touches.length !== 1) { lacher(); return; }          // deux doigts : un zoom, pas une figure
      encours.chemin.push({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    };
    const doigtLeve = e => { if (encours && e.touches.length === 0) conclure(lacher()); };
    const doigtAnnule = () => { if (encours) lacher(); };
    const fin = e => {
      if (!encours || e.pointerId !== encours.id) return;
      encours.chemin.push({ x: e.clientX, y: e.clientY });
      conclure(lacher());
    };
    const annule = e => {
      if (!encours || e.pointerId !== encours.id) return;
      if (!encours.tactile) { lacher(); return; }
      encours.doigt = true;
      doc.removeEventListener('pointermove', bouge, true); doc.removeEventListener('pointerup', fin, true); doc.removeEventListener('pointercancel', annule, true);
      doc.addEventListener('touchmove', doigtBouge, { capture: true, passive: true });
      doc.addEventListener('touchend', doigtLeve, { capture: true, passive: true });
      doc.addEventListener('touchcancel', doigtAnnule, { capture: true, passive: true });
    };
    element.addEventListener('pointerdown', debut);
    return () => { element.removeEventListener('pointerdown', debut); if (encours) lacher(); };
  }

  return { pointsDuTrace, pointsDansGrille, suivreTraces, MINIMUM };
});
