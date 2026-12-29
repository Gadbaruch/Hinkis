// Gad's face as a cut-up. Hair, each eye, nose, jaw and outfit come from
// different shows, videos and tours, lined up on the same eyes and mouth, so
// any mix still makes one face. Around it: scenes from the projects.
//
// Hover a section and it cuts quickly between versions; leave and it stays on
// the last one. Click and everything changes. Each new piece lands with a tiny
// pop, over in a tenth of a second; apart from that nothing moves or scales.
//
// ?face=slices shows the other edit: three full-width slices, in line with
// the three rows of the name.
(function () {
  const box = document.getElementById('face');
  if (!box) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sliced = new URLSearchParams(location.search).get('face') === 'slices';
  const root = new URL('../images/collage/', document.currentScript.src).href;
  const CUT_MS = 110, SCENE_MS = 260;
  const FLOOR = 1110;            // sheet y that sits on the bottom of the panel
  // cuts: f file, then x y w h on a 1000 wide sheet with the eyes at y 520.
  const SHEET = {
    cuts: {
      hair: [
        { f: "hair-portraitA.webp", x: 131, y: -36, w: 744, h: 493 },
        { f: "hair-neon.webp", x: 59, y: -3, w: 860, h: 483 },
        { f: "hair-straw.webp", x: 93, y: 1, w: 974, h: 480 },
        { f: "hair-fedora.webp", x: 39, y: -42, w: 809, h: 499 },
        { f: "hair-visor.webp", x: 181, y: 46, w: 588, h: 402 },
        { f: "hair-green.webp", x: 117, y: 84, w: 828, h: 382 },
        { f: "hair-host.webp", x: 188, y: 118, w: 669, h: 357 },
        { f: "hair-smirk.webp", x: 223, y: 107, w: 518, h: 341 },
        { f: "hair-station.webp", x: 213, y: 42, w: 697, h: 431 },
        { f: "hair-noodle.webp", x: 114, y: 79, w: 709, h: 390 },
      ],
      eyel: [
        { f: "eyel-neon.webp", x: 122, y: 346, w: 411, h: 346 },
        { f: "eyel-portraitA.webp", x: 142, y: 347, w: 377, h: 336 },
        { f: "eyel-visor.webp", x: 229, y: 342, w: 313, h: 360 },
        { f: "eyel-bath.webp", x: 210, y: 358, w: 324, h: 336 },
        { f: "eyel-green.webp", x: 128, y: 354, w: 408, h: 328 },
        { f: "eyel-red.webp", x: 251, y: 344, w: 287, h: 342 },
        { f: "eyel-blue.webp", x: 131, y: 349, w: 389, h: 331 },
        { f: "eyel-sydney.webp", x: 118, y: 353, w: 413, h: 347 },
        { f: "eyel-night.webp", x: 229, y: 368, w: 304, h: 330 },
        { f: "eyel-noodle.webp", x: 147, y: 346, w: 382, h: 343 },
        { f: "eyel-fedora.webp", x: 131, y: 358, w: 401, h: 330 },
        { f: "eyel-smirk.webp", x: 223, y: 343, w: 304, h: 359 },
        { f: "eyel-straw.webp", x: 123, y: 351, w: 412, h: 348 },
      ],
      eyer: [
        { f: "eyer-portraitA.webp", x: 473, y: 346, w: 387, h: 350 },
        { f: "eyer-visor.webp", x: 483, y: 338, w: 318, h: 363 },
        { f: "eyer-green.webp", x: 466, y: 338, w: 429, h: 366 },
        { f: "eyer-bath.webp", x: 474, y: 360, w: 416, h: 321 },
        { f: "eyer-neon.webp", x: 483, y: 362, w: 392, h: 342 },
        { f: "eyer-blue.webp", x: 477, y: 362, w: 337, h: 326 },
        { f: "eyer-night.webp", x: 473, y: 364, w: 311, h: 319 },
        { f: "eyer-straw.webp", x: 470, y: 344, w: 421, h: 351 },
        { f: "eyer-station.webp", x: 478, y: 339, w: 419, h: 343 },
        { f: "eyer-noodle.webp", x: 480, y: 348, w: 356, h: 336 },
        { f: "eyer-tongue.webp", x: 476, y: 348, w: 253, h: 356 },
        { f: "eyer-train.webp", x: 468, y: 352, w: 268, h: 327 },
        { f: "eyer-red.webp", x: 469, y: 360, w: 420, h: 324 },
      ],
      nose: [
        { f: "nose-blue.webp", x: 391, y: 511, w: 220, h: 203 },
        { f: "nose-portraitA.webp", x: 376, y: 513, w: 234, h: 199 },
        { f: "nose-smirk.webp", x: 373, y: 500, w: 253, h: 213 },
        { f: "nose-host.webp", x: 394, y: 507, w: 214, h: 206 },
        { f: "nose-tongue.webp", x: 371, y: 496, w: 246, h: 217 },
        { f: "nose-train.webp", x: 381, y: 503, w: 243, h: 192 },
      ],
      jaw: [
        { f: "jaw-neon.webp", x: 162, y: 611, w: 682, h: 512 },
        { f: "jaw-portraitA.webp", x: 168, y: 606, w: 658, h: 517 },
        { f: "jaw-blue.webp", x: 120, y: 614, w: 746, h: 511 },
        { f: "jaw-straw.webp", x: 201, y: 598, w: 688, h: 546 },
        { f: "jaw-tongue.webp", x: 180, y: 606, w: 662, h: 518 },
        { f: "jaw-host.webp", x: 194, y: 619, w: 623, h: 506 },
        { f: "jaw-train.webp", x: 181, y: 607, w: 612, h: 504 },
        { f: "jaw-station.webp", x: 117, y: 617, w: 761, h: 522 },
        { f: "jaw-smirk.webp", x: 184, y: 618, w: 614, h: 521 },
        { f: "jaw-mic.webp", x: 137, y: 613, w: 723, h: 521 },
      ],
      body: [
        { f: "body-portraitA.webp", x: -129, y: 848, w: 1147, h: 490 },
        { f: "body-green.webp", x: -128, y: 856, w: 1249, h: 472 },
        { f: "body-blue.webp", x: -128, y: 848, w: 1250, h: 342 },
        { f: "body-straw.webp", x: 33, y: 867, w: 1087, h: 469 },
        { f: "body-fedora.webp", x: -122, y: 860, w: 1252, h: 464 },
        { f: "body-smirk.webp", x: -118, y: 851, w: 1138, h: 477 },
      ],
    },
    slices: {
      hair: ["slice-hair-portraitA.webp", "slice-hair-neon.webp", "slice-hair-straw.webp", "slice-hair-fedora.webp", "slice-hair-visor.webp", "slice-hair-tilt.webp", "slice-hair-green.webp", "slice-hair-host.webp", "slice-hair-smirk.webp", "slice-hair-station.webp", "slice-hair-noodle.webp", "slice-hair-blue.webp", "slice-hair-tongue.webp", "slice-hair-night.webp", "slice-hair-train.webp", "slice-hair-red.webp"],
      eyes: ["slice-eyes-neon.webp", "slice-eyes-portraitA.webp", "slice-eyes-visor.webp", "slice-eyes-green.webp", "slice-eyes-bath.webp", "slice-eyes-red.webp", "slice-eyes-blue.webp", "slice-eyes-night.webp", "slice-eyes-straw.webp", "slice-eyes-station.webp", "slice-eyes-noodle.webp", "slice-eyes-fedora.webp", "slice-eyes-smirk.webp", "slice-eyes-host.webp", "slice-eyes-tongue.webp", "slice-eyes-train.webp", "slice-eyes-tilt.webp", "slice-eyes-mic.webp"],
      mouth: ["slice-mouth-portraitA.webp", "slice-mouth-neon.webp", "slice-mouth-blue.webp", "slice-mouth-straw.webp", "slice-mouth-tongue.webp", "slice-mouth-host.webp", "slice-mouth-train.webp", "slice-mouth-station.webp", "slice-mouth-smirk.webp", "slice-mouth-green.webp", "slice-mouth-fedora.webp", "slice-mouth-mic.webp", "slice-mouth-night.webp", "slice-mouth-tilt.webp"],
    },
    scenes: [
      { f: "scene-band2.webp", label: "Dirty Honkers" },
      { f: "scene-band1.webp", label: "Dirty Honkers" },
      { f: "scene-bbb.webp", label: "Dirty Honkers" },
      { f: "scene-stage.webp", label: "Dirty Honkers" },
      { f: "scene-kuli3.webp", label: "Dirty Honkers" },
      { f: "scene-coupole.webp", label: "Dirty Honkers" },
      { f: "scene-beats1.webp", label: "Abagada" },
      { f: "scene-beats3.webp", label: "Abagada" },
      { f: "scene-jambl-hero.webp", label: "Jambl" },
      { f: "scene-jambl-appstore-1.webp", label: "Jambl" },
      { f: "scene-chordmaster.webp", label: "ChordMaster" },
      { f: "scene-livequantizer.webp", label: "LiveQuantizer" },
      { f: "scene-superscaler.webp", label: "SuperScaler" },
      { f: "scene-waverider.webp", label: "WaveRider" },
      { f: "scene-patchworld-hero.webp", label: "PatchWorld" },
      { f: "scene-pw1.webp", label: "PatchWorld" },
      { f: "scene-pw2.webp", label: "PatchWorld" },
      { f: "scene-pw3.webp", label: "PatchWorld" },
      { f: "scene-pw4.webp", label: "PatchWorld" },
      { f: "scene-pw5.webp", label: "PatchWorld" },
      { f: "scene-pw6.webp", label: "PatchWorld" },
      { f: "scene-pw8.webp", label: "PatchWorld" },
      { f: "scene-xr.webp", label: "PatchWorld live" },
      { f: "scene-pj1.webp", label: "Polyjam" },
    ],
  };
  const COLOURS = ['--yellow', '--magenta', '--aqua', '--purple'];
  const any = n => Math.floor(Math.random() * n);

  const images = new Map();
  function load(f) {
    if (!images.has(f)) {
      const i = new Image();
      i.src = root + f; i.alt = ''; i.draggable = false;
      images.set(f, i.decode().then(() => i));
    }
    return images.get(f);
  }

  // The pop: barely bigger and barely tilted, then straight back in line.
  const POP = { ms: 100, scale: 1.03, tilt: 1.2 };
  function pop(el) {
    if (calm || !box.classList.contains('is-live')) return;
    const tilt = (Math.random() < .5 ? -1 : 1) * POP.tilt;
    el.animate([{ transform: `scale(${POP.scale}) rotate(${tilt}deg)` }, { transform: 'none' }], { duration: POP.ms, easing: 'ease-out' });
  }

  // A section holds one picture at a time out of its pool.
  function section(pool, holder, dress) {
    const s = { pool, holder, n: -1, at: 0 };
    s.show = n => {
      s.n = n;
      const d = pool[n];
      return load(d.f).then(img => {
        if (s.n !== n) return;
        // The same picture may still be up in another section, so use a copy.
        const el = img.isConnected ? img.cloneNode() : img;
        holder.querySelector('img')?.remove();
        holder.append(el);
        dress(el, d, holder);
      }).catch(() => {});
    };
    s.next = () => {
      let n;
      do n = any(pool.length); while (pool.length > 1 && (n === s.n || (s.clash && s.clash(n))));
      return s.show(n);
    };
    return s;
  }
  const holder = cls => { const h = document.createElement('span'); h.className = cls; box.append(h); return h; };

  // ── Project scenes, two columns either side of a flat colour ─
  const scenes = ['scene tl', 'scene bl', 'scene tr', 'scene br'].map(c => {
    const h = holder(c), tag = document.createElement('b');
    h.append(tag);
    return section(SHEET.scenes, h, (el, d) => { tag.textContent = d.label; });
  });
  // Four different projects at any time.
  scenes.forEach(s => { s.clash = n => scenes.some(o => o !== s && o.n >= 0 && SHEET.scenes[o.n].label === SHEET.scenes[n].label); });

  // ── The face ───────────────────────────────────────────────
  let W = 0, H = 0, k = 1, ox = 0, oy = 0;
  const face = {};
  if (sliced) {
    ['hair', 'eyes', 'mouth'].forEach(n => {
      face[n] = section(SHEET.slices[n].map(f => ({ f })), holder('slice ' + n), () => {});
    });
  } else {
    ['body', 'jaw', 'hair', 'eyel', 'eyer', 'nose'].forEach(n => {
      face[n] = section(SHEET.cuts[n], holder('cut'), (el, d) => {
        el.style.cssText = `left:${ox + d.x * k}px;top:${oy + d.y * k}px;width:${d.w * k}px;height:${d.h * k}px`;
        el.sheet = d;
        pop(el);
      });
    });
  }
  function size() {
    W = box.clientWidth; H = box.clientHeight;
    k = Math.min(H / 1130, W / 860); ox = W / 2 - 500 * k; oy = H - FLOOR * k;
    if (sliced) return;
    box.querySelectorAll('.cut img').forEach(el => {
      const d = el.sheet;
      el.style.cssText = `left:${ox + d.x * k}px;top:${oy + d.y * k}px;width:${d.w * k}px;height:${d.h * k}px`;
    });
  }
  new ResizeObserver(size).observe(box);
  size();

  function under(m) {
    const side = m.x < W * 0.34 ? 0 : m.x > W * 0.66 ? 2 : -1;
    const row = m.y < H * 1.35 / 3.35 ? 0 : 1;
    if (sliced) {
      const f = m.y / H * 3.35, n = f < 1.35 ? 'hair' : f < 2.35 ? 'eyes' : 'mouth';
      return side < 0 || (m.x > W * 0.24 && m.x < W * 0.76) ? face[n] : scenes[side + row];
    }
    const x = (m.x - ox) / k, y = (m.y - oy) / k;
    if (y > 1000 || (y > 930 && Math.abs(x - 500) > 260)) return face.body;
    if (side >= 0 && Math.abs(x - 500) > 340) return scenes[side + row];
    if (y < 415) return face.hair;
    if (y > 700) return face.jaw;
    if (Math.abs(x - 500) < 40 + Math.max(0, y - 510) * 0.4 && y > 510) return face.nose;
    if (y > 650) return face.jaw;
    return x < 500 ? face.eyel : face.eyer;
  }

  // Each part has its own note: A minor, with one sour B flat.
  const NOTE = new Map([[face.body, 293.66], [face.jaw || face.mouth, 329.63], [face.nose, 392], [face.eyel || face.eyes, 440],
    [face.eyer, 523.25], [face.hair, 659.25], ...scenes.map((s, i) => [s, [466.16, 349.23, 587.33, 493.88][i]])]);

  // ── Hover: hard cuts ───────────────────────────────────────
  let mouse = null, raf = 0, last = null, notes = 0;
  function flick(ms) {
    raf = 0;
    if (!mouse) { last = null; return; }
    const s = under(mouse), wait = scenes.includes(s) ? SCENE_MS : CUT_MS;
    // With reduced motion a section changes once as you enter it, no flicker.
    // With the loop on, the cut lands on the note (home.js); scenes take every second one.
    const heard = calm || !window.GadFaceSynth ? null : window.GadFaceSynth.run(NOTE.get(s));
    let cut = calm ? s !== last : ms - s.at >= wait;
    if (heard !== null) { notes += heard; cut = heard > 0 && (!scenes.includes(s) || notes % 2 === 0); }
    if (cut) { s.at = ms; s.next(); }
    last = s;
    raf = requestAnimationFrame(flick);
  }
  const at = e => {
    const b = box.getBoundingClientRect();
    mouse = { x: e.clientX - b.left, y: e.clientY - b.top };
    if (!raf) raf = requestAnimationFrame(flick);
  };
  const leave = () => { mouse = null; };
  box.addEventListener('pointerenter', at);
  box.addEventListener('pointermove', at);
  box.addEventListener('pointerleave', leave);
  box.addEventListener('pointercancel', leave);
  box.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') leave(); });

  let colour = 0;
  const paint = () => box.style.setProperty('--face-bg', `var(${COLOURS[colour]})`);
  function shuffle() {
    colour = (colour + 1 + any(COLOURS.length - 1)) % COLOURS.length;
    paint();
    [...Object.values(face), ...scenes].forEach(s => s.next());
  }
  box.addEventListener('click', shuffle);

  // While the groove runs, the kick recuts the mouth and the snare the eyes.
  document.addEventListener('gad:hit', e => {
    if (calm) return;
    if (e.detail === 12) (face.jaw || face.mouth).next();
    if (e.detail === 14) (sliced ? [face.eyes] : [face.eyel, face.eyer]).forEach(s => s.next());
  });

  paint();
  const label = n => SHEET.scenes.findIndex(d => d.f === `scene-${n}.webp`);
  const opening = [
    ...['pw3', 'chordmaster', 'beats1', 'band1'].map((n, i) => scenes[i].show(label(n))),
    ...(sliced ? [[face.hair, 2], [face.eyes, 1], [face.mouth, 1]] : Object.values(face).map(s => [s, 0])).map(([s, n]) => s.show(n)),
  ];
  Promise.all(opening).then(() => {
    box.classList.add('is-live');
    const rest = [...Object.values(face), ...scenes].flatMap(s => s.pool.map(d => d.f));
    (window.requestIdleCallback || setTimeout)(() => rest.forEach(f => load(f).catch(() => {})));
  });
})();
