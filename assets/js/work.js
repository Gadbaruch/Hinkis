// What I do: five rows, one open at a time, each with a few projects.
// The mouse opens a row by resting on it; touch and keyboard open it by
// pressing. On wide screens the stack keeps its height, so the row under the
// mouse never slides away from it. A project shows a short silent loop while you
// point at it. Only the highlights are here; the last block leads to the rest.
(function () {
  const parts = [...document.querySelectorAll('.job')].map(r => ({
    r, b: r.querySelector('.job-title'), more: r.querySelector('.job-more'), strip: r.querySelector('.slides'),
  }));
  if (!parts.length) return;
  const wide = matchMedia('(min-width: 901px)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = matchMedia('(hover: none)').matches;

  // ── Loops ──────────────────────────────────────────────────
  // Nothing downloads until it is first shown.
  let showing = null;
  function show(slide) {
    if (showing === slide) return;
    if (showing) { showing.classList.remove('is-live'); showing.querySelector('video')?.pause(); }
    showing = slide;
    const v = slide && slide.querySelector('video');
    if (!v || calm) return;
    v.currentTime = 0;
    v.play().then(() => { if (showing === slide) slide.classList.add('is-live'); else v.pause(); }).catch(() => {});
  }

  // ── Rows ───────────────────────────────────────────────────
  function set(p, on) {
    if (!on && showing && p.r.contains(showing)) show(null);
    p.r.classList.toggle('is-open', on);
    p.b.setAttribute('aria-expanded', on);
    p.more.inert = !on;
  }
  const told = p => document.dispatchEvent(new CustomEvent('gad:row', { detail: p.r }));   // home-stats.js counts it
  const open = p => { if (!p.r.classList.contains('is-open')) { parts.forEach(q => set(q, q === p)); told(p); } };
  let wait = 0;
  parts.forEach(p => {
    p.r.addEventListener('pointerenter', e => {
      clearTimeout(wait);
      // A short rest first, so crossing the list does not set everything off.
      if (e.pointerType === 'mouse' && wide.matches) wait = setTimeout(open, 90, p);
    });
    p.r.addEventListener('pointerleave', () => clearTimeout(wait));
    p.b.addEventListener('click', () => {
      // Stacked on a phone, rows open and close on their own: closing one above
      // would pull the page from under the finger.
      if (wide.matches) return open(p);
      const on = !p.r.classList.contains('is-open');
      set(p, on);
      if (on) told(p);
    });

    // ── The highlights ────────────────────────────────────────────
    const slides = [...p.strip.querySelectorAll('.slide')];
    slides.forEach(s => {
      s.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(s); });
      s.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && showing === s) show(null); });
      s.addEventListener('focusin', () => show(s));
      s.addEventListener('focusout', () => { if (showing === s) show(null); });
    });

    if (touch) {
      const seen = new IntersectionObserver(es => es.forEach(e => {
        if (wide.matches) return;
        if (e.isIntersecting) show(e.target); else if (showing === e.target) show(null);
      }), { threshold: 0.8 });
      slides.forEach(s => seen.observe(s));
    }
  });
  wide.addEventListener('change', () => {
    if (!wide.matches) return;
    const first = parts.find(p => p.r.classList.contains('is-open')) || parts[0];
    parts.forEach(q => set(q, q === first));
  });
})();
