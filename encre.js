/* L'encre qui se réchauffe : un appui long (1,2 s, sans bouger de plus de 10 px) sur le papier fait apparaître
   l'encre cachée (.encre) dans un halo autour du doigt ; au relâchement, elle s'efface en 1,5 s.
   Pendant l'appui, ni menu (copier, loupe) ni sélection, sauf dans les champs de saisie. */
(function (racine) {
  const APPUI = 1200, TOLERANCE = 10, RAYON = 130, CROISSANCE = 500;
  const CHAMP = 'input, textarea, select, [contenteditable], [contenteditable] *';

  function preparer(zone) {
    const win = zone.ownerDocument.defaultView;
    zone.querySelectorAll('.encre:not([data-prete])').forEach(e => {
      e.dataset.prete = '1'; e.setAttribute('aria-hidden', 'true');
      const p = e.parentElement; if (p && win.getComputedStyle(p).position === 'static') p.style.position = 'relative';
    });
  }

  function demarrer(doc, zone) {
    doc = doc || racine.document; zone = zone || doc.body;
    if (!zone || zone.__encre) return; zone.__encre = true;
    const win = doc.defaultView;
    preparer(zone);
    new win.MutationObserver(() => preparer(zone)).observe(zone, { childList: true, subtree: true });

    // Le halo de chaleur : il grandit sous le doigt pendant l'appui
    const halo = doc.createElement('div'); halo.className = 'halo-chaleur'; halo.setAttribute('aria-hidden', 'true');
    halo.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;z-index:2147483645;border-radius:50%;'
      + 'background:radial-gradient(circle, rgba(255,190,110,.32), rgba(255,170,90,.12) 45%, transparent 70%);opacity:0;transition:opacity .4s ease;';
    let appui = null, minuterie = 0, effacer = 0;

    const placer = (x, y, r) => {
      zone.style.setProperty('--hx', x + 'px'); zone.style.setProperty('--hy', y + 'px'); zone.style.setProperty('--hr', r + 'px');
      zone.querySelectorAll('.encre').forEach(e => {
        const b = e.getBoundingClientRect();
        e.style.setProperty('--lx', (x - b.left) + 'px'); e.style.setProperty('--ly', (y - b.top) + 'px'); e.style.setProperty('--hr', r + 'px');
      });
      const d = Math.max(60, r * 2.2);
      halo.style.width = halo.style.height = d + 'px'; halo.style.transform = `translate(${x - d / 2}px, ${y - d / 2}px)`;
    };
    // Au doigt seulement : un appui long ouvrirait le menu natif ou la sélection. À la souris, un appui immobile ne
    // sélectionne rien : on laisse la sélection de texte (glisser, double-clic) parfaitement intacte.
    const bloquer = e => { if (appui && appui.tactile && !(e.target.closest && e.target.closest(CHAMP))) e.preventDefault(); };
    doc.addEventListener('contextmenu', bloquer, true);
    doc.addEventListener('selectstart', bloquer, true);

    const debut = e => {
      if (e.isPrimary === false || (e.button !== undefined && e.button !== 0)) return;
      if (e.target.closest && e.target.closest(CHAMP + ', .choix-liste')) return;
      finir(false);
      if (!halo.isConnected) doc.body.appendChild(halo);
      appui = { id: e.pointerId, tactile: e.pointerType !== 'mouse', x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t0: performance.now(), chaud: false };
      if (appui.tactile) doc.documentElement.classList.add('appui-encre');
      clearTimeout(effacer); zone.classList.remove('refroidit');
      placer(appui.x, appui.y, 0); halo.style.opacity = '1';
      const grandir = () => {
        if (!appui) return;
        const t = performance.now() - appui.t0;
        const r = t < APPUI ? 18 * t / APPUI : 18 + (RAYON - 18) * Math.min(1, (t - APPUI) / CROISSANCE);
        placer(appui.x, appui.y, r);
        if (t < APPUI + CROISSANCE) win.requestAnimationFrame(grandir);
      };
      win.requestAnimationFrame(grandir);
      minuterie = setTimeout(() => { if (appui) { appui.chaud = true; zone.classList.add('chauffe'); } }, APPUI);
    };
    const bouge = e => {
      if (!appui || e.pointerId !== appui.id) return;
      if (!appui.chaud && Math.hypot(e.clientX - appui.x0, e.clientY - appui.y0) > TOLERANCE) return finir(false);
      appui.x = e.clientX; appui.y = e.clientY;
      if (appui.chaud) placer(appui.x, appui.y, parseFloat(zone.style.getPropertyValue('--hr')) || RAYON);
    };
    // Relâché : l'encre se refroidit et s'efface en 1,5 s
    function finir(revele) {
      clearTimeout(minuterie);
      const etait = appui && appui.chaud; appui = null;
      doc.documentElement.classList.remove('appui-encre');
      halo.style.opacity = '0';
      if (etait || revele) {
        zone.classList.add('refroidit'); zone.classList.remove('chauffe');
        effacer = setTimeout(() => zone.classList.remove('refroidit'), 1500);
      } else zone.classList.remove('chauffe');
    }
    zone.addEventListener('pointerdown', debut);
    doc.addEventListener('pointermove', bouge, true);
    doc.addEventListener('pointerup', e => { if (appui && e.pointerId === appui.id) finir(); }, true);
    doc.addEventListener('pointercancel', e => { if (appui && e.pointerId === appui.id) finir(); }, true);
    win.addEventListener('blur', () => { if (appui) finir(); });
  }

  racine.HarmoniaEncre = { demarrer, APPUI };
})(window);
