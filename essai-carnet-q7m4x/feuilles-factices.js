/* Les feuilles factices : pendant un saut de pages, les feuilles qui tournent ne copient plus les vraies pages ;
   elles portent un faux contenu, une page de carnet griffonnée (titre, lignes d'écriture, croquis, note bleue,
   tache d'encre, trait de marge), sans aucun vrai texte : à la vitesse d'un tour de page, on croit à une page remplie.
   motif(n) renvoie une URL data:image/svg+xml (une page de 378 × 688, fond transparent : le papier est déjà là),
   prête pour un background-image. Six motifs ; n pair et n impair donnent deux pages différentes (recto et verso).
   Chaque motif est tiré d'une graine fixe, fabriqué une seule fois, puis gardé en cache (une dizaine de Ko).
   Module UMD : window.HarmoniaFeuillesFactices dans le navigateur, module.exports dans Node. */
(function (racine, fabrique) {
  const m = fabrique();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else racine.HarmoniaFeuillesFactices = m;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  const L = 378, H = 688, MARGE = 30, ENCRE = '#3b3128', BLEU = '#24425a', NOMBRE = 6;

  // Un tirage reproductible (même graine, même page)
  const hasard = graine => { let g = graine * 7919 + 13; return () => { g = (g * 16807) % 2147483647; return (g - 1) / 2147483646; }; };
  const e = v => Math.round(v);

  // Un mot griffonné : des bosses d'écriture cursive (comme des « n » et des « m » liés), de hauteurs variées,
  // avec parfois une hampe plus haute (un « l », un « d »), sur la ligne de base y
  function mot(alea, x, y, l, haut) {
    const n = Math.max(2, Math.round(l / 4.5)), pas = l / n;
    let d = `M${e(x)} ${e(y)}`;
    for (let i = 0; i < n; i++) {
      const h = alea() < .14 ? haut * 2.1 : haut * (.55 + alea() * .6);
      d += `q${e(pas * (.2 + alea() * .3))} ${e(-h)} ${e(pas)} 0`;
    }
    return d;
  }
  // Une ligne d'écriture, de x0 à x1, en mots séparés
  function ligne(alea, x0, x1, y, haut) {
    let d = '', x = x0;
    while (x < x1 - 12) {
      const l = Math.min(x1 - x, 14 + alea() * 34);
      d += mot(alea, x, y + (alea() - .5) * 1.5, l, haut);
      x += l + 5 + alea() * 5;
    }
    return d;
  }
  // Un paragraphe : des lignes pleines, la dernière plus courte, un alinéa parfois
  function paragraphe(alea, y, nb, x0, x1, interligne, haut) {
    let d = '';
    for (let i = 0; i < nb; i++) {
      const debut = i === 0 && alea() < .5 ? x0 + 14 : x0;
      const fin = i === nb - 1 ? x0 + (x1 - x0) * (.3 + alea() * .5) : x1 - alea() * 14;
      d += ligne(alea, debut, fin, y + i * interligne, haut);
    }
    return d;
  }

  // Les petits croquis : un rouage, un cercle de construction, une montagne
  function rouage(cx, cy, r) {
    let d = `M${e(cx + r * .45)} ${e(cy)}a${e(r * .45)} ${e(r * .45)} 0 1 0 ${e(-r * .9)} 0a${e(r * .45)} ${e(r * .45)} 0 1 0 ${e(r * .9)} 0`;
    const dents = 10;
    for (let k = 0; k <= dents; k++) {
      const a0 = k / dents * Math.PI * 2, a1 = a0 + Math.PI / dents * .5, a2 = a0 + Math.PI / dents, a3 = a0 + Math.PI / dents * 1.5;
      const p = (a, rr) => `${e(cx + rr * Math.cos(a))} ${e(cy + rr * Math.sin(a))}`;
      d += (k ? 'L' : 'M') + p(a0, r * .8) + 'L' + p(a1, r) + 'L' + p(a2, r) + 'L' + p(a3, r * .8);
    }
    return d;
  }
  const cercle = (cx, cy, r) => `M${e(cx + r)} ${e(cy)}a${e(r)} ${e(r)} 0 1 0 ${e(-2 * r)} 0a${e(r)} ${e(r)} 0 1 0 ${e(2 * r)} 0M${e(cx - r - 6)} ${e(cy)}h${e(2 * r + 12)}M${e(cx)} ${e(cy - r - 6)}v${e(2 * r + 12)}`;
  const montagne = (x, y, l) => `M${e(x)} ${e(y)}l${e(l * .22)} ${e(-l * .3)}l${e(l * .12)} ${e(l * .12)}l${e(l * .2)} ${e(-l * .34)}l${e(l * .26)} ${e(l * .4)}l${e(l * .1)} ${e(-l * .08)}l${e(l * .1)} ${e(l * .2)}M${e(x + l * .54)} ${e(y - l * .52)}l${e(-l * .06)} ${e(l * .14)}l${e(l * .08)} ${e(-l * .02)}`;
  // Une tache d'encre : une forme ronde et bosselée, et une goutte
  function tache(alea, cx, cy, r) {
    let d = '';
    for (let k = 0; k <= 12; k++) { const a = k / 12 * Math.PI * 2, rr = r * (.75 + alea() * .5); d += (k ? 'L' : 'M') + e(cx + rr * Math.cos(a)) + ' ' + e(cy + rr * Math.sin(a)); }
    const gx = cx + r * 1.7, gy = cy + r * .6;
    return d + `ZM${e(gx + 2)} ${e(gy)}a2 2 0 1 0 -4 0a2 2 0 1 0 4 0Z`;
  }

  // Ce que porte chaque motif (en plus du titre et des lignes)
  const PLANS = [
    { croquis: 'rouage', note: true },
    { marge: true, tache: true },
    { croquis: 'montagne', note: true },
    { croquis: 'cercle', marge: true },
    { note: true, tache: true },
    { croquis: 'rouage', marge: true, note: true }
  ];

  function fabriquer(i) {
    const alea = hasard(i + 1), plan = PLANS[i % PLANS.length];
    const x0 = MARGE + (plan.marge ? 14 : 0), x1 = L - MARGE;
    // Le titre : quelques mots plus hauts, à l'encre plus appuyée
    const titre = ligne(alea, x0, x0 + 120 + alea() * 110, 54, 9);
    // Le croquis prend un coin, l'écriture le contourne
    const cro = plan.croquis, coin = alea() < .5 ? 'droite' : 'gauche', yc = 150 + alea() * 220, tc = 70;
    let ecriture = '', y = 92;
    const basEcriture = plan.note ? H - 175 : H - 70;   // la note bleue a sa place en bas
    while (y < basEcriture) {
      const nb = 2 + Math.floor(alea() * 4), interligne = 21;
      for (let k = 0; k < nb && y < basEcriture; k++, y += interligne) {
        const gene = cro && y > yc - tc / 2 - 14 && y < yc + tc / 2 + 18;
        const a = gene && coin === 'gauche' ? x0 + tc + 18 : x0, b = gene && coin === 'droite' ? x1 - tc - 18 : x1;
        const fin = k === nb - 1 ? a + (b - a) * (.3 + alea() * .55) : b - alea() * 12;
        ecriture += ligne(alea, k === 0 && alea() < .4 ? a + 14 : a, fin, y, 5);
      }
      y += 12 + alea() * 14;   // l'espace entre deux paragraphes
    }
    const xc = coin === 'gauche' ? x0 + tc / 2 : x1 - tc / 2;
    const dessin = cro === 'rouage' ? rouage(xc, yc, tc / 2.2) : cro === 'cercle' ? cercle(xc, yc, tc / 3) : cro === 'montagne' ? montagne(xc - tc / 2, yc + tc / 4, tc) : '';
    // La note bleue, penchée, dans le bas de la page
    let note = '';
    if (plan.note) {
      const yn = H - 135 + alea() * 30, xn = x0 + 40 + alea() * 90;
      note = `<g transform="rotate(-4 ${e(xn)} ${e(yn)})">` +
        `<path d="${paragraphe(alea, yn, 3, xn, xn + 170, 15, 4)}" fill="none" stroke="${BLEU}" stroke-width="1.1" stroke-opacity=".8" stroke-linecap="round"/></g>`;
    }
    const marge = plan.marge ? `<path d="M${MARGE + 4} 30V${H - 30}" stroke="#8a1c1c" stroke-opacity=".35" stroke-width=".8"/>` : '';
    const goutte = plan.tache ? `<path d="${tache(alea, x1 - 40 - alea() * 180, 110 + alea() * (H - 260), 7 + alea() * 5)}" fill="${ENCRE}" fill-opacity=".55"/>` : '';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L} ${H}" width="${L}" height="${H}">` + marge +
      `<path d="${titre}" fill="none" stroke="${ENCRE}" stroke-width="1.8" stroke-opacity=".85" stroke-linecap="round"/>` +
      `<path d="${ecriture}" fill="none" stroke="${ENCRE}" stroke-width="1" stroke-opacity=".7" stroke-linecap="round"/>` +
      (dessin ? `<path d="${dessin}" fill="none" stroke="${ENCRE}" stroke-width="1.1" stroke-opacity=".75" stroke-linecap="round" stroke-linejoin="round"/>` : '') +
      note + goutte + '</svg>';
    return 'data:image/svg+xml,' + svg.replace(/%/g, '%25').replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E').replace(/"/g, "'");
  }

  const cache = [];
  // n : n'importe quel entier (un numéro de feuille, de face…) ; deux n qui se suivent donnent deux pages différentes
  function motif(n) {
    const i = ((Math.floor(+n || 0) % NOMBRE) + NOMBRE) % NOMBRE;
    return cache[i] || (cache[i] = fabriquer(i));
  }

  return { motif, NOMBRE };
});
