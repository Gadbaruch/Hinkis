// Games: point at a picture and it plays a silent clip of the game.
// On a phone the picture you have scrolled to plays.
(function () {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let live = null;
  function show(pic) {
    if (live === pic) return;
    if (live) { live.classList.remove('is-live'); live.querySelector('video').pause(); }
    live = pic;
    if (!pic || calm) return;
    const v = pic.querySelector('video');
    v.currentTime = 0;
    v.play().then(() => { if (live === pic) pic.classList.add('is-live'); else v.pause(); }).catch(() => {});
  }
  const hide = pic => { if (live === pic) show(null); };
  const pics = document.querySelectorAll('.game-pic');
  pics.forEach(p => {
    p.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(p); });
    p.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(p); });
  });
  if (matchMedia('(hover: none)').matches) {
    const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? show(e.target) : hide(e.target)), { rootMargin: '-15% 0px -15% 0px', threshold: .8 });
    pics.forEach(p => seen.observe(p));
  }

  // Counts which games get opened. Away from gadbaruch.com nothing is sent:
  // window.gameStats lists it instead.
  // The page is about to be left, so the count can't wait in PostHog's queue.
  const log = window.gameStats = [];
  document.querySelectorAll('[data-game]').forEach(a => a.addEventListener('click', () => {
    const e = ['game_opened', { game: a.dataset.game, how: a.classList.contains('btn') ? 'button' : 'picture' }];
    log.push(e);
    if (location.hostname === 'gadbaruch.com') try { window.posthog.capture(...e, { send_instantly: true, transport: 'sendBeacon' }); } catch {}
  }));
})();
