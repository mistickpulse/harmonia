/* Les ornements du carnet, dessinés à l'encre et à l'or : fleurons, étoiles, rosaces, frises brodées (points et tirets), empreinte.
   Ce ne sont que des dessins : aucun texte lisible. Module UMD : window.HarmoniaOrnements dans le navigateur, module.exports dans Node. */
(function (racine, fabrique) {
  const m = fabrique();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else racine.HarmoniaOrnements = m;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  const OR = '#b8862f', OR_CLAIR = '#e2bd6a', ENCRE = '#2f2114';
  const r2 = n => Math.round(n * 100) / 100;
  const entier = (n, min, max, nom) => {
    if (!Number.isInteger(n) || n < min || n > max) throw new RangeError(`${nom} : un entier de ${min} à ${max}`);
  };
  // Des points serrés au centre (1 à 4), toujours disposés pareil : on les compte d'un coup d'œil
  const POSITIONS = { 1: [[0, 0]], 2: [[-1, 0], [1, 0]], 3: [[0, -1], [-.95, .65], [.95, .65]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]] };

  // Fleuron : des pétales dorés en rosace, le cœur porte des points d'encre
  function svgFleuron(petales, coeur) {
    entier(petales, 1, 9, 'pétales'); entier(coeur, 0, 4, 'points du cœur');   // 0 : un cœur vide (fleur de décor)
    let s = `<svg class="orn-fleuron" viewBox="-24 -24 48 48" width="48" height="48" aria-hidden="true" focusable="false">`;
    for (let i = 0; i < petales; i++) {
      const a = r2(i * 360 / petales - 90);
      s += `<path class="petale" d="M0 -6 C6 -9 6 -18 0 -22 C-6 -18 -6 -9 0 -6 Z" transform="rotate(${a + 90})" fill="${OR}" stroke="${ENCRE}" stroke-width=".9" stroke-opacity=".7"/>`;
    }
    s += `<circle r="6.4" fill="${OR_CLAIR}" stroke="${ENCRE}" stroke-width=".9" stroke-opacity=".7"/>`;
    for (const [x, y] of (POSITIONS[coeur] || [])) s += `<circle class="point" cx="${r2(x * 2.6)}" cy="${r2(y * 2.6)}" r="1.25" fill="${ENCRE}"/>`;
    return s + '</svg>';
  }

  // Étoile dorée : des branches fines ; 1 branche = un rayon, 2 = un trait. Les points dorés sont toujours posés
  // juste au-dessus de l'étoile, en rang centré (même place pour toutes les étoiles).
  function svgEtoile(branches, point) {
    entier(branches, 1, 9, 'branches'); entier(point, 0, 4, 'points');   // 0 : une étoile de décor
    let s = `<svg class="orn-etoile" viewBox="-14 -22 28 36" width="28" height="36" aria-hidden="true" focusable="false">`;
    for (let i = 0; i < branches; i++) {
      const a = branches === 2 ? i * 180 - 90 + 35 : i * 360 / branches - 90;
      const d = branches === 1 ? 'M-1.2 6 L0 -13 L1.2 6 Z' : 'M-1.5 0 L0 -12 L1.5 0 Z';
      s += `<path class="branche" d="${d}" transform="rotate(${r2(a + 90)})" fill="${OR}" stroke="${OR}" stroke-width=".5" stroke-linejoin="round"/>`;
    }
    if (branches > 2) s += `<circle r="2" fill="${OR_CLAIR}"/>`;
    for (let i = 0; i < point; i++) s += `<circle class="point" cx="${r2((i - (point - 1) / 2) * 4)}" cy="-18" r="1.3" fill="${OR}"/>`;
    return s + '</svg>';
  }

  // Frise brodée : « . » et « - », espace entre deux lettres, « / » entre deux mots. Points et tirets cousus au fil d'or.
  function svgMorse(code, { vertical = false, couleur = 'currentColor' } = {}) {
    if (typeof code !== 'string' || !code.trim() || /[^.\- /]/.test(code)) throw new SyntaxError('frise : seulement . - espace et /');
    const morceaux = []; let x = 4;
    const signes = code.trim().replace(/\s*\/\s*/g, '/').replace(/ +/g, ' ');
    for (const c of signes) {
      if (c === '.') { morceaux.push(`<circle class="m-point" cx="${x + 1.6}" cy="5" r="1.6"/>`); x += 3.2 + 3; }
      else if (c === '-') { morceaux.push(`<rect class="m-tiret" x="${x}" y="3.5" width="9" height="3" rx="1.5"/>`); x += 9 + 3; }
      else if (c === ' ') x += 6;
      else x += 12;
    }
    const L = x + 1;
    // le fil qui court sous la broderie, en pointillé
    const fil = `<path d="M1 5 H${L - 1}" stroke="${couleur}" stroke-opacity=".35" stroke-width=".6" stroke-dasharray="1.2 2.2"/>`;
    const corps = `<g fill="${couleur}" stroke="rgba(0,0,0,.35)" stroke-width=".4">${morceaux.join('')}</g>`;
    if (vertical) return `<svg class="orn-morse" viewBox="0 0 10 ${L}" width="10" height="${L}" aria-hidden="true" focusable="false"><g transform="translate(10 0) rotate(90)">${fil}${corps}</g></svg>`;
    return `<svg class="orn-morse" viewBox="0 0 ${L} 10" width="${L}" height="10" aria-hidden="true" focusable="false">${fil}${corps}</svg>`;
  }

  // Empreinte de pouce : une tache d'usure aux sillons en volute (toujours la même)
  function svgEmpreinte() {
    let s = `<svg class="orn-empreinte" viewBox="-30 -38 60 76" width="60" height="76" aria-hidden="true" focusable="false"><g fill="none" stroke="#6a4f33" stroke-linecap="round">`;
    for (let k = 0; k < 9; k++) {
      const rx = 4 + k * 2.9, ry = 5.5 + k * 3.7, ouv = .5 + k * .09;   // chaque sillon s'ouvre un peu en bas
      const a0 = Math.PI / 2 + ouv, a1 = Math.PI * 2.5 - ouv;
      const pt = a => `${r2(Math.cos(a) * rx + Math.sin(k * 1.7) * .8)} ${r2(Math.sin(a) * ry)}`;
      s += `<path d="M${pt(a0)} A${r2(rx)} ${r2(ry)} 0 1 1 ${pt(a1)}" stroke-width="${r2(1.5 - k * .06)}" stroke-opacity="${r2(.3 - k * .018)}"/>`;
    }
    return s + '</g></svg>';
  }

  // Un petit générateur pseudo-aléatoire, toujours le même pour une même graine : l'encadré ne bouge pas d'une visite à l'autre
  const alea = graine => () => { graine = (graine * 1664525 + 1013904223) >>> 0; return graine / 4294967296; };

  // Une fleur dessinée en place (dans un encadré) : même dessin que le fleuron, à l'échelle voulue
  function fleurEn(x, y, taille, petales, coeur, classe) {
    const k = r2(taille / 48);
    // en petit, le cœur et ses points sont grossis pour rester comptables à la loupe
    const corps = svgFleuron(petales, coeur).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')
      .replace('r="6.4"', 'r="8.2"').replace(/r="1\.25"/g, 'r="2.2"').replace(/c([xy])="(-?[\d.]+)"/g, (m, a, v) => `c${a}="${r2(parseFloat(v) * 1.45)}"`);
    return `<g class="${classe}" transform="translate(${r2(x)} ${r2(y)}) scale(${k})">${corps}</g>`;
  }

  // Encadré calligraphique : un double filet, des volutes aux coins et une guirlande de petites fleurs toutes pareilles,
  // au cœur vide. Les fleurs-clés (pétales, points du cœur) s'y noient : seul leur cœur pointé les distingue.
  // cles : [[pétales, points], …] ; graine : fixe le dessin (pétales des fleurs de décor, place des fleurs-clés).
  // rosaces : un symbole écrit dans la guirlande, lu dans le sens des aiguilles d'une montre depuis le coin en haut à gauche
  // (seules les rosaces à une perle comptent ; des rosaces de décor aux perles variées s'y mêlent).
  function svgEncadre(largeur, hauteur, { cles = [], graine = 1, taille = 13, pas = 16, rosaces = [], style = 'fleurs', motif = 'losanges' } = {}) {
    if (!(largeur > 40) || !(hauteur > 30)) throw new RangeError('encadré : trop petit');
    if (style === 'pixel') return encadrePixels(largeur, hauteur, { graine, rosaces, motif });
    cles.forEach(([p, c]) => { entier(p, 1, 9, 'pétales'); entier(c, 1, 4, 'points du cœur'); });
    const W = r2(largeur), H = r2(hauteur), m = taille / 2 + 2, rnd = alea(graine);
    let s = `<svg class="orn-encadre" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" focusable="false">`
      + `<rect x="${m}" y="${m}" width="${r2(W - 2 * m)}" height="${r2(H - 2 * m)}" rx="3" fill="none" stroke="${OR}" stroke-width="1" stroke-opacity=".8"/>`
      + `<rect x="${m + 3.5}" y="${m + 3.5}" width="${r2(W - 2 * m - 7)}" height="${r2(H - 2 * m - 7)}" rx="2" fill="none" stroke="${ENCRE}" stroke-width=".5" stroke-opacity=".35"/>`;
    // des volutes aux quatre coins
    const volute = `<path d="M0 0 c 8 -2 12 4 8 8 c -3 3 -7 0 -5 -3 c 1 -2 4 -1 3 1" fill="none" stroke="${OR}" stroke-width="1" stroke-linecap="round"/>`;
    [[m, m, 0], [W - m, m, 90], [W - m, H - m, 180], [m, H - m, 270]].forEach(([x, y, a]) => { s += `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${a}) translate(3 3)">${volute}</g>`; });
    // les places des fleurs, le long du cadre (sans les coins)
    const places = [];
    const cote = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.floor(L / pas)); for (let i = 1; i < n; i++) places.push([x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n]); };
    cote(m, m, W - m, m); cote(W - m, m, W - m, H - m); cote(W - m, H - m, m, H - m); cote(m, H - m, m, m);
    if (places.length < cles.length) throw new RangeError('encadré : pas assez de place pour les fleurs-clés');
    // les fleurs-clés prennent des places tirées au sort (toujours les mêmes pour une graine), bien réparties
    rosaces.forEach(p => entier(p, 1, 9, 'point'));
    const decorR = Math.ceil(rosaces.length / 2);
    if (places.length < cles.length + rosaces.length + decorR) throw new RangeError('encadré : pas assez de place');
    const ordre = places.map((_, i) => i).sort(() => rnd() - .5);
    const cle = new Map(ordre.slice(0, cles.length).map((i, k) => [i, cles[k]]));
    // les rosaces du symbole, dans l'ordre du tour ; quelques rosaces de décor mêlées
    const rplaces = ordre.slice(cles.length, cles.length + rosaces.length + decorR).sort((a, b) => a - b);
    const decorIdx = new Set(rplaces.slice().sort(() => rnd() - .5).slice(0, decorR));
    const rosace = new Map(); let k = 0;
    rplaces.forEach(i => { rosace.set(i, decorIdx.has(i) ? { decor: perlesVariees(rnd) } : { point: rosaces[k++] }); });
    places.forEach(([x, y], i) => {
      if (cle.has(i)) { const [p, c] = cle.get(i); s += fleurEn(x, y, taille, p, c, 'fleur fleur-cle'); }
      else if (rosace.has(i)) { const r = rosace.get(i); s += rosaceEn(x, y, taille, r.decor || [r.point], r.decor ? 'rosace-tour rosace-decor' : 'rosace-tour'); }
      else s += fleurEn(x, y, taille, 4 + Math.floor(rnd() * 5), 0, 'fleur');
    });
    return s + '</svg>';
  }

  // Tour de bloc en pixels : une bande continue de blocs 3×3 qui dessine un motif tout autour (zigzag, créneaux) ; le
  // symbole y est éparpillé sous forme de pixels d'encre brune parmi l'or, à lire dans le sens des aiguilles d'une montre
  // depuis le coin en haut à gauche (un pixel d'encre = un point de la grille, sa place dans le bloc).
  // Tour de bloc en pixels, sur deux rangées de blocs 3×3 : une bande de 6 pixels d'épaisseur qui dessine un motif tout
  // autour. Le motif est décrit « en bande » : u court le long du tour (sens des aiguilles d'une montre), v va du bord
  // extérieur (0) vers l'intérieur (5). Le symbole y est éparpillé : ce sont les blocs à UN SEUL pixel plein, lus dans le
  // sens des aiguilles d'une montre depuis le coin en haut à gauche (à chaque pas du tour : le bloc extérieur, puis
  // l'intérieur). Le pixel est placé tel qu'on le voit à l'écran (1 = en haut à gauche du bloc). Le décor n'a jamais
  // un seul pixel dans un bloc.
  const MOTIFS = {
    losanges: (u, v) => { const d = Math.abs((u % 10) - 5); return v === d || v === 5 - d; },
    tresse: (u, v) => { const a = Math.round(2.5 + 2.5 * Math.sin(u * Math.PI / 6)); return v === a || v === 5 - a; },
    creneau: (u, v) => v === 0 || v === 5 || ((u % 8) < 4 ? v === 2 : v === 3) || (u % 4 === 0 && (v === 2 || v === 3)),
    meandre: (u, v) => {
      const m = ['######..', '.....#..', '.###.#..', '.#...#..', '.#####..', '........'];
      return m[v][u % 8] === '#';
    },
  };
  function encadrePixels(largeur, hauteur, { graine = 1, rosaces = [], px = 3.2, ecart = 1.2, motif = 'losanges' } = {}) {
    rosaces.forEach(p => entier(p, 1, 9, 'point'));
    const W = r2(largeur), H = r2(hauteur), bloc = px * 3, pas = bloc + ecart, rnd = alea(graine);
    const nx = Math.floor((W + ecart) / pas), ny = Math.floor((H + ecart) / pas);
    if (nx < 5 || ny < 5) throw new RangeError('tour de bloc : trop petit');
    const dx = (W - (nx * pas - ecart)) / 2, dy = (H - (ny * pas - ecart)) / 2;
    const f = MOTIFS[motif] || MOTIFS.losanges;
    // les blocs, dans l'ordre de lecture ; chacun sait comment passer de la bande (u, v) à l'écran
    const blocs = [];   // { x, y, k (pas le long du tour), r (rangée 0 = extérieur), cote }
    let k = 0;
    for (let i = 0; i < nx; i++, k++) for (const r of [0, 1]) blocs.push({ x: dx + i * pas, y: dy + r * pas, k, r, cote: 'haut' });
    for (let j = 2; j < ny - 2; j++, k++) for (const r of [0, 1]) blocs.push({ x: dx + (nx - 1 - r) * pas, y: dy + j * pas, k, r, cote: 'droite' });
    for (let i = nx - 1; i >= 0; i--, k++) for (const r of [0, 1]) blocs.push({ x: dx + i * pas, y: dy + (ny - 1 - r) * pas, k, r, cote: 'bas' });
    for (let j = ny - 3; j >= 2; j--, k++) for (const r of [0, 1]) blocs.push({ x: dx + r * pas, y: dy + j * pas, k, r, cote: 'gauche' });
    // pixel de bande (bu le long, bv vers l'intérieur, dans le bloc) → case à l'écran (colonne, ligne) dans le bloc
    const ecran = (cote, bu, bv) => cote === 'haut' ? [bu, bv] : cote === 'droite' ? [2 - bv, bu] : cote === 'bas' ? [2 - bu, 2 - bv] : [bv, 2 - bu];
    const decor = b => {
      const l = [];
      for (let bu = 0; bu < 3; bu++) for (let bv = 0; bv < 3; bv++) if (f(b.k * 3 + bu, b.r * 3 + bv)) { const [c, li] = ecran(b.cote, bu, bv); l.push(li * 3 + c + 1); }
      if (l.length === 1) l.push(l[0] === 5 ? 1 : 5);       // jamais un seul pixel dans un bloc de décor
      return l;
    };
    if (blocs.length < rosaces.length * 3) throw new RangeError('tour de bloc : pas assez de place');
    const choisis = blocs.map((_, i) => i).sort(() => rnd() - .5).slice(0, rosaces.length).sort((a, b) => a - b);
    const symbole = new Map(choisis.map((i, n) => [i, rosaces[n]]));
    let s = `<svg class="orn-encadre orn-encadre-pixels" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" focusable="false" shape-rendering="crispEdges">`;
    blocs.forEach((b, i) => { s += symbole.has(i) ? blocPixels(b.x, b.y, px, [symbole.get(i)], 'rosace-tour') : blocPixels(b.x, b.y, px, decor(b), 'rosace-tour rosace-decor'); });
    return s + '</svg>';
  }

  // Frontispice (page de garde, tête de chapitre) : un grand dessin calligraphié, médaillon à la lune, rayons, rinceaux,
  // losanges et un ciel d'étoiles toutes différentes. Les étoiles-clés (branches = chiffre, points dorés = place) s'y
  // cachent : ce sont les seules qui ont des points à côté d'elles.
  function svgFrontispice(largeur, hauteur, { cles = [], graine = 1, decor } = {}) {
    if (!(largeur > 120) || !(hauteur > 60)) throw new RangeError('frontispice : trop petit');
    cles.forEach(([b, p]) => { entier(b, 1, 9, 'branches'); entier(p, 1, 4, 'points'); });
    const W = r2(largeur), H = r2(hauteur), cx = W / 2, cy = H / 2, R = Math.min(H * .3, W * .16), rnd = alea(graine);
    // autant d'étoiles que la place en laisse respirer (un dessin étroit en a moins, sinon il fait brouillon)
    if (decor == null) decor = Math.max(8, Math.min(22, Math.round(W * H / 3200)));
    let s = `<svg class="orn-frontispice" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" focusable="false">`;
    const trait = (d, w = 1, o = .8, c = OR) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-opacity="${o}" stroke-linecap="round"/>`;
    // rayons autour du médaillon
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI / 12, l = (i % 2 ? .55 : .9) * Math.min(H / 2 - 4, R * 1.9);
      s += trait(`M${r2(cx + Math.cos(a) * (R + 4))} ${r2(cy + Math.sin(a) * (R + 4))} L${r2(cx + Math.cos(a) * (R + l))} ${r2(cy + Math.sin(a) * (R + l))}`, i % 2 ? .5 : .8, .5);
    }
    // médaillon et lune
    s += `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(R)}" fill="${OR_CLAIR}" fill-opacity=".25" stroke="${OR}" stroke-width="1.4"/>`
      + `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(R - 4)}" fill="none" stroke="${ENCRE}" stroke-width=".5" stroke-opacity=".4" stroke-dasharray="1.5 2"/>`
      + `<path d="M${r2(cx + R * .15)} ${r2(cy - R * .55)} A${r2(R * .55)} ${r2(R * .55)} 0 1 0 ${r2(cx + R * .15)} ${r2(cy + R * .55)} A${r2(R * .42)} ${r2(R * .42)} 0 1 1 ${r2(cx + R * .15)} ${r2(cy - R * .55)} Z" fill="${OR}" fill-opacity=".85"/>`;
    // rinceaux : de chaque côté, une grande S qui finit en volute, avec des feuilles
    for (const sens of [-1, 1]) {
      const x0 = cx + sens * (R + 10), x1 = cx + sens * (W / 2 - 14);
      const d = `M${r2(x0)} ${r2(cy)} C${r2(x0 + sens * W * .08)} ${r2(cy - H * .42)} ${r2(x0 + sens * W * .2)} ${r2(cy + H * .42)} ${r2(x1)} ${r2(cy - H * .05)}`
        + ` c${r2(sens * 6)} -10 ${r2(-sens * 14)} -14 ${r2(-sens * 14)} -3 c0 6 ${r2(sens * 8)} 6 ${r2(sens * 7)} 0`;
      s += trait(d, 1.3, .85);
      s += trait(`M${r2(x0)} ${r2(cy)} C${r2(x0 + sens * W * .1)} ${r2(cy + H * .4)} ${r2(x0 + sens * W * .22)} ${r2(cy - H * .35)} ${r2(x1 - sens * 18)} ${r2(cy + H * .25)}`, .7, .55, ENCRE);
      for (let k = 1; k <= 7; k++) {
        const t = k / 8, x = x0 + (x1 - x0) * t, y = cy + Math.sin(t * Math.PI * 2) * H * .22 * (k % 2 ? 1 : -1);
        s += `<ellipse cx="${r2(x)}" cy="${r2(y)}" rx="5" ry="2" transform="rotate(${r2((k % 2 ? 35 : -35) * sens)} ${r2(x)} ${r2(y)})" fill="${OR}" fill-opacity=".7"/>`;
      }
    }
    // des places libres pour les étoiles et les losanges, hors du médaillon, réparties dans tout le dessin
    const places = [];
    for (let essai = 0; places.length < decor + cles.length + 12 && essai < 4000; essai++) {
      const x = 14 + rnd() * (W - 28), y = 10 + rnd() * (H - 20);
      if (Math.hypot(x - cx, y - cy) < R + 14) continue;
      if (places.some(([a, b]) => Math.hypot(a - x, b - y) < 34)) continue;
      places.push([x, y]);
    }
    if (places.length < cles.length + 4) throw new RangeError('frontispice : pas assez de place pour les étoiles-clés');
    const cle = new Map(places.map((_, i) => i).sort(() => rnd() - .5).slice(0, cles.length).map((i, k) => [i, cles[k]]));
    const etoileEn = (x, y, b, p, classe) => `<g class="${classe}" transform="translate(${r2(x)} ${r2(y)}) scale(.5)">`
      + svgEtoile(b, p).replace(/^<svg[^>]*>/, '<g>').replace(/<\/svg>$/, '</g>') + '</g>';
    places.forEach(([x, y], i) => {
      if (cle.has(i)) { const [b, p] = cle.get(i); s += etoileEn(x, y, b, p, 'etoile etoile-cle'); }
      else if (i % 3 === 2) s += `<path class="losange" d="M${r2(x)} ${r2(y - 3.5)} L${r2(x + 2.4)} ${r2(y)} L${r2(x)} ${r2(y + 3.5)} L${r2(x - 2.4)} ${r2(y)} Z" fill="${OR}" fill-opacity=".75"/>`;
      else s += etoileEn(x, y, 3 + Math.floor(rnd() * 6), 0, 'etoile');
    });
    return s + '</svg>';
  }

  // Rosace à neuf perles (3×3) : une perle pleine (1 à 9, ligne par ligne) ; 0 = aucune, 10 = toutes (leurres)
  function svgRosace(perle) {
    entier(perle, 0, 10, 'perle');
    return rosaceDe(perle === 10 ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : perle ? [perle] : []);
  }
  // Une rosace aux perles pleines données (décor varié : plusieurs perles)
  const AVEC_CERCLES = false;
  function rosaceDe(pleines) {
    // sans cercle autour (essai de Fabian) : seulement les neuf perles
    let s = `<svg class="orn-rosace" viewBox="-15 -15 30 30" width="30" height="30" aria-hidden="true" focusable="false">`
      + (AVEC_CERCLES ? `<circle r="14" fill="none" stroke="${OR}" stroke-width=".8" stroke-opacity=".8"/>`
      + `<circle r="11.5" fill="none" stroke="${ENCRE}" stroke-width=".4" stroke-opacity=".35" stroke-dasharray="1 1.6"/>` : '');
    for (let i = 1; i <= 9; i++) {
      const x = ((i - 1) % 3 - 1) * 6.2, y = (Math.floor((i - 1) / 3) - 1) * 6.2, pleine = pleines.includes(i);
      s += `<circle class="${pleine ? 'perle pleine' : 'perle'}" cx="${r2(x)}" cy="${r2(y)}" r="2.1" fill="${pleine ? OR : 'none'}" stroke="${pleine ? ENCRE : OR}" stroke-width="${pleine ? .6 : .8}" stroke-opacity=".85"/>`;
    }
    return s + '</svg>';
  }
  // Des perles au hasard (de 2 à 7) : une rosace de décor qui ressemble aux autres sans en être une
  const perlesVariees = rnd => { const n = 2 + Math.floor(rnd() * 6), l = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => rnd() - .5); return l.slice(0, n); };
  const rosaceEn = (x, y, taille, pleines, classe) => `<g class="${classe}" transform="translate(${r2(x)} ${r2(y)}) scale(${r2(taille / 30)})">`
    + rosaceDe(pleines).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</g>';

  // Frise de rosaces : le symbole (une perle pleine par rosace, dans l'ordre) noyé parmi des rosaces décoratives
  // toutes pleines, à ignorer. graine : fixe où tombent les rosaces décoratives ; leurres : leur nombre.
  // decor : 'pleine' (rosaces de décor toutes pleines) ou 'variee' (2 à 7 perles au hasard : seule une perle unique compte)
  // Un pixel (carré presque jointif) et un bloc 3×3 de pixels
  const pixel = (x, y, px, plein) => `<rect class="${plein ? 'perle pleine' : 'perle'}" x="${r2(x + .15)}" y="${r2(y + .15)}" width="${r2(px - .3)}" height="${r2(px - .3)}" fill="${OR}" fill-opacity="${plein ? .95 : .12}"/>`;
  const blocPixels = (x0, y0, px, pleines, classe, encre = 0) => {
    let t = `<g class="${classe}">`;
    for (let k = 1; k <= 9; k++) {
      const x = x0 + ((k - 1) % 3) * px, y = y0 + Math.floor((k - 1) / 3) * px;
      // le pixel d'encre : un point brun parmi l'or, à peine plus sombre (c'est lui qui porte le symbole)
      t += k === encre ? `<rect class="perle pleine pixel-encre" x="${r2(x + .15)}" y="${r2(y + .15)}" width="${r2(px - .3)}" height="${r2(px - .3)}" fill="#7a5420" fill-opacity=".95"/>` : pixel(x, y, px, pleines.includes(k));
    }
    return t + '</g>';
  };

  // style 'pixel' : chaque rosace devient un bloc 3×3 de pixels carrés, les blocs se suivent avec un léger espace :
  // la frise ressemble à une bande de pixel art (des lignes, des motifs), sans rosace visible.
  function svgFriseRosaces(points, { graine = 1, leurres, decor = 'pleine', style = 'rosace' } = {}) {
    if (!Array.isArray(points)) throw new RangeError('frise de rosaces : une liste de points');
    points.forEach(p => entier(p, 1, 9, 'point'));
    const rnd = alea(graine), n = leurres == null ? points.length : leurres;
    if (!points.length && !(n > 0)) throw new RangeError('frise de rosaces : vide');   // sans points : une frise de décor
    const suite = points.slice();
    for (let i = 0; i < n; i++) suite.splice(Math.floor(rnd() * (suite.length + 1)), 0, decor === 'variee' ? perlesVariees(rnd) : [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    if (style === 'pixel') {
      const px = 4, ecart = 2, bloc = px * 3, Wp = suite.length * (bloc + ecart) - ecart;
      let t = `<svg class="orn-frise-pixels" viewBox="0 0 ${Wp} ${bloc}" width="${Wp}" height="${bloc}" aria-hidden="true" focusable="false" shape-rendering="crispEdges">`;
      suite.forEach((p, i) => {
        const pleines = Array.isArray(p) ? p : [p], x0 = i * (bloc + ecart);
        t += `<g class="rosace-place">`;
        for (let k = 1; k <= 9; k++) {
          const x = x0 + ((k - 1) % 3) * px, y = Math.floor((k - 1) / 3) * px, plein = pleines.includes(k);
          t += pixel(x, y, px, plein);
        }
        t += '</g>';
      });
      return t + '</svg>';
    }
    const pas = 34, W = suite.length * pas;
    let s = `<svg class="orn-frise-rosaces" viewBox="0 0 ${W} 34" width="${W}" height="34" aria-hidden="true" focusable="false">`
      + `<path d="M0 17 H${W}" stroke="${OR}" stroke-width=".6" stroke-opacity=".6" stroke-dasharray="2 3"/>`;
    suite.forEach((p, i) => { s += `<g class="rosace-place" transform="translate(${i * pas + 2} 2)">${rosaceDe(Array.isArray(p) ? p : [p]).replace(/^<svg[^>]*>/, '<g transform="translate(15 15)">').replace(/<\/svg>$/, '</g>')}</g>`; });
    return s + '</svg>';
  }

  // Bordure de page brodée : un texte en morse qui fait le tour de la page, dans le sens des aiguilles d'une montre,
  // depuis le coin en haut à gauche. Les espaces entre les signes s'étirent pour que la broderie fasse tout le tour.
  // Sans code : une bordure de décor (motif) qui ressemble aux autres.
  function svgBordureMorse(largeur, hauteur, code, { marge = 10, couleur = OR } = {}) {
    if (typeof code !== 'string' || !code.trim() || /[^.\- /]/.test(code)) throw new SyntaxError('bordure : seulement . - espace et /');
    const W = r2(largeur), H = r2(hauteur);
    const L = 2 * (W - 2 * marge) + 2 * (H - 2 * marge);
    // la suite des signes et des blancs, en longueurs nominales
    const elems = []; const signes = code.trim().replace(/\s*\/\s*/g, '/').replace(/ +/g, ' ');
    for (const c of signes) {
      if (c === '.') elems.push(['.', 3.2], ['_', 3]);
      else if (c === '-') elems.push(['-', 9], ['_', 3]);
      else if (c === ' ') elems.push(['_', 6]);
      else elems.push(['_', 13]);
    }
    elems.push(['_', 13]);   // l'espace qui referme le tour
    // tout le morse (signes ET blancs) grandit d'un même facteur pour faire juste le tour : le rythme reste serré et naturel
    const total = elems.reduce((t, e) => t + e[1], 0);
    const f = L / total;
    // une distance le long du tour → un point et une direction
    const pt = d => {
      d = ((d % L) + L) % L;
      const a = W - 2 * marge, b = H - 2 * marge;
      if (d < a) return [marge + d, marge, 0];
      if (d < a + b) return [W - marge, marge + d - a, 90];
      if (d < 2 * a + b) return [W - marge - (d - a - b), H - marge, 180];
      return [marge, H - marge - (d - 2 * a - b), 270];
    };
    let s = `<svg class="orn-bordure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" focusable="false"><g fill="${couleur}" stroke="rgba(0,0,0,.35)" stroke-width=".4">`;
    let d = 0;
    const ep = Math.min(3 * f, 4.2), rp = Math.min(1.6 * f, 2.2);   // épaisseur des tirets, rayon des points
    for (const [t, l0] of elems) {
      const l = l0 * f;
      if (t === '_') { d += l; continue; }
      const [x, y, a] = pt(d + l / 2);
      s += t === '.' ? `<circle class="m-point" cx="${r2(x)}" cy="${r2(y)}" r="${r2(rp)}"/>`
        : `<rect class="m-tiret" x="${r2(x - l / 2)}" y="${r2(y - ep / 2)}" width="${r2(l)}" height="${r2(ep)}" rx="${r2(ep / 2)}" transform="rotate(${a} ${r2(x)} ${r2(y)})"/>`;
      d += l;
    }
    // le fil qui court dessous, en pointillé
    s += `</g><rect x="${marge}" y="${marge}" width="${r2(W - 2 * marge)}" height="${r2(H - 2 * marge)}" fill="none" stroke="${couleur}" stroke-opacity=".35" stroke-width=".6" stroke-dasharray="1.2 2.2"/>`;
    return s + '</svg>';
  }

  // Bordure de page de décor : un motif classique (frise grecque, rinceaux, entrelacs, perles et pirouettes, denticules)
  // qui fait le tour de la page, dans le même or que la bordure brodée en morse. Il y en a sur beaucoup de pages :
  // celle qui porte du morse ne se remarque pas. Chaque côté reçoit un nombre entier de motifs, étirés pour finir juste
  // aux coins, et chaque coin un petit fleuron. Aucun dessin de décor n'est un point ou un tiret de morse.
  const MOTIFS_BORDURE = {
    // la frise grecque : une clé carrée accrochée à un fil, motif après motif
    grecque: (w, a) => `<path d="M0 ${a} H${w} M${r2(w * .12)} ${a} V${-a} H${r2(w * .82)} V${r2(a * .4)} H${r2(w * .42)} V${r2(-a * .3)} H${r2(w * .62)}" fill="none"/>`,
    // les rinceaux : une tige qui ondule, une vrille enroulée et une feuille à chaque vague
    rinceaux: (w, a) => {
      const h = r2(a * .55), r = r2(a * .38);
      return `<path d="M0 0 C${r2(w * .25)} ${-h * 1.6} ${r2(w * .25)} ${-h * 1.6} ${r2(w * .5)} 0 S${r2(w * .75)} ${h * 1.6} ${r2(w)} 0" fill="none"/>`
        + `<path d="M${r2(w * .25 + r)} ${r2(-h)} A${r} ${r} 0 1 1 ${r2(w * .25)} ${r2(-h - r)}" fill="none"/>`
        + `<ellipse class="bd-feuille" cx="${r2(w * .75)}" cy="${r2(h * .9)}" rx="${r2(a * .45)}" ry="${r2(a * .2)}" transform="rotate(-30 ${r2(w * .75)} ${r2(h * .9)})"/>`;
    },
    // les entrelacs : deux brins qui se croisent, un œil doré dans chaque boucle
    entrelacs: (w, a) => {
      const h = r2(a * .85);
      return `<path d="M0 ${-h} C${r2(w * .35)} ${-h} ${r2(w * .15)} ${h} ${r2(w * .5)} ${h} S${r2(w * .65)} ${-h} ${r2(w)} ${-h}" fill="none"/>`
        + `<path d="M0 ${h} C${r2(w * .35)} ${h} ${r2(w * .15)} ${-h} ${r2(w * .5)} ${-h} S${r2(w * .65)} ${h} ${r2(w)} ${h}" fill="none"/>`
        + `<circle class="bd-oeil" cx="${r2(w * .25)}" cy="0" r="${r2(a * .22)}"/><circle class="bd-oeil" cx="${r2(w * .75)}" cy="0" r="${r2(a * .22)}"/>`;
    },
    // perles et pirouettes : une perle allongée entre deux petits disques plats (vus de profil)
    perles: (w, a) => `<ellipse class="bd-perle" cx="${r2(w * .5)}" cy="0" rx="${r2(w * .28)}" ry="${r2(a * .55)}"/>`
      + `<ellipse class="bd-perle" cx="${r2(w * .06)}" cy="0" rx="${r2(a * .16)}" ry="${r2(a * .62)}"/><ellipse class="bd-perle" cx="${r2(w * .94)}" cy="0" rx="${r2(a * .16)}" ry="${r2(a * .62)}"/>`,
    // les denticules : de petits blocs réguliers sous un filet
    dents: (w, a) => `<path d="M0 ${-a} H${w}" fill="none"/><rect class="bd-dent" x="${r2(w * .2)}" y="${r2(-a * .55)}" width="${r2(w * .6)}" height="${r2(a * 1.45)}"/>`
  };
  const UNITES = { grecque: 15, rinceaux: 34, entrelacs: 24, perles: 17, dents: 12 };
  function svgBordureDecor(largeur, hauteur, motif = 'grecque', { marge = 10, couleur = OR, unite, epaisseur = 4.5 } = {}) {
    if (!MOTIFS_BORDURE[motif]) throw new RangeError(`bordure : motif inconnu « ${motif} »`);
    unite = unite || UNITES[motif];
    const W = r2(largeur), H = r2(hauteur), a = epaisseur;
    if (!(W > 2 * marge + 4 * unite) || !(H > 2 * marge + 4 * unite)) throw new RangeError('bordure : trop petite');
    // un côté : n motifs de largeur w, entre deux coins (le coin prend 2a)
    const cote = L => { const n = Math.max(1, Math.round((L - 4 * a) / unite)), w = r2((L - 4 * a) / n); let s = ''; for (let i = 0; i < n; i++) s += `<g transform="translate(${r2(2 * a + i * w)} 0)">${MOTIFS_BORDURE[motif](w, a)}</g>`; return s; };
    const lw = W - 2 * marge, lh = H - 2 * marge;
    const coin = `<rect class="bd-coin" x="${-a}" y="${-a}" width="${2 * a}" height="${2 * a}" fill="none"/><circle class="bd-coin" r="${r2(a * .45)}"/>`;
    let s = `<svg class="orn-bordure orn-bordure-decor bd-${motif}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" focusable="false">`
      + `<g stroke="${couleur}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" fill="${couleur}">`;
    [[marge, marge, 0, lw], [W - marge, marge, 90, lh], [W - marge, H - marge, 180, lw], [marge, H - marge, 270, lh]].forEach(([x, y, r, L]) => {
      s += `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r})">${cote(L)}<g transform="translate(${r2(L)} 0)">${coin}</g></g>`;
    });
    return s + '</g></svg>';
  }

  // Remplace les marques posées dans une page par leurs dessins
  function ornerDocument(doc) {
    doc = doc || (typeof document !== 'undefined' ? document : null); if (!doc) return;
    const poser = (el, svg) => { el.innerHTML = svg; el.dataset.orne = '1'; el.setAttribute('aria-hidden', 'true'); };
    const paire = v => String(v).split(',').map(n => parseInt(n, 10));
    doc.querySelectorAll('[data-fleuron]:not([data-orne])').forEach(el => { try { poser(el, svgFleuron(...paire(el.dataset.fleuron))); } catch (e) { console.warn(e); } });
    doc.querySelectorAll('[data-etoile]:not([data-orne])').forEach(el => { try { poser(el, svgEtoile(...paire(el.dataset.etoile))); } catch (e) { console.warn(e); } });
    // Encadrés : le dessin épouse la taille de l'élément et se refait si elle change
    doc.querySelectorAll('.encadre:not([data-orne])').forEach(el => {
      el.dataset.orne = '1';
      const cles = (el.dataset.cles || '').split(';').filter(Boolean).map(paire);
      const graine = parseInt(el.dataset.graine || '1', 10) || 1;
      const rosaces = (el.dataset.rosaces || '').split(/[-,\s]+/).filter(Boolean).map(n => parseInt(n, 10));
      const fond = doc.createElement('span'); fond.className = 'encadre-dessin'; fond.setAttribute('aria-hidden', 'true'); el.prepend(fond);
      const dessiner = () => { const b = el.getBoundingClientRect(); if (b.width > 40 && b.height > 30) { try { fond.innerHTML = svgEncadre(b.width, b.height, { cles, graine, rosaces, style: el.dataset.style || 'fleurs', motif: el.dataset.motif || 'losanges' }); } catch (e) { console.warn(e); } } };
      dessiner();
      const win = doc.defaultView; if (win && win.ResizeObserver) new win.ResizeObserver(dessiner).observe(el);
    });
    // Frontispices : comme les encadrés, le dessin épouse la taille de l'élément
    doc.querySelectorAll('.frontispice:not([data-orne])').forEach(el => {
      el.dataset.orne = '1'; el.setAttribute('aria-hidden', 'true');
      const cles = (el.dataset.cles || '').split(';').filter(Boolean).map(paire);
      const graine = parseInt(el.dataset.graine || '1', 10) || 1;
      const dessiner = () => { const b = el.getBoundingClientRect(); if (b.width > 120 && b.height > 60) { try { el.innerHTML = svgFrontispice(b.width, b.height, { cles, graine }); } catch (e) { console.warn(e); } } };
      dessiner();
      const win = doc.defaultView; if (win && win.ResizeObserver) new win.ResizeObserver(dessiner).observe(el);
    });
    doc.querySelectorAll('[data-frise-rosaces]:not([data-orne])').forEach(el => {
      try {
        const pts = el.dataset.friseRosaces.split(/[-,\s]+/).filter(Boolean).map(n => parseInt(n, 10));
        const opts = { graine: parseInt(el.dataset.graine || '1', 10) || 1 };
        if (el.dataset.leurres) opts.leurres = parseInt(el.dataset.leurres, 10);
        if (el.dataset.decor) opts.decor = el.dataset.decor;
        if (el.dataset.style) opts.style = el.dataset.style;
        poser(el, svgFriseRosaces(pts, opts));
        el.classList.add('frise-rosaces-orn');
      } catch (e) { console.warn(e); }
    });
    doc.querySelectorAll('[data-rosace]:not([data-orne])').forEach(el => { try { poser(el, svgRosace(parseInt(el.dataset.rosace, 10))); el.classList.add('rosace'); } catch (e) { console.warn(e); } });
    // Bordures de page (morse) : le dessin épouse la taille de l'élément
    doc.querySelectorAll('.bordure-page[data-morse]:not([data-orne])').forEach(el => {
      el.dataset.orne = '1'; el.setAttribute('aria-hidden', 'true');
      const code = el.dataset.morse;
      const dessiner = () => { const b = el.getBoundingClientRect(); if (b.width > 40 && b.height > 40) { try { el.innerHTML = svgBordureMorse(b.width, b.height, code); } catch (e) { console.warn(e); } } };
      dessiner();
      const win = doc.defaultView; if (win && win.ResizeObserver) new win.ResizeObserver(dessiner).observe(el);
    });
    // Bordures de page de décor (motifs classiques) : elles cachent la bordure en morse parmi d'autres.
    // data-page="blanche" : la bordure encadre la dernière page de la rubrique, seulement si elle est restée blanche
    // (elle se retire d'elle-même si le texte s'allonge jusque-là) ; sinon, elle encadre la page --k (0 = la première).
    doc.querySelectorAll('.bordure-page[data-bordure]:not([data-orne])').forEach(el => {
      el.dataset.orne = '1'; el.setAttribute('aria-hidden', 'true');
      const win = doc.defaultView, main = el.closest('main');
      const placer = () => {
        if (el.dataset.page !== 'blanche' || !main || !win) return true;
        const cs = win.getComputedStyle(main), gap = parseFloat(cs.columnGap) || 0, col = (main.clientWidth - gap) / 2;
        if (!(col > 0)) return false;
        const cols = Math.max(1, Math.round((main.scrollWidth + gap) / (col + gap))), debut = (cols - 1) * (col + gap);
        // le bord droit du texte, mesuré dans le repère du contenu (scrollLeft compris)
        const m = main.getBoundingClientRect(); let fin = 0;
        for (const c of main.children) {
          if (c === el || c.classList.contains('cale-colonne') || win.getComputedStyle(c).position === 'absolute') continue;
          for (const r of c.getClientRects()) if (r.width && r.height) fin = Math.max(fin, r.right - m.left + main.scrollLeft);
        }
        const blanche = cols % 2 === 0 && fin <= debut + 2;
        el.style.setProperty('--k', String(cols - 1)); el.hidden = !blanche;
        return blanche;
      };
      const dessiner = () => { if (!placer()) return; const b = el.getBoundingClientRect(); if (b.width > 100 && b.height > 100) { try { el.innerHTML = svgBordureDecor(b.width, b.height, el.dataset.bordure); } catch (e) { console.warn(e); } } };
      dessiner(); if (win) { win.setTimeout(dessiner, 400); win.setTimeout(dessiner, 1500); win.addEventListener('load', dessiner); }
      if (win && win.ResizeObserver) { new win.ResizeObserver(dessiner).observe(el); if (main) new win.ResizeObserver(dessiner).observe(main); }
    });
    doc.querySelectorAll('[data-morse]:not([data-orne])').forEach(el => {
      try { const vertical = el.dataset.sens === 'vertical'; poser(el, svgMorse(el.dataset.morse, { vertical })); if (!vertical) el.classList.add('frise-morse'); } catch (e) { console.warn(e); }
    });
    doc.querySelectorAll('.empreinte:not([data-orne])').forEach(el => {
      // l'empreinte garde ce qu'elle porte (l'encre cachée) : le dessin passe dessous
      const t = doc.createElement('span'); t.className = 'trace-empreinte'; t.innerHTML = svgEmpreinte(); t.setAttribute('aria-hidden', 'true');
      el.prepend(t); el.dataset.orne = '1';
    });
  }

  return { svgFleuron, svgEtoile, svgMorse, svgEmpreinte, svgRosace, svgFriseRosaces, svgEncadre, svgFrontispice, svgBordureMorse, svgBordureDecor, MOTIFS_BORDURE: Object.keys(MOTIFS_BORDURE), ornerDocument };
});
