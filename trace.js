/* Les figures tracées au doigt ou à la souris sur une grille 3×3 invisible (points 1 à 9, ligne par ligne).
   Règles du déverrouillage Android : chaque point ne sert qu'une fois ; un point survolé entre deux autres est pris.
   Aucun preventDefault, aucun touch-action : le défilement reste intact. Au doigt, le navigateur envoie pointercancel
   dès qu'il défile : la figure est alors suivie par les événements tactiles (passifs) jusqu'au doigt levé.
   Module UMD : window.HarmoniaTrace dans le navigateur, module.exports dans Node. */
(function (racine, fabrique) {
  const m = fabrique();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else racine.HarmoniaTrace = m;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  const RAYON = 0.3;            // un point est pris à moins de 30 % de la taille d'une case de son centre
  const MINIMUM = 5;            // une figure compte à partir de 5 points

  function pointsDuTrace(chemin, cadre) {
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

  // Un tracé va du doigt posé au doigt levé. Le rappel ne vient que pour une figure de 5 points ou plus.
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
    const bouge = e => { if (encours && !encours.doigt && e.pointerId === encours.id) encours.chemin.push({ x: e.clientX, y: e.clientY }); };
    const lacher = () => {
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

  return { pointsDuTrace, suivreTraces, MINIMUM };
});
