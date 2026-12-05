/* Un calque posé sur une page du carnet (venu de la table à calques) : les calculs, sans rien toucher à la page.
   - cadre : où mettre la feuille de calque sur une page (en unités de la page, 440 × 786), pour qu'elle y tienne en grand,
     droite ou tournée d'un quart de tour (le dessin du calque est en 1600 × 1066, en paysage) ;
   - versPage / numero : passer d'un numéro de page de tout le carnet (le folio, 1 = l'accueil à gauche) à
     { rang de la rubrique dans l'ordre de lecture, double page i, côté 0 = gauche / 1 = droite }, et l'inverse.
     doubles : le nombre de doubles pages de chaque rubrique, dans l'ordre de lecture (l'accueil compte pour une).
   Module UMD : window.HarmoniaCalquePage dans le navigateur, module.exports dans Node. */
(function (racine, fabrique) {
  const m = fabrique();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else racine.HarmoniaCalquePage = m;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  const PAGE = { l: 440, h: 786 }, RAPPORT = 1600 / 1066, MARGE = 14;

  function cadre(tour, page = PAGE, rapport = RAPPORT, marge = MARGE) {
    const L = page.l - 2 * marge, H = page.h - 2 * marge;
    // tourné d'un quart de tour, la feuille (l × h) occupe h en largeur et l en hauteur
    const l = (tour % 2) ? Math.min(H, L * rapport) : Math.min(L, H * rapport), h = l / rapport;
    // empreinte : le rectangle qu'elle couvre une fois tournée (c'est lui qu'on décale, son coin reste sur la page)
    const el = (tour % 2) ? h : l, eh = (tour % 2) ? l : h;
    return { left: (page.l - l) / 2, top: (page.h - h) / 2, width: l, height: h,
      empreinte: { left: (page.l - el) / 2, top: (page.h - eh) / 2, width: el, height: eh } };
  }

  const total = doubles => 2 * doubles.reduce((a, n) => a + n, 0);

  function versPage(k, doubles) {
    const t = total(doubles); if (!t) return null;
    k = Math.max(1, Math.min(t, Math.round(+k) || 1));
    let d = Math.floor((k - 1) / 2);
    for (let rang = 0; rang < doubles.length; rang++) {
      if (d < doubles[rang]) return { rang, i: d, cote: (k - 1) % 2, k };
      d -= doubles[rang];
    }
    return null;
  }

  function numero(rang, i, cote, doubles) {
    let avant = 0; for (let j = 0; j < rang; j++) avant += doubles[j];
    return 2 * (avant + i) + 1 + (cote ? 1 : 0);
  }

  return { PAGE, cadre, versPage, numero, total };
});
