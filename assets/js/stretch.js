// Stretch: type and panels that give way under the pointer.
// Used by every section of the home page. home.js borrows the glyph fitting.
(function () {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FONTS = [
    { css: "400 200px 'Bebas Neue'", style: '400 200px "Bebas Neue"' },
    { css: "italic 700 200px 'Cormorant Garamond'", style: 'italic 700 200px "Cormorant Garamond"' },
    { css: "400 200px 'Alfa Slab One'", style: '400 200px "Alfa Slab One"' },
    { css: "800 200px 'Syne'", style: '800 200px "Syne"' },
  ];
  const NS = 'http://www.w3.org/2000/svg';
  const pen = document.createElement('canvas').getContext('2d');

  function glyph(str) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const text = document.createElementNS(NS, 'text');
    text.textContent = str;
    svg.append(text);
    return { svg, text, str };
  }
  // Crop the viewBox to the ink itself, so the type fills its box exactly.
  function fit(g, font) {
    pen.font = FONTS[font].css;
    const m = pen.measureText(g.str);
    const l = m.actualBoundingBoxLeft, up = m.actualBoundingBoxAscent;
    g.svg.setAttribute('viewBox', [-l, -up, l + m.actualBoundingBoxRight, up + m.actualBoundingBoxDescent].join(' '));
    g.text.style.font = FONTS[font].style;
  }

  const loaded = Promise.all(FONTS.map(f => document.fonts.load(f.css, 'GADBaruchHinkis')));
  const ready = Promise.race([loaded, new Promise(r => setTimeout(r, 2500))]).catch(() => {});
  const refit = [];
  loaded.then(() => refit.forEach(f => f())).catch(() => {});

  const bell = (d, s) => Math.exp(-(d * d) / (2 * s * s));

  // One pointer for the page, in client pixels.
  let mouse = null;
  addEventListener('pointermove', e => { mouse = { x: e.clientX, y: e.clientY }; }, { passive: true });
  addEventListener('pointerdown', e => { mouse = { x: e.clientX, y: e.clientY }; }, { passive: true });
  addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') mouse = null; });
  addEventListener('pointercancel', () => { mouse = null; });
  document.documentElement.addEventListener('pointerleave', () => { mouse = null; });

  // Springs a list of tracks toward weights that swell near the pointer.
  function track(items, gain, sigma) {
    const w = items.map(() => 1), v = items.map(() => 0);
    return {
      w,
      // Nothing moves on its own: with no pointer (at === null) it eases home and stops.
      step(at, near) {
        let moving = false;
        items.forEach((base, i) => {
          const target = at === null ? 1 : 0.8 + gain * bell(at * items.length - i - 0.5, sigma) * near;
          v[i] = (v[i] + (target - w[i]) * 0.055) * 0.8;
          w[i] = Math.max(0.2, w[i] + v[i]);
          if (Math.abs(v[i]) > 0.0004 || Math.abs(target - w[i]) > 0.002) moving = true;
        });
        return moving;
      },
      css: () => items.map((base, i) => `minmax(0,${(base * w[i] * 100).toFixed(2)}fr)`).join(' '),
    };
  }

  const over = b => !!mouse && mouse.x >= b.left && mouse.x <= b.right && mouse.y >= b.top && mouse.y <= b.bottom;

  const live = new Set();
  let raf = 0;
  function frame() {
    raf = 0;
    live.forEach(f => f());
    if (live.size && !document.hidden) raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!raf && live.size && !document.hidden) raf = requestAnimationFrame(frame); };
  document.addEventListener('visibilitychange', wake);
  function whileSeen(el, f) {
    new IntersectionObserver(seenList => { const e = seenList[seenList.length - 1]; e.isIntersecting ? live.add(f) : live.delete(f); wake(); }).observe(el);
  }

  // <h2 data-type="[rows]"> : a row is a list of [text, font, base width?, class?].
  // The real heading text stays in the page for readers and search engines.
  document.querySelectorAll('[data-type]').forEach(el => {
    const spec = JSON.parse(el.dataset.type);
    const box = document.createElement('div');
    box.className = 'type ' + (el.dataset.typeClass || '');
    box.setAttribute('aria-hidden', 'true');
    const glyphs = [];
    const rows = spec.map(r => {
      const row = document.createElement('div');
      row.className = 'type-row';
      r.forEach(([str, font, , cls]) => {
        const g = glyph(str), cell = document.createElement('span');
        cell.className = 'type-cell ' + (cls || '');
        cell.append(g.svg); row.append(cell);
        glyphs.push([g, font]);
      });
      box.append(row);
      return { el: row, cols: track(r.map(c => c[2] || 1), 1.9, 0.8) };
    });
    const heights = track(rows.map(() => 1), 1.1, 0.8);
    const paint = () => {
      box.style.gridTemplateRows = heights.css();
      rows.forEach(r => { r.el.style.gridTemplateColumns = r.cols.css(); });
    };
    ready.then(() => {
      const dress = () => glyphs.forEach(([g, f]) => fit(g, f));
      dress(); refit.push(dress); paint();
      el.classList.add('type-source');
      el.after(box);
      if (calm) return;
      whileSeen(box, () => {
        const b = box.getBoundingClientRect(), inside = over(b);
        const x = inside ? (mouse.x - b.left) / b.width : null;
        const y = inside ? (mouse.y - b.top) / b.height : null;
        let moving = heights.step(y, 1);
        rows.forEach((r, i) => { moving = r.cols.step(x, inside ? 0.35 + 0.65 * bell(y * rows.length - i - 0.5, 0.8) : 1) || moving; });
        if (!moving) return;
        paint();
      });
    });
  });

  // [data-panels] : children share the width and swell near the pointer.
  document.querySelectorAll('[data-panels]').forEach(el => {
    const kids = [...el.children];
    const cols = track(kids.map(() => 1), +el.dataset.panels || 1.4, 0.75);
    if (calm) return;
    whileSeen(el, () => {
      if (getComputedStyle(el).getPropertyValue('--stacked').trim() === '1') {
        kids.forEach(k => { k.style.flexGrow = ''; });
        return;
      }
      const b = el.getBoundingClientRect();
      const f = kids.findIndex(k => k.matches(':focus-visible, :has(:focus-visible)'));
      const at = f >= 0 ? (f + 0.5) / kids.length : over(b) ? (mouse.x - b.left) / b.width : null;
      if (!cols.step(at, 1)) return;
      kids.forEach((k, i) => { k.style.flexGrow = cols.w[i].toFixed(4); });
    });
  });

  // [data-stack] : children share the height and swell near the pointer.
  document.querySelectorAll('[data-stack]').forEach(el => {
    const kids = [...el.children], rows = track(kids.map(() => 1), +el.dataset.stack || 1.4, 0.7);
    if (calm) return;
    whileSeen(el, () => {
      if (getComputedStyle(el).getPropertyValue('--stacked').trim() === '1') { el.style.gridTemplateRows = ''; return; }
      const b = el.getBoundingClientRect(), f = kids.findIndex(k => k.matches(':focus-visible'));
      const at = f >= 0 ? (f + 0.5) / kids.length : over(b) ? (mouse.y - b.top) / b.height : null;
      if (rows.step(at, 1)) el.style.gridTemplateRows = rows.css();
    });
  });

  // [data-fit="font"] : one word that always fills the width of its panel.
  document.querySelectorAll('[data-fit]').forEach(el => {
    const g = glyph(el.textContent.trim()), font = +el.dataset.fit;
    ready.then(() => {
      fit(g, font); refit.push(() => fit(g, font));
      const box = document.createElement('div');
      box.className = 'fit'; box.setAttribute('aria-hidden', 'true');
      box.append(g.svg);
      el.classList.add('type-source'); el.after(box);
    });
  });

  window.Stretch = { FONTS, glyph, fit, ready, loaded, calm };
})();
