import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const INK = 0x08060d, COL = { y: 0xfff500, p: 0xa514ff, c: 0x2bf5ea, w: 0xffffff, k: 0x15101f };
const BEAT = .6, TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => t * t * (3 - 2 * t);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

export async function createScene(canvas, { piecesUrl, shots, onPiece, onSlip, awake, onOpen }) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, .1, 100);
  const pm = new T.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .42;
  const sun = new T.DirectionalLight(0xffffff, 1.7); sun.position.set(-4, 7, 9); scene.add(sun);
  scene.add(new T.AmbientLight(0xffffff, .85));

  const gloss = c => new T.MeshPhysicalMaterial({ color: c, roughness: .32, clearcoat: 1, clearcoatRoughness: .12 });
  const mats = Object.fromEntries(Object.entries(COL).map(([k, c]) => [k, gloss(c)]));
  const line = new T.MeshBasicMaterial({ color: INK, side: T.BackSide });
  const mesh = (g, m) => new T.Mesh(g, m);
  // rounded block with the logo's black line around it
  const geos = {};
  const rbox = (w, h, d, r) => geos[[w, h, d, r]] ||= new RoundedBoxGeometry(w, h, d, 3, r);
  function block(w, h, d, m, o = .07, r = .07) {
    const g = new T.Group(); g.add(mesh(rbox(w, h, d, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), m));
    if (o) g.add(mesh(rbox(w + o * 2, h + o * 2, d + o * 2, r + o), line));
    return g;
  }
  const put = (o, x, y, z) => (o.position.set(x, y, z), o);
  const items = [];
  const item = (tilt, update) => { const g = new T.Group(), prop = new T.Group(), body = new T.Group(); prop.add(body); g.add(prop); scene.add(g); items.push({ g, prop, body, tilt, update }); return body; };

  /* 0. the logo: a coin with nine loose pieces on each face */
  const pieces = [], dots = []; let playing = 0, rest = 1, beat = 0;
  {
    const data = await (await fetch(piecesUrl)).json();
    const body = item([.05, 0, 0], (t, d, dt) => {
      const open = ease(clamp(Math.abs(d) * 1.5));
      // drifts side to side, and does one full turn every so often
      const c = t % 11, turn = calm ? 0 : ease(clamp((c - 8.6) / 2.2)) * TAU;
      rest += ((playing ? 0 : 1) - rest) * (1 - Math.exp(-dt * 4)); // holds still while you play it
      body.rotation.y = Math.sin(t * .7) * (.14 + .28 * rest) * (calm ? .3 : 1) + turn * rest;
      body.rotation.z = Math.sin(t * .5) * .03;
      for (const p of pieces) {
        p.kick *= Math.exp(-dt * 7); p.up += ((p.on ? 1 : 0) - p.up) * (1 - Math.exp(-dt * 10)); p.over += ((p.hover ? 1 : 0) - p.over) * (1 - Math.exp(-dt * 14));
        const lift = p.up * .16 + p.kick * .34 + p.over * .16, float = calm ? 0 : Math.sin(t * 1.3 + p.i) * .025;
        p.o.position.set(p.c.x * (1 + open * 1.5), p.c.y * (1 + open * 1.5), p.z + float + lift + open * (1.2 + p.i % 3));
        p.o.rotation.set(open * (p.i % 2 ? 2.6 : -2.1), open * (p.i % 3 - 1) * 2.4, open * (p.i - 4) * .5);
      }
      dots.forEach((q, i) => { q.k *= Math.exp(-dt * 9); q.g.scale.setScalar(Math.max(.001, (1 - rest) * (1 - open) * (1 + q.k * .9 + (q.lit ? .25 : 0)))); });
      coin.scale.setScalar(1 - open * .55);
      coin.rotation.x = Math.PI / 2;
    });
    const pts = []; [[0, -.2], [2.9, -.2], [3.03, -.12], [3.06, 0], [3.03, .12], [2.9, .2], [0, .2]].forEach(p => pts.push(new T.Vector2(...p)));
    const coin = mesh(new T.LatheGeometry(pts, 128), new T.MeshPhysicalMaterial({ color: 0x0d0916, roughness: .25, clearcoat: 1 }));
    body.add(coin);
    // sixteen steps around the rim: they light up in the colour of what you played
    for (let i = 0; i < 16; i++) {
      const g = block(.2, .2, .2, new T.MeshBasicMaterial({ color: 0x6f4fb8 }), .05, .05), a = i / 16 * TAU;
      put(g, Math.sin(a) * 3.3, Math.cos(a) * 3.3, .1); g.rotation.z = -a; body.add(g); dots.push({ g, m: g.children[0].material, k: 0, lit: false });
    }
    const faces = [new T.Group(), new T.Group()]; faces[1].rotation.y = Math.PI; faces.forEach(f => body.add(f));
    data.forEach((d, i) => {
      const shapes = d.rings.map(r => new T.Shape(r.map(p => new T.Vector2(...p))));
      const geo = new T.ExtrudeGeometry(shapes, { depth: .2, bevelEnabled: true, bevelThickness: .045, bevelSize: .02, bevelOffset: -.02, bevelSegments: 3 });
      geo.computeBoundingBox(); const c = geo.boundingBox.getCenter(new T.Vector3()); geo.translate(-c.x, -c.y, 0);
      faces.forEach(f => { const m = gloss(COL[d.color]), o = mesh(geo, m); o.userData.part = d.part; f.add(o); pieces.push({ o, c, z: .2, i, part: d.part, col: d.color, kick: 0, up: 0, over: 0, on: false, hover: false }); });
    });
  }

  /* 1. Infinite Crate: Digby, the robot who runs the record shop */
  {
    const pink = gloss(0xff4d78), steel = gloss(0xc9d3e6), teal = new T.MeshBasicMaterial({ color: 0x3fe8d6 }), wood = gloss(0x8a4f28);
    const head = new T.Group(), eyes = [], sleeves = [];
    const body = item([.12, -.45, 0], (t, d) => {
      body.rotation.y = -.35 + Math.sin(t * .8) * .35; head.position.y = 1.25 + Math.abs(Math.sin(t / BEAT * Math.PI / 2)) * .16; head.rotation.z = Math.sin(t / BEAT * Math.PI / 2) * .06;
      const blink = t % 3.7 < .12 ? .12 : 1; eyes.forEach(e => e.scale.y = blink);
      sleeves.forEach((s, i) => { s.position.y = -.75 + .55 * Math.max(0, Math.sin(t * 1.6 - i * .55)); s.rotation.x = -.12; });
    });
    head.add(block(2.5, 1.75, 1.5, steel), put(block(1.95, .95, .2, mats.k, 0), 0, .1, .72), put(block(.35, .85, .8, pink), -1.5, 0, 0), put(block(.35, .85, .8, pink), 1.5, 0, 0), put(block(.16, .5, .16, mats.k, 0), 0, 1.1, 0), put(block(.42, .36, .36, pink, .06), 0, 1.45, 0));
    [-.5, .5].forEach(x => { const e = put(block(.42, .42, .1, teal, 0, .02), x, .12, .84); eyes.push(e); head.add(e); });
    for (let i = 0; i < 6; i++) head.add(put(block(.13, .26, .1, mats.k, 0, .02), -.5 + i * .2, -.62, .74));
    body.add(head);
    [mats.p, mats.c, mats.w, mats.p, pink, mats.c, mats.w].forEach((m, i) => { const s = put(block(2.5, 2.1, .13, m, .05, .03), 0, 0, .95 - i * .32); sleeves.push(s); body.add(s); });
    [1.35, -1.25].forEach(z => body.add(put(block(3.5, .5, .16, wood), 0, -1.05, z), put(block(3.5, .5, .16, wood), 0, -1.8, z)));
    [-1.7, 1.7].forEach(x => body.add(put(block(.16, 1.3, 2.7, wood), x, -1.42, .05)));
    head.position.z = -.1; body.scale.setScalar(.92);
  }

  /* 2. WaveRider: a sea of blocks and something riding it */
  {
    const nx = 17, nz = 11, n = nx * nz, g = rbox(.34, 1, .34, .06), go = rbox(.4, 1.06, .4, .08);
    const sea = new T.InstancedMesh(g, gloss(0xffffff), n), edge = new T.InstancedMesh(go, line, n), m = new T.Matrix4(), a = new T.Color(COL.p), mid = new T.Color(0xff3d8b), b = new T.Color(COL.y), c = new T.Color();
    sea.frustumCulled = edge.frustumCulled = false;
    const rider = new T.Group(); rider.add(mesh(new T.SphereGeometry(.42, 40, 28), mats.w), mesh(new T.SphereGeometry(.49, 40, 28), line));
    const board = put(block(1.35, .13, .5, mats.y, .06, .06), 0, -.42, 0); rider.add(board);
    const h = (x, z, t) => 1.12 + Math.sin(x * 1.25 - t * 2.4) * .68 + Math.sin(z * 1.7 + t * 1.3 + x * .4) * .22;
    const body = item([.42, -.5, 0], t => {
      body.rotation.y = -.45 + Math.sin(t * .4) * .3;
      let i = 0;
      for (let x = 0; x < nx; x++) for (let z = 0; z < nz; z++, i++) {
        const X = (x - (nx - 1) / 2) * .37, Z = (z - (nz - 1) / 2) * .37, H = h(X, Z, t);
        m.makeScale(1, H, 1).setPosition(X, H / 2 - 1.2, Z); sea.setMatrixAt(i, m); edge.setMatrixAt(i, m);
        sea.setColorAt(i, (q => q < .5 ? c.lerpColors(a, mid, q * 2) : c.lerpColors(mid, b, q * 2 - 1))(clamp((H - .35) / 1.45)));
      }
      sea.instanceMatrix.needsUpdate = edge.instanceMatrix.needsUpdate = sea.instanceColor.needsUpdate = true;
      const X = Math.sin(t * .6) * 1.7, e = .2, s = (h(X + e, 0, t) - h(X - e, 0, t)) / (2 * e);
      rider.position.set(X, h(X, 0, t) - .62, 0); rider.rotation.z = Math.atan(s) * .8;
    });
    sea.setColorAt(0, a); body.add(sea, edge, rider);
  }

  /* 3. ChordMaster: keys that go down in chords */
  {
    const keys = {}, white = [0, 2, 4, 5, 7, 9, 11], CH = [[5, 8, 12, 15, 19], [1, 5, 8, 12], [8, 12, 15, 19], [3, 7, 10, 14]], cs = [mats.y, mats.c, mats.y, mats.c];
    const body = item([.62, -.3, .06], (t, d, dt) => {
      body.rotation.y = -.3 + Math.sin(t * .5) * .3; const k = Math.floor(t / (BEAT * 4)) % 4, w = t % (BEAT * 4) / (BEAT * 4), on = w < .78 ? CH[k] : [];
      for (const n in keys) { const o = keys[n], hit = on.includes(+n); o.v += ((hit ? 1 : 0) - o.v) * (1 - Math.exp(-dt * 18)); o.g.rotation.x = o.v * .1; o.g.position.y = o.y - o.v * .1; o.top.material = hit ? cs[k] : o.m; }
      notes.forEach((q, i) => { const n = CH[k][i]; q.visible = n !== undefined && w < .78; if (q.visible) { q.position.set(keys[n].x, .5 + ease(clamp(w * 1.5)) * 1.7 + Math.sin(t * 3 + i) * .06, -.4); q.scale.setScalar(clamp(w * 8)); q.rotation.y = t + i; q.children[0].material = cs[k]; } });
    });
    let i = 0;
    for (let n = 0; n < 21; n++) {
      const isW = white.includes(n % 12), g = new T.Group(), b = isW ? block(.46, .34, 2.5, mats.w, .045, .05) : block(.28, .36, 1.5, mats.k, .02, .05);
      const x = isW ? (i++ - 5.5) * .53 : (i - 6) * .53; b.position.z = isW ? 1.25 : .75; g.add(b); put(g, x, isW ? 0 : .3, -1.2); body.add(g);
      keys[n] = { g, x, y: isW ? 0 : .3, v: 0, top: b.children[0], m: isW ? mats.w : mats.k };
    }
    body.add(put(block(6.7, .4, 3, mats.k, 0, .12), 0, -.42, 0), put(block(6.7, .85, .35, mats.y, .06), 0, -.05, -1.5));
    const notes = [0, 1, 2, 3, 4].map(() => { const q = block(.3, .3, .3, mats.y, .05, .05); body.add(q); return q; });
    body.position.y = -.3;
  }

  /* 4. SuperScaler: one parent turns, every row follows */
  {
    const rows = [], SH = [[0, 2, 1, 3, 2, 4, 3, 1], [1, 3, 4, 2, 0, 2, 4, 3], [3, 1, 0, 2, 4, 3, 1, 2], [2, 4, 3, 1, 3, 0, 1, 4]], cs = ['p', 'c', 'w', 'p'];
    const body = item([.2, -.5, 0], (t, d, dt) => {
      body.rotation.y = -.5 + Math.sin(t * .45) * .4; const seg = t / (BEAT * 4), k = Math.floor(seg) % 4, f = seg % 1;
      parent.rotation.y = (Math.floor(seg) + ease(clamp(f * 5))) * Math.PI / 2; parent.position.y = 2.05 + Math.sin(clamp(f * 5) * Math.PI) * .28;
      rows.forEach((r, j) => r.forEach((b, i) => { const want = SH[(k + j) % 4][i] * .2, go = f > .06 + i * .022; if (go) b.position.y += (want - 1.45 - b.position.y) * (1 - Math.exp(-dt * 13)); }));
    });
    const parent = new T.Group(); parent.add(block(1.5, 1.5, 1.5, mats.k, .07, .12));
    ['p', 'c', 'w', 'c'].forEach((c, i) => { const f = put(block(1.05, 1.05, .16, mats[c], 0, .06), 0, 0, .76), h = new T.Group(); h.add(f); h.rotation.y = -i * Math.PI / 2; parent.add(h); }); body.add(parent);
    ['p', 'c', 'w'].forEach((c, j) => { const r = []; for (let i = 0; i < 8; i++) { const b = put(block(.5, .5, .5, mats[c], .06, .09), (i - 3.5) * .68, -1.4, (j - 1) * .95); r.push(b); body.add(b); } rows.push(r); body.add(put(block(5.7, .16, .7, mats.k, 0, .06), 0, -1.95, (j - 1) * .95)); });
  }

  /* 5. LiveQuantizer: late notes snap onto the ring */
  {
    const hits = [], cs = [mats.y, mats.p, mats.w];
    const body = item([.1, -.35, 0], (t) => {
      body.rotation.y = Math.sin(t * .6) * .4; const c = t % (BEAT * 16) / (BEAT * 16), tight = ease(clamp((c - .35) / .12)) * (1 - ease(clamp((c - .93) / .06)));
      hand.rotation.z = -t / (BEAT * 4) * TAU;
      hits.forEach(h => { const a = h.a + h.off * (1 - tight); h.o.position.set(Math.sin(a) * h.r, Math.cos(a) * h.r, .1 + h.z * (1 - tight)); h.o.rotation.z = -a + h.off * 3 * (1 - tight);
        const da = ((t / (BEAT * 4) * TAU - a) % TAU + TAU) % TAU; h.o.scale.setScalar(1 + .45 * Math.exp(-da * 5)); });
    });
    const ring = (r, w, m, z) => { const s = new T.Shape(); s.absarc(0, 0, r + w, 0, TAU); const q = new T.Path(); q.absarc(0, 0, r - w, 0, TAU, true); s.holes.push(q); const g = new T.ExtrudeGeometry(s, { depth: .14, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 2, curveSegments: 72 }); return put(mesh(g, m), 0, 0, z); };
    body.add(ring(2.65, .1, mats.k, -.12), ring(1.6, .1, mats.k, -.12));
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, b = block(i % 4 ? .07 : .15, i % 4 ? .5 : .8, .14, mats.k, 0, .03); put(b, Math.sin(a) * 2.65, Math.cos(a) * 2.65, 0); b.rotation.z = -a; body.add(b); }
    const hand = new T.Group(); hand.add(put(block(.15, 2.9, .12, mats.p, .05, .05), 0, 1.45, .02)); const hub = new T.Mesh(new T.CylinderGeometry(.42, .42, .36, 40), mats.k); hub.rotation.x = Math.PI / 2; hand.add(hub); body.add(hand);
    [[0, 0, .12], [0, 3, -.2], [0, 4, .24], [0, 7, -.14], [0, 8, .2], [0, 11, .25], [0, 12, -.22], [0, 14, .16], [1, 0, -.18], [1, 4, .3], [1, 7, -.3], [1, 10, .26], [1, 13, -.2]].forEach(([l, s, off], i) => {
      const o = block(.52, .52, .52, cs[i % 3], .065, .1); hits.push({ o, a: s / 16 * TAU, off, r: l ? 1.6 : 2.65, z: .4 + i % 3 * .3 }); body.add(o); });
  }

  /* 6. TEN: the computer keys you play it with */
  {
    const caps = [], cols = [0xff6f61, 0xffb347, 0xc3f04a, 0x4de8a8, 0x4dd2ee, 0x6a9cff, 0xa98bff, 0xf57ed4];
    const body = item([.7, -.35, .08], (t) => {
      body.rotation.y = -.35 + Math.sin(t * .5) * .35;
      caps.forEach((c, i) => { const s = Math.floor(t / (BEAT / 2)), hit = [0, 3, 5, 2, 7, 4, 6, 1][s % 8] === i || (s % 4 === 0 && (i + s / 4) % 5 === 0), f = t % (BEAT / 2) / (BEAT / 2); c.position.y = hit ? -.3 * Math.sin(clamp(f * 1.6) * Math.PI) : 0; });
    });
    await document.fonts.load('80px "Dela Gothic One"').catch(() => {});
    [...'ASDFGHJK'].forEach((ch, i) => {
      const g = new T.Group(), m = gloss(cols[i]); g.add(block(1.25, .7, 1.25, m, .07, .16));
      const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d'); x.font = '84px "Dela Gothic One",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#08060D'; x.fillText(ch, 64, 70);
      const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
      const l = mesh(new T.PlaneGeometry(.95, .95), new T.MeshBasicMaterial({ map: tx, transparent: true })); l.rotation.x = -Math.PI / 2; l.position.y = .356; g.add(l);
      const h = new T.Group(); h.add(g); put(h, (i % 4 - 1.5) * 1.48 + (i > 3 ? .3 : -.1), 0, i > 3 ? .78 : -.74); caps.push(g); body.add(h);
    });
    body.add(put(block(6.6, .3, 3.5, mats.k, 0, .12), .1, -.68, 0));
  }

  items.splice(2, 0, items.pop()); // TEN comes second

  /* the real thing: a 3D screen that swings in behind each object */
  shots.forEach((m, i) => {
    if (!m) return;
    const it = items[i], h = Math.min(4.7, 6.3 / m.ratio), w = h * m.ratio, show = new T.Group(), pane = new T.MeshBasicMaterial({ color: 0x15101f }), tall = m.ratio < .9;
    show.add(block(w + .34, h + .34, .24, mats.k, .05, .1)); show.add(put(mesh(new T.PlaneGeometry(w, h), pane), 0, 0, .126)); show.visible = false; it.g.add(show);
    Object.assign(it, { show, at: [tall ? -.9 : 0, .35], rest: [tall ? 1.95 : Math.min(w / 2 - .5, 2.2), -h / 2 + .5] });
    const dress = tx => { tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8; tx.generateMipmaps = true; tx.minFilter = T.LinearMipmapLinearFilter; pane.map = tx; pane.color.set(0xffffff); pane.needsUpdate = true; };
    // nothing loads until its product is close
    it.near = () => {
      it.near = null; new T.TextureLoader().load(m.src, tx => { if (!it.live) dress(tx); });
      if (!m.video || calm) return;
      const v = it.video = document.createElement('video'); Object.assign(v, { muted: true, loop: true, playsInline: true, src: m.video });
      v.addEventListener('playing', () => { it.live = true; dress(new T.VideoTexture(v)); }, { once: true });
    };
  });
  // object and screen arrive as one, with a little air between them while they turn
  function settle(it, d) {
    if (!it.show) return;
    const far = Math.abs(d), v = it.video;
    if (it.near && far < 1.6) it.near();
    if (far >= 1) { v && !v.paused && v.pause(); return; }
    if (v && v.paused) v.play().catch(() => {});
    it.show.visible = true; it.show.position.set(it.at[0], it.at[1], -.5 - far); it.show.rotation.y = -.1;
    it.prop.scale.setScalar(.38); it.prop.position.set(it.rest[0], it.rest[1], 1.5 + far * 1.6);
  }

  /* loose bits of the logo drifting around everything */
  const bits = [];
  {
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const shapes = [[[-.5, -.4], [.6, -.2], [.1, .6]], [[-.5, -.3], [.35, -.5], [.55, .4], [-.3, .3]], [[-.6, -.15], [.6, -.35], [.5, .2], [-.5, .3]]].map(s => new T.ExtrudeGeometry(new T.Shape(s.map(p => new T.Vector2(...p))), { depth: .16, bevelEnabled: true, bevelThickness: .05, bevelSize: .05, bevelSegments: 2 }).center());
    for (let i = 0; i < 24; i++) {
      const o = mesh(shapes[i % 3], mats[['y', 'p', 'c', 'w'][i % 4]]), rim = mesh(shapes[i % 3], line); rim.scale.set(1.22, 1.22, 1.5); o.add(rim); scene.add(o);
      bits.push({ o, x: -3.3 + rnd() * 11, y: rnd() * 14, z: -7 + rnd() * 7.5, s: .16 + rnd() * .3, a: rnd() * 6, v: .3 + rnd() * .7 });
    }
  }
  const tmp = new T.Vector3();
  function drift(p) {
    const wide = W > H;
    bits.forEach(b => {
      const y = (((b.y + p * (5 + b.z * .3) + time * (calm ? 0 : .1) * b.v) % 14) + 14) % 14 - 7, edge = Math.min(1, (7 - Math.abs(y)) * 1.5), x = wide ? b.x : (b.x - 2.2) * .8;
      const clear = Math.hypot(x, y) > 3.5 || b.z < -2.5; // keep the front of the object free
      b.o.position.set(x, y, clear ? b.z : -3.2); const top = (1 - tmp.copy(b.o.position).project(camera).y) * H / 2; // shrink away before reaching the links at the top and bottom
      b.o.scale.setScalar(b.s * edge * clamp((top - 80) / 60) * clamp((H - 70 - top) / 40) * (wide || y > -2.6 ? 1 : 0) + .0001);
      b.o.rotation.set(b.a + time * b.v * .5 + p * 2, b.a * 2 + time * b.v * .4, p);
    });
  }

  /* ---- view ---- */
  let W = 0, H = 0, pos = 0;
  function resize() {
    W = innerWidth; H = innerHeight; const wide = W / H > 1, top = 62, room = H * .5 - top - 16; // the menu bar's height, and what's left above the text on a phone
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.setSize(W, H, false);
    camera.aspect = W / H; const tan = Math.tan(camera.fov * Math.PI / 360);
    // keep a 6.9-wide object inside its share of the screen
    camera.position.z = wide ? Math.max(7.6 / (2 * tan * Math.min(.88, (H - top - 20) / H)), 6.9 / (2 * tan * camera.aspect * .58)) : Math.max(7 / (2 * tan * camera.aspect * .96), 7 / (2 * tan * room / H));
    const ring = 3.65 / (2 * tan * camera.position.z) * H; // half the logo's height with its ring of steps, kept clear of the menu
    camera.setViewOffset(W, H, wide ? -W * .2 : 0, wide ? -Math.max(8, top + 6 + ring - H / 2) : H / 2 - (top + 6 + room / 2), W, H);
    camera.updateProjectionMatrix();
  }
  resize(); addEventListener('resize', resize);

  /* ---- pointer ---- */
  const ray = new T.Raycaster(), ptr = new T.Vector2(9, 9), look = { x: 0, y: 0 };
  const aim = e => ptr.set(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2);
  const near = new T.Vector2();
  function pick() {
    const i = Math.round(pos); if (Math.abs(pos - i) > .2) return null;
    const at = p => { ray.setFromCamera(p, camera); const hit = ray.intersectObject(items[i].g, true)[0]; return hit && { i, part: hit.object.userData.part }; };
    let h = at(ptr);
    // a finger between two letters plays the nearest one
    if (!i && !(h && h.part)) for (const r of [12, 24]) for (let k = 0; k < 8; k++) {
      const n = at(near.set(ptr.x + Math.cos(k * TAU / 8) * r * 2 / W, ptr.y + Math.sin(k * TAU / 8) * r * 2 / H));
      if (n && n.part) return n;
    }
    return h;
  }
  function hover() { const h = pick(); pieces.forEach(p => p.hover = !!h && h.part === p.part); canvas.style.cursor = h && (h.i || h.part) ? 'pointer' : ''; }
  canvas.addEventListener('pointermove', e => { aim(e); if (e.pointerType === 'mouse') hover(); });
  canvas.addEventListener('pointerleave', () => { ptr.set(9, 9); hover(); });
  // the letters sound the moment you touch them. If the touch turns into a swipe, that note is taken back
  const held = new Map();
  canvas.addEventListener('pointerdown', e => {
    aim(e); const h = pick(), p = { x: e.clientX, y: e.clientY, h, played: false }; held.set(e.pointerId, p);
    // phones only allow sound after the first finger lifts
    if (h && h.part && (e.pointerType === 'mouse' || awake())) { p.played = true; onPiece(h.part); }
  });
  addEventListener('pointermove', e => {
    const p = held.get(e.pointerId); if (!p || Math.hypot(e.clientX - p.x, e.clientY - p.y) < 12) return;
    if (p.played && e.pointerType !== 'mouse') onSlip(); held.delete(e.pointerId);
  });
  addEventListener('pointercancel', e => held.delete(e.pointerId));
  addEventListener('pointerup', e => {
    const p = held.get(e.pointerId); held.delete(e.pointerId); if (!p || !p.h || p.played) return;
    p.h.i ? onOpen(p.h.i) : p.h.part && onPiece(p.h.part);
  });

  const clock = new T.Clock(); let time = 0;
  return {
    renderer, scene, camera, items, pieces,
    hit(part) { pieces.forEach(p => p.part === part && (p.kick = 1)); const q = dots[beat], p = pieces.find(p => p.part === part); if (playing && part !== 'mix') { q.m.color.setHex(COL[p.col]); q.lit = true; q.k = 1; } },
    step(n) { beat = n; const q = dots[n]; q.m.color.setHex(0xffffff); q.k = .55; q.lit = false; const b = dots[(n + 15) % 16]; if (!b.lit) b.m.color.setHex(0x6f4fb8); },
    live(s) { playing = s.playing; pieces.forEach(p => { p.on = s.on.has(p.part); }); if (!playing) dots.forEach(q => { q.lit = false; q.m.color.setHex(0x6f4fb8); }); },
    focus(part) { pieces.forEach(p => p.hover = p.part === part); },
    render(p) {
      const dt = Math.min(.05, clock.getDelta()); time += dt; pos = p;
      look.x += ((Math.abs(ptr.x) < 2 ? ptr.x : 0) - look.x) * .05; look.y += ((Math.abs(ptr.y) < 2 ? ptr.y : 0) - look.y) * .05;
      items.forEach((it, i) => {
        const d = i - p; settle(it, d); it.g.visible = Math.abs(d) < 1; if (!it.g.visible) return;
        // the products sit on a big wheel, and tumble as it turns
        const a = d * 1.15; it.g.position.set(0, -Math.sin(a) * 9, (Math.cos(a) - 1) * 9);
        it.prop.rotation.set(it.tilt[0], 0, it.tilt[2]); it.g.rotation.set(d * (calm ? 1 : Math.PI * 1.15) - look.y * .16, look.x * (it.show ? .2 : .3), 0);
        it.update(time, d, dt);
      });
      drift(p);
      renderer.render(scene, camera);
    }
  };
}
