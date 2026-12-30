/* The Dirty Honkers pixel trio: they dance silently, tap one to hear its loop. */
(function () {
  const box = document.querySelector('.music-hero-art');
  if (!box) return;
  const base = '/assets/video/honkers/';
  const band = [
    ['screechy', 'Screechy 2 Shoes Taylor', 'the singer'],
    ['flappy', 'Flapjack Melone', 'the sax player'],
    ['neckbreaka', 'DJ Neckbreaka', 'the keytar player'],
  ];
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const style = document.createElement('style');
  style.textContent = `
    .music-hero-art.hk { display: flex; flex-direction: column; justify-content: center; align-items: stretch; gap: .75rem;
      padding: 1rem; background: #fff; min-height: 0; }
    .hk-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: .5rem; }
    .hk-one { appearance: none; background: none; border: 3px solid transparent; padding: 0; cursor: pointer;
      display: flex; flex-direction: column;
      font: 400 clamp(.9rem, 4.4vw, 1.25rem)/1 var(--font-display); letter-spacing: .04em; color: var(--ink); min-width: 0; }
    .hk-one video { display: block; width: 100%; aspect-ratio: 1; }
    .hk-one span { flex: 1; padding: .45rem 0; text-wrap: balance; }
    .hk-one:hover { border-color: var(--line-strong); }
    .hk-one:focus-visible { outline: 3px solid var(--aqua); outline-offset: 2px; }
    .hk-one[aria-pressed="true"] { border-color: var(--ink); }
    .hk-one[aria-pressed="true"] span { background: var(--yellow); }
    .music-hero-art .hk-hint { margin: 0; max-width: none; text-align: center; font: 400 .85rem/1.4 var(--font-body); color: var(--ink-2); }
  `;
  document.head.append(style);

  box.className += ' hk';
  box.innerHTML = `<div class="hk-row">${band.map(([id, name, role]) => `
    <button class="hk-one" type="button" aria-pressed="false" aria-label="Play ${name}, ${role}">
      <video src="${base}${id}.mp4" poster="${base}${id}.jpg" muted loop playsinline preload="${calm ? 'none' : 'auto'}"></video>
      <span>${name}</span>
    </button>`).join('')}</div><p class="hk-hint">Tap one to hear them play.</p>`;

  const buttons = [...box.querySelectorAll('.hk-one')];
  const idle = (b) => {
    const v = b.firstElementChild;
    b.setAttribute('aria-pressed', 'false');
    v.muted = true;
    if (calm) v.pause(); else v.play().catch(() => {});
  };
  buttons.forEach((b) => {
    if (!calm) idle(b);
    b.addEventListener('click', () => {
      const wasOn = b.getAttribute('aria-pressed') === 'true';
      buttons.forEach(idle);
      if (wasOn) return;
      const v = b.firstElementChild;
      v.currentTime = 0;
      v.muted = false;
      v.play().then(() => b.setAttribute('aria-pressed', 'true')).catch(() => idle(b));
    });
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) buttons.forEach(idle); });
})();
