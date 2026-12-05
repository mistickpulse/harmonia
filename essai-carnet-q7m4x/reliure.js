/* La reliure : chaque marque-page de rubrique porte une rune gravée (un dessin propre au carnet, pas une lettre).
   Les marque-pages touchés sont retenus ; après une pause, la suite peut ouvrir un sceau (sceaux-lecteur.js).
   Module UMD : window.HarmoniaReliure dans le navigateur, module.exports dans Node. */
(function (racine, fabrique) {
  const m = fabrique();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else racine.HarmoniaReliure = m;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  const MINIMUM = 4, PAUSE = 1500, GARDE = 8;
  const graver = d => `<svg class="rune" viewBox="0 0 12 16" width="12" height="16" aria-hidden="true" focusable="false"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // Une rune par rubrique (identifiant = nom du fichier sans .html), pas par rang : réordonner les onglets ne casse rien
  const TRAITS = {
    seance: 'M6 1V15M6 4L10 1M6 8L10 5',
    fil: 'M6 1V15M6 5L2 2M6 5L10 2',
    calendrier: 'M3 1V15M9 1V15M3 5L9 11',
    prochaine: 'M6 1V15M2 8L6 4L10 8',
    monde: 'M6 1L10 8L6 15L2 8Z',
    histoire: 'M3 1V15M3 3L9 7L3 11',
    financement: 'M6 1V15M2 4L10 12',
    videotheque: 'M2 1L6 8L10 1M6 8V15',
    progression: 'M6 15V1M6 1L2 5M6 7L10 11',
    handouts: 'M3 1V15M3 1L9 5L3 9M3 9L9 15',
    priere: 'M6 1V15M2 6H10M3 12H9'
  };
  const RUNES = Object.fromEntries(Object.entries(TRAITS).map(([k, d]) => [k, graver(d)]));

  // La série de touches qui précède « maintenant » : les touches espacées de moins de PAUSE, les 8 dernières au plus.
  // Elle compte si elle a 4 touches ou plus et si la dernière date d'au moins PAUSE.
  function suite(historique, maintenant) {
    if (!historique || !historique.length) return null;
    const dernier = historique[historique.length - 1];
    if (maintenant - dernier.t < PAUSE) return null;
    let debut = historique.length - 1;
    while (debut > 0 && historique[debut].t - historique[debut - 1].t < PAUSE) debut--;
    const serie = historique.slice(debut).slice(-GARDE);
    if (serie.length < MINIMUM) return null;
    return 'runes:' + serie.map(h => h.rubrique).join('-');
  }

  return { RUNES, suite, MINIMUM, PAUSE, GARDE };
});
