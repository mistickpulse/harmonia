/* Les pages volantes : des doubles pages glissées entre les rubriques, sans onglet ni ligne au sommaire.
   On ne les atteint qu'en tournant les pages. Chacune est placée après une rubrique (apres) ; deux volantes après
   la même rubrique se suivent dans l'ordre de la liste ; une volante dont la rubrique n'existe pas va à la fin.
   Module UMD : window.HarmoniaVolantes dans le navigateur, module.exports dans Node. */
(function (racine, fabrique) {
  const m = fabrique();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else racine.HarmoniaVolantes = m;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  const VOLANTES = [
    { page: 'qui-tient.html', apres: 'fil.html' },       // V1 : « Qui tient Gravathor » (caché, poussière) et les factions face au Chant
    { page: 'carte.html', apres: 'calendrier.html' },    // V2 : la carte du monde en croquis, sur les deux pages
    { page: 'esquisse.html', apres: 'histoire.html' },
    { page: 'armorial.html', apres: 'financement.html' }, // V5 : l'armorial des clans et Aelys, ce qu'on en dit
    { page: 'cuve.html', apres: 'prochaine.html' },      // V3 : la coupe d'une cuve, sur les deux pages
    { page: 'eau.html', apres: 'monde.html' },           // V4 : où va l'eau de Gravathor et Karak-Durn
    { page: 'transcendance.html', apres: 'progression.html' }, // V6 : la Transcendance et le Chant des Cieux selon les peuples
    { page: 'legende.html', apres: 'priere.html' }        // V7 : une légende naine (le Marteau des Étoiles), à la fin du carnet
  ];

  const enRubrique = v => ({ destination: 'Le carnet', page: v.page, sansOnglet: true, cachee: true });

  // prets : les rubriques du sommaire, dans l'ordre ; renvoie l'ordre de lecture avec les volantes glissées
  function ordreDeLecture(prets, volantes) {
    const ordre = [];
    for (const r of prets) {
      ordre.push(r);
      for (const v of volantes) if (v.apres === r.page) ordre.push(enRubrique(v));
    }
    for (const v of volantes) if (!prets.some(r => r.page === v.apres)) ordre.push(enRubrique(v));
    return ordre;
  }

  return { VOLANTES, ordreDeLecture };
});
