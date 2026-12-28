// INK: turns plain path descriptions into shaky pen drawings.
// Every drawing is inked three times with slightly different jitter; flipping
// between the three gives the "boiling line" of cheap hand-drawn animation.
const INK = '#17130f', PAPER = '#efe9db', FRAMES = 3, UNIT = 200;

const Ink = (() => {
  const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const noise = seed => { // smooth 1-D noise, -1..1
    const v = i => rng(seed + i * 7919)() * 2 - 1;
    return x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return v(i) * (1 - u) + v(i + 1) * u; };
  };

  const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const cache = new Map();
  function sample(d) {
    if (cache.has(d)) return cache.get(d);
    probe.setAttribute('d', d);
    const L = probe.getTotalLength(), n = Math.max(2, Math.ceil(L / 4)), pts = [];
    for (let i = 0; i <= n; i++) { const p = probe.getPointAtLength(L * i / n); pts.push([p.x, p.y]); }
    cache.set(d, pts);
    return pts;
  }

  // Shake a run of points. `boil` changes per frame, the main wobble does not.
  function shake(pts, seed, frame, amt = 1) {
    const a = noise(seed), b = noise(seed + 31), c = noise(seed + 77 + frame * 1301), e = noise(seed + 99 + frame * 1709);
    return pts.map(([x, y], i) => { const s = i * 4; return [x + (a(s / 30) * 2.1 + c(s / 17) * .9) * amt, y + (b(s / 30) * 2.1 + e(s / 17) * .9) * amt]; });
  }

  function pen(ctx, name, frame, mood, look) {
    let k = 0;
    const base = hash(name);
    const trace = pts => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); };
    const g = {
      mood,
      // s: one pen stroke. f = fill colour, w = nib width, c = ink colour, a = shakiness
      s(d, { f, w = 5, c = INK, a = 1 } = {}) {
        const seed = base + ++k * 101, closed = /z\s*$/i.test(d);
        const pts = shake(sample(d), seed, frame, a);
        if (f) { trace(pts); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); }
        if (!w) return;
        if (closed) for (let i = 1; i < Math.min(5, pts.length); i++) pts.push([pts[i][0] + 1.6, pts[i][1] - 1.4]); // overshoot the join
        const pr = noise(seed + 500), n = pts.length - 1;
        ctx.strokeStyle = c; ctx.lineCap = ctx.lineJoin = 'round';
        for (let i = 0; i < n; i++) {
          if (look === 'dotted' && n > 14 && i % 6 > 2) continue;
          const end = Math.min(1, .5 + Math.min(i, n - i) * .14);
          ctx.lineWidth = w * (1 + pr(i / 6) * .38) * end;
          ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i + 1][0], pts[i + 1][1]); ctx.stroke();
        }
      },
      e(x, y, rx, ry = rx, o) { g.s(`M${x - rx} ${y}a${rx} ${ry} 0 1 1 ${2 * rx} 0a${rx} ${ry} 0 1 1 ${-2 * rx} 0z`, o); },
      dot(x, y, r, c = INK) { g.e(x, y, r, r * .92, { f: c, w: 1.5, c, a: .35 }); },
      // hatch: lazy diagonal scribble inside a shape
      hatch(d, gap = 8, w = 2.6) {
        const pts = shake(sample(d), base + ++k * 101, frame);
        const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
        const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), h = y1 - y0;
        ctx.save(); trace(pts); ctx.closePath(); ctx.clip();
        for (let x = x0 - h; x < x1; x += gap) g.s(`M${x} ${y1}L${x + h} ${y0}`, { w });
        ctx.restore();
      },
      eye(x, y, r, look = [0, 0], side = 0, c = INK) {
        const t = Math.max(3, r * .3);
        if (mood === 'good') return g.s(`M${x - r} ${y + r * .4}Q${x} ${y - r * 1.5} ${x + r} ${y + r * .4}`, { w: t + 1.5, c, a: .4 });
        if (mood === 'bad') {
          if (side) return g.s(`M${x - r * side} ${y - r * .9}L${x + r * .7 * side} ${y}L${x - r * side} ${y + r * .9}`, { w: t + 1, c, a: .4 });
          g.s(`M${x - r} ${y - r}L${x + r} ${y + r}`, { w: t + 1, c, a: .4 });
          return g.s(`M${x + r} ${y - r}L${x - r} ${y + r}`, { w: t + 1, c, a: .4 });
        }
        const wide = mood === 'picked', R = wide ? r * 1.22 : r;
        g.e(x, y, R, R * 1.06, { f: PAPER, w: t, a: .6 });
        g.dot(x + (wide ? 0 : look[0] * r * .42), y + (wide ? 0 : look[1] * r * .42), r * (wide ? .3 : .43));
      },
      // eyes: a pair. `look` is the puzzle's visual clue and outranks the drawing.
      eyes(x1, y1, r1, x2, y2, r2, dir = [(base % 3 - 1) * .7, (base % 5 - 2) * .3], c = INK) {
        if (look === 'blank') return;
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, R = Math.max(r1, r2);
        if (look === 'cyclops') return g.eye(mx, my, R * 1.4, dir, 0, c);
        if (look === 'asleep' && (mood === 'idle' || mood === 'picked')) {
          [[x1, y1, r1], [x2, y2, r2]].forEach(([x, y, r], i) => {
            if (mood === 'picked' && i) return g.eye(x, y, r, dir, 0, c); // one eye peeks
            g.s(`M${x - r} ${y - 1}Q${x} ${y + r * 1.3} ${x + r} ${y - 1}`, { w: 5, c, a: .4 });
            for (const k of [-.6, 0, .6]) g.s(`M${x + r * k} ${y + r * .6}l${k * 6} ${r * .55}`, { w: 3, c, a: .2 });
          });
          return;
        }
        const E = [[x1, y1, r1, 1], [x2, y2, r2, -1]], calm = mood === 'idle' || mood === 'picked';
        if (look === 'shades') {
          for (const [x, y, , k] of E) { g.s(`M${x - R * 1.35} ${y - R * .9}L${x + R * 1.35} ${y - R * .9}Q${x + R * 1.3} ${y + R * 1.2} ${x} ${y + R * 1.2}Q${x - R * 1.3} ${y + R * 1.2} ${x - R * 1.35} ${y - R * .9}z`, { f: c, w: 4, c, a: .4 }); g.s(`M${x - R * .6} ${y - R * .3}l${R * .5} ${R * .6}`, { w: 3, c: c === INK ? PAPER : INK, a: .2 }); g.s(`M${x - k * R * 1.3} ${y - R * .7}L${x - k * R * 2.2} ${y - R * 1.1}`, { w: 5, c, a: .3 }); }
          return g.s(`M${x1} ${y1 - R * .8}L${x2} ${y2 - R * .8}`, { w: 6, c, a: .3 });
        }
        if (look === 'lovestruck' && calm) return E.forEach(([x, y]) => { const q = R * (mood === 'picked' ? 1.5 : 1.25); g.s(`M${x} ${y + q}Q${x - q * 1.7} ${y - q * .1} ${x - q * .8} ${y - q * .85}Q${x - q * .1} ${y - q} ${x} ${y - q * .25}Q${x + q * .1} ${y - q} ${x + q * .8} ${y - q * .85}Q${x + q * 1.7} ${y - q * .1} ${x} ${y + q}z`, { f: c, w: 3, c, a: .3 }); });
        if (look === 'dizzy' && calm) return E.forEach(([x, y]) => { const q = R * 1.3; let d = ''; for (let i = 0; i <= 26; i++) { const t = i * .6, u = q * i / 26; d += `${i ? 'L' : 'M'}${(x + Math.cos(t) * u).toFixed(1)} ${(y + Math.sin(t) * u).toFixed(1)}`; } g.e(x, y, q, q, { f: PAPER, w: 0 }); g.s(d, { w: 3.6, a: .3, c }); });
        if (look === 'crosseyed' && calm) return E.forEach(([x, y, , k]) => { g.e(x, y, R * 1.15, R * 1.2, { f: PAPER, w: 4, a: .5 }); g.dot(x + k * R * .62, y + R * .1, R * .42); });
        if (look === 'wink' && calm) { g.eye(x1, y1, R, dir, 1, c); g.s(`M${x2 - R} ${y2 - 1}Q${x2} ${y2 + R * 1.3} ${x2 + R} ${y2 - 1}`, { w: 5.5, c, a: .4 }); for (const k of [-.6, 0, .6]) g.s(`M${x2 + R * k} ${y2 + R * .6}l${k * 6} ${R * .55}`, { w: 3.4, c, a: .2 }); return; }
        if (look === 'eyepatch') {
          g.s(`M${x1 - R * 1.7} ${y1 - R * 1.9}L${x2 + R * 1.9} ${y2 + R * .1}`, { w: 4, c, a: .4 }); g.eye(x1, y1, r1, dir, 1, c);
          return g.s(`M${x2 - R * 1.25} ${y2 - R}L${x2 + R * 1.25} ${y2 - R * .7}Q${x2 + R * 1.2} ${y2 + R * 1.3} ${x2} ${y2 + R * 1.35}Q${x2 - R * 1.3} ${y2 + R * 1.1} ${x2 - R * 1.25} ${y2 - R}z`, { f: c, w: 4, c, a: .4 });
        }
        g.eye(x1, y1, r1, dir, 1, c); g.eye(x2, y2, r2, dir, -1, c);
        if (look === 'threeeyes') g.eye(mx, my - R * 2, R * .95, dir, 0, c);
        if (look === 'furious') { g.s(`M${x1 - R * 1.3} ${y1 - R * 2.1}L${x1 + R * 1.2} ${y1 - R * .9}`, { w: 8, c, a: .4 }); g.s(`M${x2 + R * 1.3} ${y2 - R * 2.1}L${x2 - R * 1.2} ${y2 - R * .9}`, { w: 8, c, a: .4 }); }
        if (look === 'clown') { const y = Math.max(y1, y2) + R * 1.15; g.dot(mx, y, R * .95, c); g.s(`M${mx - R * .45} ${y - R * .3}q${R * .1} ${-R * .3} ${R * .4} ${-R * .3}`, { w: 3, c: c === INK ? PAPER : INK, a: .2 }); }
        if (look === 'lipstick') { const y = Math.max(y1, y2) + R * 2.05, q = R * 1.35; g.s(`M${mx - q} ${y}Q${mx - q * .5} ${y - q * .85} ${mx} ${y - q * .35}Q${mx + q * .5} ${y - q * .85} ${mx + q} ${y}Q${mx} ${y + q * 1.2} ${mx - q} ${y}z`, { f: c, w: 3, c, a: .3 }); g.s(`M${mx - q * .75} ${y}Q${mx} ${y + q * .18} ${mx + q * .75} ${y}`, { w: 2.4, c: c === INK ? PAPER : INK, a: .2 }); }
        if (look === 'crying') for (const [x, y, r] of [[x1, y1, r1], [x2, y2, r2]]) {
          g.s(`M${x - r * .45} ${y + r * 1.1}Q${x - r * .8} ${y + r * 2.2} ${x - r * .5} ${y + r * 3.2}`, { w: 3, c, a: .4 });
          g.s(`M${x + r * .5} ${y + r * 1.1}Q${x + r * .8} ${y + r * 1.8} ${x + r * .5} ${y + r * 2.4}`, { w: 3, c, a: .4 });
          g.s(`M${x} ${y + r * 2.5}q${-r * .9} ${r * 1.5} 0 ${r * 1.7}q${r * .9} ${-r * .3} 0 ${-r * 1.7}z`, { f: PAPER, w: 3.4, c, a: .3 });
        }
        if (look === 'moustache') {
          const y = Math.max(y1, y2) + R * 1.75, k = R * 1.15;
          g.s(`M${mx} ${y - k * .35}Q${mx - k * 1.2} ${y - k} ${mx - k * 1.9} ${y + k * .1}Q${mx - k * 2.5} ${y + k * .5} ${mx - k * 2.7} ${y - k * .3}Q${mx - k * 2.5} ${y + k * 1.2} ${mx - k * 1.2} ${y + k * .9}Q${mx - k * .3} ${y + k * .8} ${mx} ${y + k * .3}Q${mx + k * .3} ${y + k * .9} ${mx + k * 1.3} ${y + k * .85}Q${mx + k * 2.5} ${y + k} ${mx + k * 2.7} ${y - k * .4}Q${mx + k * 2.4} ${y + k * .4} ${mx + k * 1.9} ${y}Q${mx + k * 1.1} ${y - k} ${mx} ${y - k * .35}z`, { f: INK, w: 3, a: .5 });
        }
      },
      // face: lopsided eyes, plus a mouth unless told otherwise
      face(x, y, s, mouth, dir, c = INK) {
        const odd = base % 2;
        g.eyes(x - s * 1.25, y + (odd ? 2 : 0), odd ? s : s * .8, x + s * 1.2, y - (odd ? 0 : 2), odd ? s * .78 : s, dir, c);
        if (!mouth || look === 'blank' || look === 'moustache' || look === 'lipstick') return;
        const m = y + s * (look === 'cyclops' ? 2.3 : look === 'clown' ? 2.9 : 1.95), o = { w: 4, c, a: .5 };
        if (look === 'crying' || look === 'furious') mouth = 'frown';
        if (mouth === 'o') g.e(x, m, s * .34, s * .42, { f: c, w: 3, c, a: .4 });
        else g.s(`M${x - s * .75} ${m}Q${x} ${m + s * ({ smile: .8, frown: -.8, flat: .12 })[mouth]} ${x + s * .8} ${m - 2}`, o);
      },
      // tongue: hangs off a mouth line centred on x,y
      tongue(x, y, w, len, lean = 0) {
        g.s(`M${x - w} ${y - 4}Q${x} ${y + 9} ${x + w * 1.1} ${y - 6}`, { w: 5, a: .5 });
        const a = x - w * .5, b = x + w * .62;
        g.s(`M${a} ${y + 1}C${a - 3 + lean} ${y + len * .7} ${a - 1 + lean} ${y + len} ${(a + b) / 2 + lean} ${y + len}C${b + 3 + lean} ${y + len} ${b + 3 + lean} ${y + len * .6} ${b} ${y}`, { f: PAPER, w: 4.6, a: .5 });
        g.s(`M${(a + b) / 2} ${y + 5}Q${(a + b) / 2 + lean * .4} ${y + len * .4} ${(a + b) / 2 + lean * .7} ${y + len * .68}`, { w: 3, a: .4 });
      }
    };
    return g;
  }

  // Paint a drawing (all frames side by side) onto a canvas.
  function paint(cv, name, mood = 'idle', look = '', px = 256) {
    const fn = ART[name].draw, vw = ART[name].vw || UNIT;
    const fw = Math.round(px * vw / UNIT);
    cv.width = fw * FRAMES; cv.height = px;
    const ctx = cv.getContext('2d');
    for (let f = 0; f < FRAMES; f++) {
      ctx.save();
      ctx.beginPath(); ctx.rect(f * fw, 0, fw, px); ctx.clip();
      ctx.translate(f * fw, 0); ctx.scale(px / UNIT, px / UNIT);
      if (look === 'flipped') { ctx.translate(vw, UNIT); ctx.rotate(Math.PI); }
      if (look === 'sideways') { ctx.translate(vw, 0); ctx.rotate(Math.PI / 2); }
      if (look === 'tiny') { ctx.translate(vw * .27, UNIT * .4); ctx.scale(.46, .46); }
      fn(pen(ctx, name, f, mood, look));
      if (look === 'bitten') { // three round bites out of the edge, with an inked rim
        const [bx, by] = ART[name].bite || [168, 60], B = [[0, -20, 19], [-14, 4, 19], [4, 24, 18]];
        for (const [op, k] of [['source-atop', 5], ['destination-out', 0]]) { ctx.globalCompositeOperation = op; ctx.fillStyle = INK; ctx.beginPath(); for (const [x, y, q] of B) { ctx.moveTo(bx + x + q + k, by + y); ctx.arc(bx + x, by + y, q + k, 0, 7); } ctx.moveTo(bx + 60, by - 40); ctx.rect(bx, by - 34 - k, 60, 72 + 2 * k); ctx.fill(); }
        ctx.globalCompositeOperation = 'source-over';
      }
      // bad photocopier: toner drops out in specks
      const r = rng(hash(name) + 5);
      ctx.globalCompositeOperation = 'destination-out';
      for (let i = 0; i < 150; i++) { ctx.beginPath(); ctx.arc(r() * vw, r() * UNIT, .35 + r() * r() * 1.3, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    if (look === 'negative') { // swap ink and paper, then lay it on a black scrap
      const im = ctx.getImageData(0, 0, cv.width, px), D = im.data, A = [23, 19, 15], B = [239, 233, 219];
      for (let i = 0; i < D.length; i += 4) if (D[i + 3]) { const t = Math.min(1, Math.max(0, (D[i] - 23) / 216)); for (let j = 0; j < 3; j++) D[i + j] = B[j] + (A[j] - B[j]) * t; }
      ctx.putImageData(im, 0, 0); ctx.globalCompositeOperation = 'destination-over'; ctx.fillStyle = INK;
      for (let f = 0; f < FRAMES; f++) { const r = rng(hash(name) + f), j = () => (r() - .5) * px * .03, o = f * fw, a = px * .03, z = px * .97; ctx.beginPath(); ctx.moveTo(o + a + j(), a + j()); ctx.lineTo(o + px * .5, a + j()); ctx.lineTo(o + z + j(), a + j()); ctx.lineTo(o + z + j(), px * .5); ctx.lineTo(o + z + j(), z + j()); ctx.lineTo(o + px * .4, z + j()); ctx.lineTo(o + a + j(), z + j()); ctx.fill(); }
      ctx.globalCompositeOperation = 'source-over';
    }
  }

  // A shaky line through points as SVG path data (pixel units).
  function line(pts, seed = 1, amp = 2.5) {
    const a = noise(seed), b = noise(seed + 9); let d = '', s = 0;
    pts.forEach((p, i) => {
      if (!i) { d = `M${p[0]} ${p[1]}`; return; }
      const q = pts[i - 1], L = Math.hypot(p[0] - q[0], p[1] - q[1]), n = Math.max(1, Math.round(L / 9));
      for (let j = 1; j <= n; j++) { s++; d += `L${(q[0] + (p[0] - q[0]) * j / n + a(s / 3) * amp).toFixed(1)} ${(q[1] + (p[1] - q[1]) * j / n + b(s / 3) * amp).toFixed(1)}`; }
    });
    return d;
  }
  return { paint, line, rng, noise };
})();
