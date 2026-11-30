/* Chargé par chaque rubrique. Si la page est ouverte dans le carnet (l'accueil l'affiche dans un cadre),
   elle prend l'allure du carnet (carnet.css) et se lit page par page ; sinon, rien ne change.
   Une rubrique peut demander un autre rangement : <html data-carnet="defile"> (défilement vertical, pour les pages
   interactives) ou <html data-carnet="une-page"> (une seule colonne). */
(() => {
  const dansCadre = window.self !== window.top;
  if (!dansCadre && !/[?&]carnet\b/.test(location.search)) return;
  const html = document.documentElement;
  html.classList.add('dans-carnet');
  if (html.dataset.carnet) html.classList.add(html.dataset.carnet);
  const lien = document.createElement('link'); lien.rel = 'stylesheet'; lien.href = 'carnet.css?v=13';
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
