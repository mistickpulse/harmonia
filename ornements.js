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
    entier(petales, 1, 9, 'pétales'); entier(coeur, 1, 4, 'points du cœur');
    let s = `<svg class="orn-fleuron" viewBox="-24 -24 48 48" width="48" height="48" aria-hidden="true" focusable="false">`;
    for (let i = 0; i < petales; i++) {
      const a = r2(i * 360 / petales - 90);
      s += `<path class="petale" d="M0 -6 C6 -9 6 -18 0 -22 C-6 -18 -6 -9 0 -6 Z" transform="rotate(${a + 90})" fill="${OR}" stroke="${ENCRE}" stroke-width=".9" stroke-opacity=".7"/>`;
    }
    s += `<circle r="6.4" fill="${OR_CLAIR}" stroke="${ENCRE}" stroke-width=".9" stroke-opacity=".7"/>`;
    for (const [x, y] of POSITIONS[coeur]) s += `<circle class="point" cx="${r2(x * 2.6)}" cy="${r2(y * 2.6)}" r="1.25" fill="${ENCRE}"/>`;
    return s + '</svg>';
  }

  // Étoile dorée : des branches fines ; 1 branche = un rayon, 2 = un trait. Les points dorés sont posés à côté.
  function svgEtoile(branches, point) {
    entier(branches, 1, 9, 'branches'); entier(point, 1, 4, 'points');
    let s = `<svg class="orn-etoile" viewBox="-14 -14 40 28" width="40" height="28" aria-hidden="true" focusable="false">`;
    for (let i = 0; i < branches; i++) {
      const a = branches === 2 ? i * 180 - 90 + 35 : i * 360 / branches - 90;
      const d = branches === 1 ? 'M-1.2 6 L0 -13 L1.2 6 Z' : 'M-1.5 0 L0 -12 L1.5 0 Z';
      s += `<path class="branche" d="${d}" transform="rotate(${r2(a + 90)})" fill="${OR}" stroke="${OR}" stroke-width=".5" stroke-linejoin="round"/>`;
    }
    if (branches > 2) s += `<circle r="2" fill="${OR_CLAIR}"/>`;
    for (let i = 0; i < point; i++) s += `<circle class="point" cx="${17 + (i % 2) * 4}" cy="${r2(-6 + Math.floor(i / 2) * 4 + (i % 2) * 2)}" r="1.3" fill="${OR}"/>`;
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

  // Rosace à neuf perles (3×3) : une perle pleine (1 à 9, ligne par ligne) ; 0 = aucune, 10 = toutes (leurres)
  function svgRosace(perle) {
    entier(perle, 0, 10, 'perle');
    let s = `<svg class="orn-rosace" viewBox="-15 -15 30 30" width="30" height="30" aria-hidden="true" focusable="false">`
      + `<circle r="14" fill="none" stroke="${OR}" stroke-width=".8" stroke-opacity=".8"/>`
      + `<circle r="11.5" fill="none" stroke="${ENCRE}" stroke-width=".4" stroke-opacity=".35" stroke-dasharray="1 1.6"/>`;
    for (let i = 1; i <= 9; i++) {
      const x = ((i - 1) % 3 - 1) * 6.2, y = (Math.floor((i - 1) / 3) - 1) * 6.2, pleine = perle === 10 || perle === i;
      s += `<circle class="${pleine ? 'perle pleine' : 'perle'}" cx="${r2(x)}" cy="${r2(y)}" r="2.1" fill="${pleine ? OR : 'none'}" stroke="${pleine ? ENCRE : OR}" stroke-width="${pleine ? .6 : .8}" stroke-opacity=".85"/>`;
    }
    return s + '</svg>';
  }

  // Remplace les marques posées dans une page par leurs dessins
  function ornerDocument(doc) {
    doc = doc || (typeof document !== 'undefined' ? document : null); if (!doc) return;
    const poser = (el, svg) => { el.innerHTML = svg; el.dataset.orne = '1'; el.setAttribute('aria-hidden', 'true'); };
    const paire = v => String(v).split(',').map(n => parseInt(n, 10));
    doc.querySelectorAll('[data-fleuron]:not([data-orne])').forEach(el => { try { poser(el, svgFleuron(...paire(el.dataset.fleuron))); } catch (e) { console.warn(e); } });
    doc.querySelectorAll('[data-etoile]:not([data-orne])').forEach(el => { try { poser(el, svgEtoile(...paire(el.dataset.etoile))); } catch (e) { console.warn(e); } });
    doc.querySelectorAll('[data-rosace]:not([data-orne])').forEach(el => { try { poser(el, svgRosace(parseInt(el.dataset.rosace, 10))); el.classList.add('rosace'); } catch (e) { console.warn(e); } });
    doc.querySelectorAll('[data-morse]:not([data-orne])').forEach(el => {
      try { const vertical = el.dataset.sens === 'vertical'; poser(el, svgMorse(el.dataset.morse, { vertical })); if (!vertical) el.classList.add('frise-morse'); } catch (e) { console.warn(e); }
    });
    doc.querySelectorAll('.empreinte:not([data-orne])').forEach(el => {
      // l'empreinte garde ce qu'elle porte (l'encre cachée) : le dessin passe dessous
      const t = doc.createElement('span'); t.className = 'trace-empreinte'; t.innerHTML = svgEmpreinte(); t.setAttribute('aria-hidden', 'true');
      el.prepend(t); el.dataset.orne = '1';
    });
  }

  return { svgFleuron, svgEtoile, svgMorse, svgEmpreinte, svgRosace, ornerDocument };
});
