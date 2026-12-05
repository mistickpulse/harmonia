/* Chargé par chaque rubrique. Si la page est ouverte dans le carnet (l'accueil l'affiche dans un cadre),
   elle prend l'allure du carnet (carnet.css) et se lit page par page ; sinon, rien ne change.
   Une rubrique peut demander un autre rangement : <html data-carnet="defile"> (défilement vertical, pour les pages
   interactives) ou <html data-carnet="une-page"> (une seule colonne). */
(() => {
  const ICI = (document.currentScript && document.currentScript.src) || location.href;   // l'adresse de carnet.js
  const dansCadre = window.self !== window.top;
  const dansLeCarnet = dansCadre || /[?&]carnet\b/.test(location.search);
  // L'encre cachée ne doit JAMAIS se voir avant ses scripts : règles posées tout de suite, avant que la page soit lue.
  // Rubrique ouverte seule (hors du carnet) : pas d'effets, donc l'encre et la phrase couleur du papier n'existent pas.
  const critique = document.createElement('style');
  critique.textContent = dansLeCarnet
    ? '.encre{opacity:0}.encre-fond{color:transparent;-webkit-user-select:none;user-select:none}'
    : '.encre,.encre-fond{display:none!important}';
  (document.head || document.documentElement).appendChild(critique);
  if (!dansLeCarnet) return;
  const html = document.documentElement;
  html.classList.add('dans-carnet');
  if (html.dataset.carnet) html.classList.add(html.dataset.carnet);
  const VERSION = '77';   // la même pour carnet.css et les petits scripts du carnet (cache)
  const lien = document.createElement('link'); lien.rel = 'stylesheet'; lien.href = new URL('carnet.css', ICI).href + '?v=' + VERSION;
  document.head.appendChild(lien);
  const police = document.createElement('link'); police.rel = 'stylesheet';
  police.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap';
  document.head.appendChild(police);

  // « Prendre des notes » et les liens vers une autre rubrique : c'est le carnet qui tourne ses pages
  if (dansCadre) window.HarmoniaCarnet = page => window.parent.postMessage({ harmonia: 'ouvrir', page }, location.origin);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || !dansCadre) return;
    const url = new URL(a.getAttribute('href'), location.href);
    if (url.origin !== location.origin || a.target === '_blank') return;
    const page = url.pathname.split('/').pop() || 'index.html';
    if (page === location.pathname.split('/').pop() && url.hash) return; // ancre dans la page
    e.preventDefault();
    window.parent.postMessage({ harmonia: 'ouvrir', page, ancre: url.hash }, location.origin);
  });

  // Mode MJ « Voir l'encre partout » (bouton de Handouts, en mode MJ) : l'encre, la phrase couleur du papier et la grille des figures
  const voirEncre = v => {
    html.classList.toggle('voir-encre', !!v);
    const main = document.querySelector('main.page'); let g = document.querySelector('.grille-mj');
    if (!v || !main) { if (g) g.remove(); return; }
    if (!g) {
      g = document.createElement('div'); g.className = 'grille-mj'; g.setAttribute('aria-hidden', 'true');
      g.style.cssText = 'position:fixed;pointer-events:none;z-index:2147483640;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);outline:1px dashed rgba(180,30,30,.5)';
      for (let i = 1; i <= 9; i++) { const p = document.createElement('span'); p.textContent = i; p.style.cssText = 'place-self:center;width:22px;height:22px;border-radius:50%;border:2px solid rgba(180,30,30,.7);color:rgba(180,30,30,.9);font:600 12px/18px sans-serif;text-align:center'; g.appendChild(p); }
      document.body.appendChild(g);
      const caler = () => { const r = main.getBoundingClientRect(); Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); };
      caler(); new ResizeObserver(caler).observe(main); addEventListener('resize', caler);
    }
  };
  window.HarmoniaVoirEncre = voirEncre;
  const encreDemandee = () => { try { return localStorage.getItem('harmonia-voir-encre') === '1'; } catch { return false; } };
  addEventListener('storage', e => { if (e.key === 'harmonia-voir-encre' || e.key === null) voirEncre(encreDemandee()); });

  // Les effets du carnet : ornements, traînée de paillettes, encre qui se réchauffe, figures tracées.
  // Les scripts sont chargés dans l'ordre (async = false), puis branchés une fois la page lue.
  // Les scripts sont pris à côté de carnet.js ; une page d'essai peut demander d'autres sceaux (<html data-sceaux="…">)
  const BASE = new URL('.', ICI);
  const EFFETS = [html.dataset.sceaux ? new URL(html.dataset.sceaux, location.href).href : new URL('sceaux.js', BASE).href]
    .concat(['sceaux-lecteur.js', 'ornements.js', 'trace.js', 'traine.js', 'poussiere.js', 'encre.js'].map(f => new URL(f, BASE).href));
  const effetsCharges = Promise.all(EFFETS.map(f => new Promise(r => {
    const s = document.createElement('script'); s.src = f + '?v=' + VERSION; s.async = false;
    s.onload = r; s.onerror = () => { console.warn('Carnet : ' + f + ' introuvable'); r(); };
    document.head.appendChild(s);
  })));
  const pageLue = new Promise(r => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', r) : r());
  Promise.all([effetsCharges, pageLue]).then(() => {
    const rubrique = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
    const main = document.querySelector('main.page');
    if (window.HarmoniaOrnements) HarmoniaOrnements.ornerDocument(document);
    if (window.HarmoniaTraine) HarmoniaTraine.demarrer(document);
    if (window.HarmoniaPoussiere) HarmoniaPoussiere.preparer(document);
    if (window.HarmoniaEncre) HarmoniaEncre.demarrer(document, main || document.body);
    voirEncre(encreDemandee());
    if (main && window.HarmoniaTrace && window.HarmoniaSceaux) {
      let enCours = false;   // une seule tentative à la fois (PBKDF2 est lent exprès)
      HarmoniaTrace.suivreTraces(main, async pts => {
        if (enCours) return; enCours = true;
        try { const code = await HarmoniaSceaux.tenter('trace:' + rubrique + ':' + pts.join('-')); if (code) HarmoniaSceaux.montrer(code, document); }
        finally { enCours = false; }
      });
    }
  });

  // Les listes déroulantes du carnet : un bouton écrit à la main et une liste sur papier, synchronisés avec la vraie <select>
  const habiller = sel => {
    if (sel.closest('.choix') || sel.multiple) return;
    const boite = document.createElement('span'); boite.className = 'choix';
    sel.before(boite); boite.appendChild(sel); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    const bouton = Object.assign(document.createElement('button'), { type: 'button' });
    bouton.setAttribute('aria-haspopup', 'listbox'); bouton.setAttribute('aria-expanded', 'false');
    const etiquette = sel.closest('label')?.querySelector('.etiquette')?.textContent || sel.getAttribute('aria-label') || '';
    if (etiquette) bouton.setAttribute('aria-label', etiquette);
    boite.appendChild(bouton);
    let liste = null, actif = -1;
    const peindre = () => {
      const o = sel.selectedOptions[0];
      bouton.innerHTML = '';
      const t = document.createElement('span'); t.textContent = o ? o.textContent : '';
      if (!o || !o.value) t.className = 'vide';
      bouton.appendChild(t);
    };
    const fermer = (rendre = true) => {
      if (!liste) return; liste.remove(); liste = null; bouton.setAttribute('aria-expanded', 'false');
      document.removeEventListener('pointerdown', dehors, true); if (rendre) bouton.focus();
    };
    const dehors = e => { if (!boite.contains(e.target) && !(liste && liste.contains(e.target))) fermer(false); };
    const choisir = i => {
      const o = sel.options[i]; if (!o || o.disabled) return;
      if (sel.selectedIndex !== i) { sel.selectedIndex = i; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); }
      peindre(); fermer();
    };
    const marquer = i => {
      actif = i; if (!liste) return;
      [...liste.children].forEach((li, j) => li.classList.toggle('actif', j === i));
      liste.children[i]?.scrollIntoView({ block: 'nearest' });
    };
    const ouvrir = () => {
      if (liste) return fermer();
      liste = document.createElement('ul'); liste.className = 'choix-liste'; liste.setAttribute('role', 'listbox');
      [...sel.options].forEach((o, i) => {
        const li = document.createElement('li'); li.setAttribute('role', 'option'); li.textContent = o.textContent;
        li.setAttribute('aria-selected', String(i === sel.selectedIndex));
        if (o.disabled) li.setAttribute('aria-disabled', 'true');
        li.addEventListener('click', () => choisir(i));
        li.addEventListener('pointerenter', () => marquer(i));
        liste.appendChild(li);
      });
      document.body.appendChild(liste);
      const r = bouton.getBoundingClientRect(), h = liste.offsetHeight, bas = innerHeight - r.bottom;
      liste.style.left = r.left + 'px'; liste.style.width = r.width + 'px';
      liste.style.top = (bas < h + 8 && r.top > bas ? Math.max(4, r.top - h - 4) : r.bottom + 4) + 'px';
      bouton.setAttribute('aria-expanded', 'true'); marquer(Math.max(0, sel.selectedIndex));
      document.addEventListener('pointerdown', dehors, true);
    };
    bouton.addEventListener('click', ouvrir);
    bouton.addEventListener('keydown', e => {
      const n = sel.options.length;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (!liste) return ouvrir();
        marquer((actif + (e.key === 'ArrowDown' ? 1 : n - 1)) % n);
      } else if ((e.key === 'Enter' || e.key === ' ') && liste) { e.preventDefault(); choisir(actif); }
      else if (e.key === 'Escape' && liste) { e.preventDefault(); fermer(); }
      else if (e.key === 'Tab') fermer(false);
    });
    addEventListener('scroll', () => fermer(false), true); addEventListener('resize', () => fermer(false));
    // Toute modification de la vraie liste (options ajoutées, brouillon, remise à zéro) se recopie
    sel.addEventListener('change', peindre);
    sel.form?.addEventListener('reset', () => setTimeout(peindre));
    new MutationObserver(peindre).observe(sel, { childList: true, subtree: true, characterData: true });
    const proto = HTMLSelectElement.prototype;
    ['value', 'selectedIndex'].forEach(k => {
      const d = Object.getOwnPropertyDescriptor(proto, k);
      Object.defineProperty(sel, k, { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, v); peindre(); } });
    });
    // Champ obligatoire et vide : la vraie liste est invisible, on ramène l'attention sur le bouton
    sel.addEventListener('invalid', () => bouton.focus());
    sel.focus = () => bouton.focus();
    peindre();
  };
  const habillerTout = () => document.querySelectorAll('select').forEach(habiller);
  document.addEventListener('DOMContentLoaded', habillerTout);
  new MutationObserver(habillerTout).observe(document.documentElement, { childList: true, subtree: true });

  // Tourner les pages : une double page à la fois (flèches, clavier, molette horizontale native)
  document.addEventListener('DOMContentLoaded', () => {
    const main = document.querySelector('main.page');
    if (!main || (html.classList.contains('defile') && !document.getElementById('etape2'))) return;
    const prec = Object.assign(document.createElement('button'), { className: 'tourner precedente', type: 'button', textContent: '‹ page précédente' });
    const suiv = Object.assign(document.createElement('button'), { className: 'tourner suivante', type: 'button', textContent: 'page suivante ›' });
    const folio = Object.assign(document.createElement('span'), { className: 'folio-rubrique' });
    document.body.append(prec, suiv, folio);
    const pas = () => main.clientWidth + parseFloat(getComputedStyle(main).columnGap || 0);
    // Un nombre pair de colonnes : la dernière double page commence toujours sur une page de gauche
    const equilibrer = () => {
      const unePage = html.classList.contains('une-page') || getComputedStyle(main).columnCount === '1';
      if (unePage) { const c = main.querySelector(':scope > .cale-colonne'); if (c) c.remove(); return; }   // (une page à la fois : pas de cale)
      const g = parseFloat(getComputedStyle(main).columnGap) || 0, col = (main.clientWidth - g) / 2;
      if (col <= 0) return;
      const cale = main.querySelector(':scope > .cale-colonne');
      const cols = Math.round((main.scrollWidth + g) / (col + g));
      if (cols % 2 === 1) {
        if (cale) cale.remove();
        else { const c = document.createElement('div'); c.className = 'cale-colonne'; c.style.cssText = 'break-before: column; height: 1px;'; main.appendChild(c); }
      }
    };
    const maj = () => {
      if (html.classList.contains('defile')) { prec.hidden = suiv.hidden = true; folio.textContent = ''; return; }
      equilibrer();
      const max = Math.max(0, main.scrollWidth - main.clientWidth);
      const n = Math.round(max / pas()) + 1;                // le nombre de doubles pages qu'on peut vraiment atteindre
      const i = Math.min(n - 1, Math.round(main.scrollLeft / pas()));
      prec.hidden = main.scrollLeft <= 2; suiv.hidden = main.scrollLeft >= max - 2;
      folio.textContent = n > 1 ? `${i + 1} / ${n}` : '';
    };
    // Dans le carnet, c'est le carnet qui tourne la page (une vraie feuille) ; seule, la page glisse
    const tourner = sens => dansCadre
      ? window.parent.postMessage({ harmonia: 'tourner', sens }, location.origin)
      : main.scrollBy({ left: sens === 'g' ? pas() : -pas(), behavior: 'smooth' });
    prec.addEventListener('click', () => tourner('d'));
    suiv.addEventListener('click', () => tourner('g'));
    addEventListener('keydown', e => {
      if (e.target.closest('input, textarea, select')) return;
      if (e.key === 'ArrowRight') suiv.click(); if (e.key === 'ArrowLeft') prec.click();
    });
    main.addEventListener('scroll', maj, { passive: true });
    new ResizeObserver(maj).observe(main);
    new MutationObserver(() => setTimeout(maj, 30)).observe(main, { childList: true, subtree: true });
    maj();
  });
})();
