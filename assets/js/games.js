// Gad's Games: point at a window and it opens onto a silent clip of the game.
// On a phone the window you've scrolled to opens. The door picks a game for you.
(function () {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const games = [...document.querySelectorAll('.game')];
  let open = null;
  function show(g) {
    if (open === g) return;
    if (open) { open.classList.remove('is-open', 'is-live'); open.querySelector('video').pause(); }
    open = g;
    if (!g) return;
    g.classList.add('is-open');
    if (calm) return;
    const v = g.querySelector('video');
    v.currentTime = 0;
    v.play().then(() => { if (open === g) g.classList.add('is-live'); else v.pause(); }).catch(() => {});
  }
  const shut = g => { if (open === g) show(null); };
  games.forEach(g => {
    g.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(g); });
    g.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') shut(g); });
    g.addEventListener('focus', () => show(g));
    g.addEventListener('blur', () => shut(g));
  });
  if (matchMedia('(hover: none)').matches) {
    const seen = new IntersectionObserver(es => es.forEach(e => {
      const g = e.target.closest('.game');
      e.isIntersecting ? show(g) : shut(g);
    }), { rootMargin: '-25% 0px -25% 0px', threshold: 0.6 });
    games.forEach(g => seen.observe(g.querySelector('.window')));
  }

  // Counts which games get opened. Away from gadbaruch.com nothing is sent:
  // window.gameStats lists it instead.
  // The page is about to be left, so the count can't wait in PostHog's queue.
  const log = window.gameStats = [];
  function count(game, how) {
    const e = ['game_opened', { game, how }];
    log.push(e);
    if (location.hostname === 'gadbaruch.com') try { window.posthog.capture(...e, { send_instantly: true, transport: 'sendBeacon' }); } catch {}
  }
  games.forEach(g => g.addEventListener('click', () => count(g.dataset.game, 'window')));

  const keys = matchMedia('(hover: hover)').matches;
  document.querySelectorAll('[data-door]').forEach(b => b.addEventListener('click', () => {
    const pool = games.filter(g => keys || g.dataset.needs !== 'keyboard');
    const g = pool[Math.floor(Math.random() * pool.length)];
    count(g.dataset.game, 'door');
    location.href = g.href;
  }));
})();
