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
  const lien = document.createElement('link'); lien.rel = 'stylesheet'; lien.href = 'carnet.css?v=2';
  document.head.appendChild(lien);
  const police = document.createElement('link'); police.rel = 'stylesheet';
  police.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap';
  document.head.appendChild(police);

  // Les liens vers une autre rubrique : c'est le carnet qui tourne ses pages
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
    if (!main || html.classList.contains('defile')) return;
    const prec = Object.assign(document.createElement('button'), { className: 'tourner precedente', type: 'button', textContent: '‹ page précédente' });
    const suiv = Object.assign(document.createElement('button'), { className: 'tourner suivante', type: 'button', textContent: 'page suivante ›' });
    const folio = Object.assign(document.createElement('span'), { className: 'folio-rubrique' });
    document.body.append(prec, suiv, folio);
    const pas = () => main.clientWidth + parseFloat(getComputedStyle(main).columnGap || 0);
    const maj = () => {
      const n = Math.max(1, Math.round(main.scrollWidth / pas()));
      const i = Math.round(main.scrollLeft / pas());
      prec.hidden = i <= 0; suiv.hidden = i >= n - 1;
      folio.textContent = n > 1 ? `${i + 1} / ${n}` : '';
    };
    prec.addEventListener('click', () => main.scrollBy({ left: -pas(), behavior: 'smooth' }));
    suiv.addEventListener('click', () => main.scrollBy({ left: pas(), behavior: 'smooth' }));
    addEventListener('keydown', e => {
      if (e.target.closest('input, textarea, select')) return;
      if (e.key === 'ArrowRight') suiv.click(); if (e.key === 'ArrowLeft') prec.click();
    });
    main.addEventListener('scroll', maj, { passive: true });
    new ResizeObserver(maj).observe(main);
    new MutationObserver(() => requestAnimationFrame(maj)).observe(main, { childList: true, subtree: true });
    maj();
  });
})();
