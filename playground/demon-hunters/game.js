/* ==============================================================
   CRYSTAL DEMON HUNTERS
   A pixel-art side-scrolling brawler in the belt-scroller tradition.
   Pick Rumi, Mira or Zoe. Walk the neon city. Crack the crystal
   cores out of patterned demons.
   Plain JS + canvas, no libraries, runs straight off the disk.
   ============================================================== */
(function () {
'use strict';

/* ------------------------------------------------------------------ */
/* screen                                                              */
/* ------------------------------------------------------------------ */
var W = 384, H = 216;                 // virtual pixel screen
var HORIZON = 132;                    // where the ground plane starts
var GROUND_TOP = 152;                 // feet y at the far edge of the floor
var GROUND_DEPTH = 54;                // feet y span from far (z=0) to near (z=1)

var view = document.getElementById('game');
var vctx = view.getContext('2d', { alpha: false });
var buf = document.createElement('canvas');
buf.width = W; buf.height = H;
var bufctx = buf.getContext('2d', { alpha: false });
var g = bufctx;

/* Two looks, one game. PIXEL draws into a 384x216 buffer and blows it up with
   hard edges. SMOOTH throws the buffer away, draws straight to the display at
   full resolution, and swaps every primitive for its round, anti-aliased twin. */
var SMOOTH = false;     /* current style */
var SS = 1;             /* units of device pixel per game unit */
var DISP = 1;           /* integer display scale */

function fit() {
  var f = Math.min(window.innerWidth / W, window.innerHeight / H);
  var cssW = Math.max(200, Math.floor(W * f));
  var cssH = Math.round((cssW * H) / W);
  view.style.width = cssW + 'px';
  view.style.height = cssH + 'px';
  DISP = f;
  if (SMOOTH) {
    /* draw vectors at the real device resolution, so nothing is resampled */
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    SS = clamp((cssW * dpr) / W, 1, 3);
    view.width = Math.round(W * SS);
    view.height = Math.round(H * SS);
  } else {
    /* nearest-neighbour to a whole multiple, then let CSS fill the rest */
    var s = Math.max(1, Math.floor(f));
    SS = 1;
    view.width = W * s;
    view.height = H * s;
  }
  vctx.imageSmoothingEnabled = SMOOTH;
  bufctx.imageSmoothingEnabled = false;
  view.style.imageRendering = SMOOTH ? 'auto' : 'pixelated';
}
fit();

var resizeT = null;
function onResize() {
  var before = SS;
  fit();
  if (SMOOTH && Math.abs(SS - before) / before > 0.12) {
    clearTimeout(resizeT);
    resizeT = setTimeout(rebuildArt, 250);
  }
}
window.addEventListener('resize', onResize);
window.addEventListener('orientationchange', function () { setTimeout(onResize, 150); });

/* an offscreen canvas that knows its size in game units */
function cv(w, h) {
  var c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w * SS));
  c.height = Math.max(1, Math.round(h * SS));
  c.lw = w; c.lh = h;
  return c;
}
function withCtx(c2, fn) {
  var old = g;
  g = c2.getContext('2d');
  g.setTransform(SS, 0, 0, SS, 0, 0);
  g.imageSmoothingEnabled = SMOOTH;
  fn();
  g = old;
}
function blit(c, x, y) { g.drawImage(c, x, y, c.lw, c.lh); }

/* ------------------------------------------------------------------ */
/* maths                                                               */
/* ------------------------------------------------------------------ */
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, t) { return a + (b - a) * t; }
function rnd(a, b) { return a + Math.random() * (b - a); }
function rndi(a, b) { return Math.floor(rnd(a, b + 1)); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function sign(v) { return v < 0 ? -1 : 1; }
function approach(v, t, d) { return v < t ? Math.min(t, v + d) : Math.max(t, v - d); }

/* ------------------------------------------------------------------ */
/* pixel drawing helpers — everything snaps to whole pixels            */
/* ------------------------------------------------------------------ */
function hexa(c, a) {
  if (c.charAt(0) !== '#') return c;
  var r = parseInt(c.substr(1, 2), 16), gg = parseInt(c.substr(3, 2), 16), bb = parseInt(c.substr(5, 2), 16);
  return 'rgba(' + r + ',' + gg + ',' + bb + ',' + a + ')';
}
function rpath(x, y, w, h, r) {
  r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  g.beginPath();
  g.moveTo(x + r, y);
  g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
  g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
  g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y);
  g.closePath();
}

function px(x, y, c) {
  g.fillStyle = c;
  if (SMOOTH) { g.beginPath(); g.arc(x + 0.5, y + 0.5, 0.68, 0, 6.2832); g.fill(); }
  else g.fillRect(x | 0, y | 0, 1, 1);
}
function rect(x, y, w, h, c) {
  if (w <= 0 || h <= 0) return;
  g.fillStyle = c;
  if (SMOOTH) { rpath(x, y, w, h, Math.min(w, h, 7) * 0.38); g.fill(); }
  else g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}
/* a thick line: square blocks in pixel mode, a round-capped stroke in smooth */
function pline(x0, y0, x1, y1, w, c) {
  if (SMOOTH) {
    g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(x0 + 0.5, y0 + 0.5); g.lineTo(x1 + 0.5, y1 + 0.5); g.stroke();
    return;
  }
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  var dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
  var sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  var err = dx - dy, o = (w / 2) | 0;
  g.fillStyle = c;
  var guard = 0;
  while (guard++ < 400) {
    g.fillRect(x0 - o, y0 - o, w, w);
    if (x0 === x1 && y0 === y1) break;
    var e2 = err * 2;
    if (e2 > -dy) { err -= dy; x0 += sx; }
    if (e2 < dx) { err += dx; y0 += sy; }
  }
}
function ellipseFill(cx, cy, rx, ry, c) {
  g.fillStyle = c;
  if (SMOOTH) {
    g.beginPath(); g.ellipse(cx, cy, Math.max(0.4, rx), Math.max(0.4, ry), 0, 0, 6.2832); g.fill();
    return;
  }
  for (var y = -ry; y <= ry; y++) {
    var t = 1 - (y * y) / (ry * ry);
    if (t <= 0) continue;
    var w = Math.round(rx * Math.sqrt(t));
    g.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2 + 1, 1);
  }
}
function glow(cx, cy, r, c, a) {
  if (SIL) return;
  g.save();
  g.globalCompositeOperation = 'lighter';
  if (SMOOTH) {
    var grad = g.createRadialGradient(cx, cy, 0, cx, cy, Math.max(1, r));
    grad.addColorStop(0, hexa(c, Math.min(1, a * 0.95)));
    grad.addColorStop(0.45, hexa(c, a * 0.4));
    grad.addColorStop(1, hexa(c, 0));
    g.fillStyle = grad;
    g.beginPath(); g.arc(cx, cy, Math.max(1, r), 0, 6.2832); g.fill();
  } else {
    for (var i = 3; i >= 1; i--) {
      g.globalAlpha = a * (0.16 * i);
      ellipseFill(cx, cy, (r * i) / 3, (r * i) / 3 * 0.82, c);
    }
  }
  g.restore();
}

var TINT = null, SIL = false, OUTLINE = '#170b28';
function C(c) { return TINT || c; }

/* tiny 4x6 bitmap font — the whole game's type lives here */
var FONT = {
  A:'69F99', B:'E9E9E', C:'78887', D:'E999E', E:'F8E8F', F:'F8E88', G:'78B97',
  H:'99F99', I:'F444F', J:'31196', K:'9ACA9', L:'8888F', M:'9FF99', N:'9DB99',
  O:'69996', P:'E9E88', Q:'699A5', R:'E9EA9', S:'7861E', T:'F4444', U:'99996',
  V:'99966', W:'99FF9', X:'99699', Y:'99644', Z:'F168F',
  '0':'69996', '1':'4C44E', '2':'E168F', '3':'E161E', '4':'99F11', '5':'F8E1E',
  '6':'78E96', '7':'F1244', '8':'69696', '9':'69716',
  '!':'44404', '?':'E1202', '.':'00004', ',':'00048', ':':'04040', '-':'00600',
  '/':'12248', '+':'04E40', "'":'44000', '%':'91249', '>':'84248', '<':'12421',
  '(':'24442', ')':'42224', ' ':'00000', '*':'0A4A0', '=':'0E0E0', '#':'5F5F5'
};
/* each glyph is 5 rows of a 4-bit mask, MSB = leftmost pixel */
function glyph(ch) {
  var s = FONT[ch];
  if (s === undefined) s = FONT['?'];
  return s;
}
var SMOOTH_FONT = '"Trebuchet MS", "Avenir Next", "Segoe UI", system-ui, sans-serif';
function setFont(scale) { g.font = '800 ' + (scale * 6.4).toFixed(2) + 'px ' + SMOOTH_FONT; }
function textWidth(str, scale) {
  scale = scale || 1;
  str = String(str);
  if (SMOOTH) { setFont(scale); return g.measureText(str.toUpperCase()).width + scale * 0.6 * (str.length - 1); }
  return str.length * 5 * scale - scale;
}
function text(str, x, y, c, scale) {
  scale = scale || 1;
  str = String(str).toUpperCase();
  g.fillStyle = c;
  if (SMOOTH) {
    setFont(scale);
    g.textBaseline = 'top';
    var ax = x;
    for (var q = 0; q < str.length; q++) {
      g.fillText(str[q], ax, y - scale * 0.35);
      ax += g.measureText(str[q]).width + scale * 0.6;
    }
    return;
  }
  var cx = Math.round(x);
  for (var i = 0; i < str.length; i++) {
    var rows = glyph(str[i]);
    for (var r = 0; r < 5; r++) {
      var v = parseInt(rows[r] || '0', 16);
      for (var b = 0; b < 4; b++) {
        if (v & (8 >> b)) g.fillRect(cx + b * scale, Math.round(y) + r * scale, scale, scale);
      }
    }
    cx += 5 * scale;
  }
}
function textC(str, cx, y, c, scale) {
  scale = scale || 1;
  text(str, Math.round(cx - textWidth(String(str), scale) / 2), y, c, scale);
}
function textShadow(str, x, y, c, scale, sc) {
  text(str, x + scale, y + scale, sc || '#1a0b2e', scale);
  text(str, x, y, c, scale);
}
function textCShadow(str, cx, y, c, scale, sc) {
  scale = scale || 1;
  textShadow(str, Math.round(cx - textWidth(String(str), scale) / 2), y, c, scale, sc);
}

/* ------------------------------------------------------------------ */
/* the hunters                                                         */
/* ------------------------------------------------------------------ */
var HUNTERS = [
  {
    id: 'rumi', name: 'RUMI', tag: 'THE BLADE',
    blurb: ['LONG REACH, CLEAN', 'ARCS. HER SWORD', 'SINGS THROUGH', 'PATTERNED HIDE.'],
    weapon: 'sword', weaponName: 'SINGING SWORD',
    hairStyle: 'braid',
    skin: '#f6cfae', skinSh: '#cf9b74',
    hair: '#a855f7', hair2: '#6d28d9', hairLt: '#e0b6ff',
    top: '#ffc93c', top2: '#d98c12', topLt: '#ffe79a',
    inner: '#f4f1ff',
    bottom: '#2c3a72', bottom2: '#1a2250',
    boot: '#241a3d', boot2: '#e23b4a',
    accent: '#c77dff', accent2: '#7b2ff7',
    speed: 1.00, power: 1.00, reach: 1.22,
    stats: [3, 4, 4]
  },
  {
    id: 'mira', name: 'MIRA', tag: 'THE GLAIVE',
    blurb: ['HEAVY SWINGS AND', 'THE LONGEST POLE', 'IN THE CITY. SLOW', 'TO START, HARD TO STOP.'],
    weapon: 'glaive', weaponName: 'CRIMSON GLAIVE',
    hairStyle: 'ponytail',
    skin: '#f3c49f', skinSh: '#c98f66',
    hair: '#e4245c', hair2: '#a3103f', hairLt: '#ff7aa2',
    top: '#1b1626', top2: '#0f0b19', topLt: '#4a3b63',
    inner: '#2a2238',
    bottom: '#ff9524', bottom2: '#cf6a08',
    boot: '#3a1020', boot2: '#a81f3c',
    accent: '#ff5d8f', accent2: '#ff9524',
    speed: 0.88, power: 1.28, reach: 1.42,
    stats: [2, 5, 5]
  },
  {
    id: 'zoe', name: 'ZOE', tag: 'THE DAGGERS',
    blurb: ['TWIN SHINKAL, FAST', 'HANDS, NO PATIENCE.', 'GETS IN CLOSE AND', 'LEAVES FIRST.'],
    weapon: 'daggers', weaponName: 'TWIN SHINKAL',
    hairStyle: 'buns',
    skin: '#f8d6b6', skinSh: '#d3a37d',
    hair: '#3b2459', hair2: '#1e1130', hairLt: '#8464bd',
    top: '#17b67e', top2: '#0c7f58', topLt: '#5df0b6',
    inner: '#0b2b24',
    bottom: '#263a8c', bottom2: '#15255e',
    boot: '#f5c33a', boot2: '#c18a10',
    accent: '#3ce0c8', accent2: '#17b67e',
    speed: 1.22, power: 0.80, reach: 0.92,
    stats: [5, 2, 3]
  }
];

/* ------------------------------------------------------------------ */
/* poses — local coords, feet at (0,0), +x forward, +y up              */
/* ------------------------------------------------------------------ */
var DEF = { bob: 0, lean: 0, hipX: 0, hF: [6, 18], hB: [-5, 17], fF: [4, 0], fB: [-4, 0],
            hdX: 0, hdY: 0, wAng: 76, crouch: 0, armsUp: 0 };
function fr(o) {
  var f = {}, k;
  for (k in DEF) f[k] = DEF[k];
  for (k in o) f[k] = o[k];
  return f;
}
var POSE = {
  idle: [
    fr({ hF: [8, 14], hB: [-6, 15], wAng: 74 }),
    fr({ bob: -1, hF: [8, 13], hB: [-6, 14], wAng: 79, hdY: 1 })
  ],
  walk: [
    fr({ fF: [7, 0], fB: [-7, 0], hF: [4, 17], hB: [-7, 16], lean: 1 }),
    fr({ bob: -2, fF: [3, 3], fB: [-3, 0], hF: [6, 18], hB: [-5, 17] }),
    fr({ fF: [-7, 0], fB: [7, 0], hF: [8, 17], hB: [-3, 16], lean: 1 }),
    fr({ bob: -2, fF: [-3, 0], fB: [3, 3], hF: [6, 18], hB: [-5, 17] })
  ],
  dash: [ fr({ bob: -1, lean: 5, fF: [9, 2], fB: [-8, 1], hF: [10, 14], hB: [-9, 20], wAng: 112, crouch: 2 }) ],
  jump: [ fr({ fF: [6, 7], fB: [-5, 5], hF: [9, 23], hB: [-7, 22], wAng: 52, crouch: 2 }) ],
  land: [ fr({ crouch: 5, fF: [6, 0], fB: [-6, 0], hF: [8, 12], hB: [-7, 12], wAng: 88 }) ],
  hurt: [ fr({ lean: -5, hdX: -3, hF: [1, 23], hB: [-9, 22], fF: [1, 0], fB: [-7, 0], wAng: 126 }) ],
  down: [ fr({}) ],
  a1: [
    fr({ lean: -3, hF: [-4, 24], hB: [-7, 14], wAng: 125, crouch: 1 }),
    fr({ lean: 5, hF: [13, 17], hB: [-3, 13], wAng: -5, fF: [7, 0], fB: [-6, 0] }),
    fr({ lean: 3, hF: [11, 16], hB: [-4, 14], wAng: -18 })
  ],
  a2: [
    fr({ lean: -2, hF: [3, 8], hB: [-6, 15], wAng: -95, crouch: 3 }),
    fr({ lean: 4, hF: [11, 24], hB: [-3, 16], wAng: 62, fF: [6, 0], fB: [-6, 0] }),
    fr({ lean: 2, hF: [9, 22], hB: [-4, 16], wAng: 40 })
  ],
  a3: [
    fr({ lean: -4, hF: [-2, 20], hB: [-8, 18], wAng: 160, crouch: 2 }),
    fr({ lean: 7, hF: [16, 19], hB: [2, 17], wAng: 0, fF: [9, 0], fB: [-7, 0] }),
    fr({ lean: 4, hF: [13, 18], hB: [0, 16], wAng: -8 })
  ],
  heavy: [
    fr({ lean: -6, hF: [-6, 29], hB: [-9, 26], wAng: 150, crouch: 2 }),
    fr({ lean: -4, hF: [-3, 32], hB: [-7, 29], wAng: 120, crouch: 0 }),
    fr({ lean: 8, hF: [13, 9], hB: [0, 13], wAng: -62, fF: [8, 0], fB: [-7, 0], crouch: 3 }),
    fr({ lean: 5, hF: [11, 11], hB: [-2, 14], wAng: -50, crouch: 4 })
  ],
  special: [
    fr({ lean: -2, hF: [2, 31], hB: [-3, 30], wAng: 90, crouch: 1, armsUp: 1 }),
    fr({ lean: 0, hF: [1, 34], hB: [-2, 33], wAng: 95, armsUp: 1, bob: -2 }),
    fr({ lean: 6, hF: [14, 14], hB: [1, 15], wAng: -40, fF: [8, 0], fB: [-7, 0] })
  ],
  victory: [
    fr({ hF: [5, 30], hB: [-6, 18], wAng: 85 }),
    fr({ bob: -2, hF: [5, 32], hB: [-6, 19], wAng: 92 })
  ]
};

/* ------------------------------------------------------------------ */
/* puppet renderer                                                     */
/* ------------------------------------------------------------------ */

/* walk a hip-knee-foot path and return the point at local height h */
function onLeg(hip, knee, foot, h) {
  if (h >= knee[1]) {
    var d = hip[1] - knee[1];
    var t = d === 0 ? 0 : clamp((hip[1] - h) / d, 0, 1);
    return [lerp(hip[0], knee[0], t), lerp(hip[1], knee[1], t)];
  }
  var d2 = knee[1] - foot[1];
  var t2 = d2 === 0 ? 1 : clamp((knee[1] - h) / d2, 0, 1);
  return [lerp(knee[0], foot[0], t2), lerp(knee[1], foot[1], t2)];
}

/* draw something four times in dark, then once for real: instant pixel-art pop */
function outlined(fn, ax, ay) {
  SIL = true; TINT = OUTLINE;
  if (SMOOTH) {
    g.save();
    g.translate(ax || 0, ay || 0); g.scale(1.085, 1.075); g.translate(-(ax || 0), -(ay || 0));
    fn(0, 0);
    g.restore();
  } else {
    fn(-1, 0); fn(1, 0); fn(0, -1); fn(0, 1);
  }
  SIL = false; TINT = null;
  fn(0, 0);
}

var LEGSTYLE = {
  rumi: { pantsTo: 12, bootTop: 8.5, sleeve: 0.95, legW: 5, skirt: 0 },
  mira: { pantsTo: 13, bootTop: 11, sleeve: 0.38, legW: 5, skirt: 1 },
  zoe:  { pantsTo: 3.5, bootTop: 5, sleeve: 0.10, legW: 7, skirt: 0 }
};

/* body metrics */
var HIP = 17, SHO = 30, HEAD = 39, HR = 8, VR = 9;

function drawHunter(c, sx, sy, dir, p, o) {
  o = o || {};
  sx = Math.round(sx); sy = Math.round(sy);
  var ls = LEGSTYLE[c.id];
  var lift = (p.bob || 0) + (p.crouch || 0);
  function X(x) { return sx + dir * x; }
  function Y(y) { return sy - y + lift; }

  var cr = p.crouch || 0;
  var hipY = HIP - cr * 0.5;
  var hipX = (p.hipX || 0) + (p.lean || 0) * 0.25;
  var shY = SHO - cr * 0.7;
  var shX = (p.lean || 0);
  var hcx = shX * 1.15 + (p.hdX || 0);
  var hcy = HEAD - cr * 0.8 + (p.hdY || 0);
  var HY = 3;   /* hands sit a little higher than the old pose data assumed */

  /* ------------------------------ legs ------------------------------ */
  function leg(foot, back) {
    var hip = [hipX + (back ? -2.5 : 2.5), hipY];
    var mid = [(hip[0] + foot[0]) / 2 + (back ? -1 : 1), Math.max(foot[1] + 2, 9)];
    var sk = back ? C(c.skinSh) : C(c.skin);
    var pa = back ? C(c.bottom2) : C(c.bottom);
    var bo = back ? C(c.boot2) : C(c.boot);
    var lw = ls.legW - (back ? 1 : 0);
    pline(X(hip[0]), Y(hip[1]), X(mid[0]), Y(mid[1]), lw - 1, sk);
    pline(X(mid[0]), Y(mid[1]), X(foot[0]), Y(foot[1]), lw - 1, sk);
    if (!ls.skirt) {
      var pEnd = onLeg(hip, mid, foot, Math.max(ls.pantsTo, foot[1] + 1));
      pline(X(hip[0]), Y(hip[1]), X(mid[0]), Y(Math.max(mid[1], ls.pantsTo)), lw, pa);
      if (ls.pantsTo < mid[1]) pline(X(mid[0]), Y(mid[1]), X(pEnd[0]), Y(pEnd[1]), lw, pa);
      if (c.id === 'zoe' && !back) {
        var mid2 = onLeg(hip, mid, foot, 11);
        pline(X(mid2[0]) + dir * 2, Y(mid2[1]), X(mid2[0]) + dir * 2, Y(mid2[1] - 5), 2, C('#f5c33a'));
      }
    }
    /* boots */
    var bEnd = onLeg(hip, mid, foot, Math.min(ls.bootTop, hipY - 1));
    pline(X(bEnd[0]), Y(bEnd[1]), X(foot[0]), Y(foot[1]), lw - 1, bo);
    rect(X(foot[0]) - (dir > 0 ? 2 : 4), Y(foot[1]) - 1, 7, 3, bo);
    if (c.id === 'rumi') { rect(X(bEnd[0]) - 2, Y(bEnd[1]), 5, 2, C(c.boot2)); pline(X(bEnd[0]), Y(bEnd[1] - 1), X(foot[0]), Y(foot[1] + 1), 1, C('#e23b4a')); }
    if (c.id === 'mira') rect(X(bEnd[0]) - 2, Y(bEnd[1]), 5, 1, C('#ff5d8f'));
    if (c.id === 'zoe') { rect(X(foot[0]) - (dir > 0 ? 2 : 4), Y(foot[1]) + 1, 7, 1, C('#fffbe8')); rect(X(foot[0]) - (dir > 0 ? 2 : 4), Y(foot[1]) - 1, 7, 1, C('#fffbe8')); }
  }

  /* ------------------------------ arms ------------------------------ */
  function arm(hand0, back) {
    var hand = [hand0[0], hand0[1] + HY];
    var sh = [shX + (back ? -4 : 3.5), shY];
    var el = [(sh[0] + hand[0]) / 2 + (back ? -2 : 1), (sh[1] + hand[1]) / 2 - 2];
    var sk = back ? C(c.skinSh) : C(c.skin);
    var sl = back ? C(c.top2) : C(c.top);
    pline(X(sh[0]), Y(sh[1]), X(el[0]), Y(el[1]), 3, sk);
    pline(X(el[0]), Y(el[1]), X(hand[0]), Y(hand[1]), 3, sk);
    var t = ls.sleeve;
    if (t > 0.5) {
      var u = (t - 0.5) * 2;
      pline(X(sh[0]), Y(sh[1]), X(el[0]), Y(el[1]), 4, sl);
      pline(X(el[0]), Y(el[1]), X(lerp(el[0], hand[0], u)), Y(lerp(el[1], hand[1], u)), 4, sl);
      rect(X(lerp(el[0], hand[0], u)) - 2, Y(lerp(el[1], hand[1], u)) - 1, 4, 2, C(c.top2));
    } else if (t > 0) {
      pline(X(sh[0]), Y(sh[1]), X(lerp(sh[0], el[0], t * 2)), Y(lerp(sh[1], el[1], t * 2)), 5, sl);
    }
    /* glove / wristband + fist */
    rect(X(hand[0]) - 2, Y(hand[1]) - 1, 4, 3, back ? C(c.accent2) : C(c.accent));
    rect(X(hand[0]) - 1, Y(hand[1]), 3, 2, sk);
    return hand;
  }

  /* ----------------------------- torso ------------------------------ */
  function torso() {
    var wx = lerp(hipX, shX, 0.5);
    /* bare midriff — all three wear crop tops */
    rect(X(wx) - 4, Y(23), 9, Math.max(1, Y(hipY - 1) - Y(23)), C(c.skin));
    rect(X(wx) - 4 + (dir > 0 ? 0 : 8), Y(23), 1, Math.max(1, Y(hipY - 1) - Y(23)), C(c.skinSh));
    px(X(wx), Y(20), C(c.skinSh));
    /* skirt or belt */
    if (ls.skirt) {
      for (var sr = 0; sr < 9; sr++) {
        var sw2 = 5 + sr * 0.75;
        rect(X(hipX) - sw2, Y(hipY + 2 - sr), sw2 * 2 + 1, 1, sr < 2 ? C(c.bottom2) : C(c.bottom));
        if (sr === 8) rect(X(hipX) - sw2, Y(hipY + 2 - sr), sw2 * 2 + 1, 1, C(c.bottom2));
      }
      pline(X(hipX + 3), Y(hipY + 1), X(hipX + 4), Y(hipY - 6), 1, C(c.bottom2));
      pline(X(hipX - 3), Y(hipY + 1), X(hipX - 4), Y(hipY - 6), 1, C(c.bottom2));
    } else {
      rect(X(hipX) - 6, Y(hipY + 2), 12, 3, C(c.bottom2));
      rect(X(hipX) - 6, Y(hipY + 2), 12, 1, C(c.bottom));
      rect(X(hipX) - 1, Y(hipY + 2), 3, 3, C('#f5c33a'));
    }
    /* chest */
    rect(X(shX) - 5, Y(shY), 11, Math.max(1, Y(23) - Y(shY)), C(c.inner));
    if (c.id === 'rumi') {
      /* open yellow jacket over a white crop top */
      rect(X(shX) - 7, Y(shY + 1), 4, Math.max(1, Y(21) - Y(shY + 1)), C(c.top));
      rect(X(shX) + 3, Y(shY + 1), 4, Math.max(1, Y(21) - Y(shY + 1)), C(c.top));
      rect(X(shX) - 7, Y(shY + 1), 15, 2, C(c.topLt));
      rect(X(shX) - 7, Y(shY - 1), 2, Math.max(1, Y(22) - Y(shY - 1)), C(c.top2));
      rect(X(shX) + 6, Y(shY - 1), 2, Math.max(1, Y(22) - Y(shY - 1)), C(c.top2));
      px(X(shX + dir * 4), Y(26), C('#4fe3d0')); px(X(shX + dir * 4), Y(25), C('#e23b4a'));
      px(X(shX - dir * 5), Y(27), C('#7b2ff7'));
    } else if (c.id === 'mira') {
      rect(X(shX) - 6, Y(shY), 13, Math.max(1, Y(24) - Y(shY)), C(c.top));
      rect(X(shX) - 6, Y(shY), 13, 1, C(c.topLt));
      /* band tee graphic */
      rect(X(shX) - 2, Y(27), 5, 3, C('#b24aff'));
      rect(X(shX) - 1, Y(26), 3, 1, C('#3fe8ff'));
      px(X(shX), Y(28), C('#ffffff'));
    } else {
      /* tube top */
      rect(X(shX) - 6, Y(shY - 1), 13, Math.max(1, Y(24) - Y(shY - 1)), C(c.top));
      rect(X(shX) - 6, Y(shY - 1), 13, 1, C(c.topLt));
      rect(X(shX) - 6, Y(24), 13, 1, C(c.top2));
      pline(X(shX - 4), Y(shY - 1), X(shX - 2), Y(25), 1, C('#0b2b24'));
    }
    /* collar bone shading + choker */
    rect(X(shX) - 4, Y(shY + 1), 9, 1, C(c.skin));
    rect(X(shX) - 3, Y(shY + 2), 7, 1, C('#1a1226'));
    px(X(shX), Y(shY + 1), C(c.accent));
  }

  /* ---------------------------- hair -------------------------------- */
  function hairBack() {
    var h = C(c.hair), h2 = C(c.hair2), hl = C(c.hairLt);
    ellipseFill(X(hcx), Y(hcy + 2), HR + 2, VR + 2, h2);
    if (c.hairStyle === 'braid') {
      /* the braid: fat rope of bulbs falling behind her, past the hip */
      var n = 8, bx0 = hcx - dir * 7;
      for (var i = 0; i < n; i++) {
        var t = i / (n - 1);
        var bx = bx0 - dir * (1 + t * 3) + Math.sin(t * 2.6 + (o.t || 0) * 1.8) * 2.2;
        var by = hcy + 3 - t * 34;
        var r = 4.2 - t * 1.9;
        ellipseFill(X(bx), Y(by), r, r * 1.05, i % 2 ? h : h2);
        if (i % 2 === 0) ellipseFill(X(bx - dir * 1), Y(by + 1), r * 0.45, r * 0.45, hl);
      }
      var tx2 = bx0 - dir * 4, ty2 = hcy + 3 - 34;
      rect(X(tx2) - 3, Y(ty2 + 1), 6, 2, C('#f5c33a'));
      ellipseFill(X(tx2), Y(ty2 - 3), 2, 3, h2);
    } else if (c.hairStyle === 'ponytail') {
      /* high ponytail sweeping back and down */
      ellipseFill(X(hcx - dir * 3), Y(hcy + 11), 4, 3, h2);
      rect(X(hcx - dir * 4) - 2, Y(hcy + 12), 5, 2, C('#f5c33a'));
      var m = 10;
      for (var j = 0; j < m; j++) {
        var u = j / (m - 1);
        var qx = hcx - dir * (4 + u * 11) + Math.sin(u * 2.4 + (o.t || 0) * 2.4) * 2;
        var qy = hcy + 12 - u * u * 40 - u * 4;
        var qr = 4.6 - u * 2.6;
        ellipseFill(X(qx), Y(qy), qr, qr * 1.2, j % 3 === 1 ? h : h2);
        if (j % 2 === 0) ellipseFill(X(qx - dir * 1), Y(qy + 1), qr * 0.4, qr * 0.6, hl);
      }
    } else {
      /* twin buns */
      ellipseFill(X(hcx - 6), Y(hcy + 11), 4.5, 4.5, h2);
      ellipseFill(X(hcx + 6), Y(hcy + 11), 4.5, 4.5, h2);
      ellipseFill(X(hcx - 6), Y(hcy + 11), 3.5, 3.5, h);
      ellipseFill(X(hcx + 6), Y(hcy + 11), 3.5, 3.5, h);
      ellipseFill(X(hcx - 7), Y(hcy + 12), 1.5, 1.5, hl);
      ellipseFill(X(hcx + 5), Y(hcy + 12), 1.5, 1.5, hl);
      if (!SIL) {
        pline(X(hcx - 9), Y(hcy + 8), X(hcx - 3), Y(hcy + 8), 1, OUTLINE);
        pline(X(hcx + 3), Y(hcy + 8), X(hcx + 9), Y(hcy + 8), 1, OUTLINE);
      }
      /* short tails behind the ears */
      ellipseFill(X(hcx - 8), Y(hcy - 3), 2.5, 5, h2);
      ellipseFill(X(hcx + 8), Y(hcy - 3), 2.5, 5, h2);
    }
  }

  function head() {
    var h = C(c.hair), h2 = C(c.hair2), hl = C(c.hairLt);
    /* neck */
    rect(X(hcx) - 2, Y(shY + 4), 5, 4, C(c.skinSh));
    /* face */
    ellipseFill(X(hcx), Y(hcy), HR, VR, C(c.skin));
    ellipseFill(X(hcx - dir * 5), Y(hcy - 1), 3, 7, C(c.skinSh));
    ellipseFill(X(hcx + dir * 2), Y(hcy), 5, 7, C(c.skin));
    /* hair: crown sits on top, fringe stops at the brow */
    ellipseFill(X(hcx), Y(hcy + 6), HR + 1, 5.5, h);
    rect(X(hcx) - HR - 1, Y(hcy + 10), (HR + 1) * 2 + 1, 3, h);
    ellipseFill(X(hcx), Y(hcy + 9), HR, 3, h);
    var teeth = c.hairStyle === 'buns' ? [4, 4, 4, 4, 4, 4, 4] : [2, 4, 3, 4, 2, 3, 2];
    for (var f = 0; f < teeth.length; f++) {
      var fx = hcx - 7.2 + f * 2.4;
      rect(X(fx) - 1, Y(hcy + 3), 3, teeth[f], h);
    }
    /* shine band */
    ellipseFill(X(hcx - dir * 2), Y(hcy + 7), 4.5, 1.4, hl);
    px(X(hcx + dir * 3), Y(hcy + 8), hl);
    /* side locks framing the face */
    rect(X(hcx) - HR - 1, Y(hcy + 4), 2, 9, h2);
    rect(X(hcx) + HR, Y(hcy + 4), 2, 9, h2);

    if (SIL) return;
    /* ---- face, real pass only ---- */
    var e1 = hcx + dir * 3.4, e2 = hcx - dir * 3.4;
    function eye(ex, small) {
      var w = small ? 3 : 4, ox = small && dir < 0 ? 1 : 0;
      if (o.ko) {
        pline(X(ex - 1.5), Y(hcy - 1), X(ex + 1.5), Y(hcy - 4), 1, '#2a1430');
        pline(X(ex - 1.5), Y(hcy - 4), X(ex + 1.5), Y(hcy - 1), 1, '#2a1430');
        return;
      }
      if (o.blink) { rect(X(ex) - 2 + ox, Y(hcy - 2), w, 1, C(c.hair2)); return; }
      rect(X(ex) - 2 + ox, Y(hcy - 1), w, 5, '#2a1430');
      rect(X(ex) - 2 + ox, Y(hcy - 2), w, 3, mix(c.accent, '#2a1430', 0.5));
      rect(X(ex) - 2 + ox, Y(hcy - 3), w, 2, c.accent);
      rect(X(ex) - 2 + ox, Y(hcy - 5), w, 1, mix(c.accent, '#ffffff', 0.6));
      rect(X(ex) + (dir > 0 ? -2 : w - 4) + ox, Y(hcy - 2), 2, 2, '#ffffff');
      px(X(ex) + (dir > 0 ? 1 : -2) + ox, Y(hcy - 4), '#ffffff');
      rect(X(ex) - 2 + ox, Y(hcy - 1), w, 1, '#1b0d22');
    }
    eye(e1, false); eye(e2, true);
    /* nose, mouth, blush */
    px(X(hcx + dir * 1), Y(hcy - 6), C(c.skinSh));
    if (o.shout) { rect(X(hcx + dir * 1) - 1, Y(hcy - 8), 4, 3, '#8c2a46'); rect(X(hcx + dir * 1), Y(hcy - 9), 2, 1, '#ffd9e2'); }
    else { rect(X(hcx + dir * 1) - 1, Y(hcy - 8), 3, 1, '#b6405c'); px(X(hcx + dir * 1) + 1, Y(hcy - 9), '#d4718a'); }
    rect(X(hcx + dir * 5) - 1, Y(hcy - 5), 3, 1, '#f08ba0');
    rect(X(hcx - dir * 5) - 1, Y(hcy - 5), 2, 1, '#f08ba0');
    /* earring */
    px(X(hcx - dir * 7), Y(hcy - 5), '#f5c33a');
    px(X(hcx - dir * 7), Y(hcy - 6), '#fff0c9');
  }

  /* --------------------------- weapons ------------------------------ */
  function weapon(hand0, ang, len, which) {
    var hand = [hand0[0], hand0[1] + HY];
    var a = (ang * Math.PI) / 180;
    var tx = hand[0] + Math.cos(a) * len, ty = hand[1] + Math.sin(a) * len;
    var pa = a + Math.PI / 2;
    if (which === 'glaive') {
      var bx = hand[0] - Math.cos(a) * 13, by = hand[1] - Math.sin(a) * 13;
      pline(X(bx), Y(by), X(tx), Y(ty), 3, C('#53381f'));
      pline(X(bx), Y(by), X(tx), Y(ty), 1, C('#8d6239'));
      rect(X(bx) - 1, Y(by) - 1, 3, 3, C('#f5c33a'));
      var mx = hand[0] + Math.cos(a) * (len - 13), my = hand[1] + Math.sin(a) * (len - 13);
      /* curved blade */
      pline(X(mx), Y(my), X(tx), Y(ty), 4, C('#fff0f4'));
      pline(X(mx + Math.cos(a) * 3), Y(my + Math.sin(a) * 3), X(tx), Y(ty), 2, C('#ff4d7a'));
      pline(X(mx + Math.cos(pa) * 2), Y(my + Math.sin(pa) * 2), X(tx), Y(ty), 2, C('#fff0f4'));
      rect(X(mx) - 2, Y(my) - 2, 5, 5, C('#f5c33a'));
      rect(X(mx) - 1, Y(my) - 1, 3, 3, C('#ff4d7a'));
      glow(X(tx), Y(ty), 6, '#ff5d8f', 0.55);
    } else if (which === 'daggers') {
      pline(X(hand[0]), Y(hand[1]), X(tx), Y(ty), 3, C('#eafcff'));
      pline(X(hand[0]), Y(hand[1]), X(tx), Y(ty), 1, C(c.accent));
      var hx2 = hand[0] - Math.cos(a) * 4, hy2 = hand[1] - Math.sin(a) * 4;
      pline(X(hand[0]), Y(hand[1]), X(hx2), Y(hy2), 3, C('#1f2b3d'));
      pline(X(hand[0] + Math.cos(pa) * 2.5), Y(hand[1] + Math.sin(pa) * 2.5),
            X(hand[0] - Math.cos(pa) * 2.5), Y(hand[1] - Math.sin(pa) * 2.5), 2, C('#f5c33a'));
      glow(X(tx), Y(ty), 5, c.accent, 0.5);
    } else {
      var gx = hand[0] + Math.cos(a) * 2.5, gy = hand[1] + Math.sin(a) * 2.5;
      pline(X(hand[0] - Math.cos(a) * 5), Y(hand[1] - Math.sin(a) * 5), X(gx), Y(gy), 3, C('#3a2a1a'));
      rect(X(hand[0] - Math.cos(a) * 6) - 1, Y(hand[1] - Math.sin(a) * 6) - 1, 3, 3, C('#f5c33a'));
      pline(X(gx), Y(gy), X(tx), Y(ty), 4, C('#f4fbff'));
      pline(X(gx), Y(gy), X(tx), Y(ty), 2, C('#b9d9ff'));
      pline(X(gx), Y(gy), X(tx), Y(ty), 1, C(c.accent));
      pline(X(gx + Math.cos(pa) * 4), Y(gy + Math.sin(pa) * 4), X(gx - Math.cos(pa) * 4), Y(gy - Math.sin(pa) * 4), 2, C('#f5c33a'));
      px(X(gx), Y(gy), C('#ffe9a0'));
      glow(X(tx), Y(ty), 6, c.accent, 0.55);
    }
  }

  /* flat on her back, which needs its own drawing rather than a rotation */
  function downed() {
    var D = function (x) { return sx + dir * x; };
    var h = C(c.hair), h2 = C(c.hair2), hl = C(c.hairLt);
    /* hair fanned out on the ground behind the head */
    ellipseFill(D(-17), sy - 4, 8, 6, h2);
    ellipseFill(D(-20), sy - 3, 5, 4, h);
    if (c.hairStyle === 'braid' || c.hairStyle === 'ponytail') {
      for (var b = 0; b < 5; b++) ellipseFill(D(-22 - b * 4), sy - 3 + Math.sin(b) * 2, 3.4 - b * 0.4, 3 - b * 0.3, b % 2 ? h : h2);
    } else {
      ellipseFill(D(-20), sy - 9, 4, 4, h); ellipseFill(D(-20), sy + 1, 4, 4, h);
    }
    /* legs sprawled */
    pline(D(3), sy - 4, D(10), sy - 7, 5, C(c.bottom2));
    pline(D(10), sy - 7, D(17), sy - 5, 4, C(c.boot2));
    pline(D(3), sy - 2, D(11), sy - 1, 5, C(c.bottom));
    pline(D(11), sy - 1, D(18), sy - 2, 4, C(c.boot));
    rect(D(17) - 3, sy - 7, 6, 3, C(c.boot2));
    rect(D(18) - 3, sy - 3, 6, 3, C(c.boot));
    /* torso lying flat */
    var tx0 = Math.min(D(-6), D(4)), tw = 10;
    rect(tx0, sy - 9, tw, 8, C(c.inner));
    rect(Math.min(D(0), D(5)), sy - 8, 5, 6, C(c.skin));
    if (c.id === 'rumi') { rect(tx0, sy - 10, tw, 3, C(c.top)); rect(tx0, sy - 3, tw, 2, C(c.top)); }
    else if (c.id === 'mira') rect(tx0, sy - 10, tw, 5, C(c.top));
    else rect(tx0, sy - 10, tw, 5, C(c.top));
    /* arms flung out */
    pline(D(-4), sy - 9, D(-8), sy - 13, 3, C(c.skin));
    pline(D(-4), sy - 2, D(-9), sy + 1, 3, C(c.skinSh));
    /* head */
    ellipseFill(D(-12), sy - 6, 7, 7, C(c.skin));
    ellipseFill(D(-15), sy - 6, 4, 7, h);
    ellipseFill(D(-12), sy - 11, 7, 3, h);
    ellipseFill(D(-12), sy - 1, 7, 3, h);
    if (!SIL) {
      pline(D(-12), sy - 9, D(-9), sy - 7, 1, '#2a1430');
      pline(D(-9), sy - 9, D(-12), sy - 7, 1, '#2a1430');
      pline(D(-12), sy - 5, D(-9), sy - 3, 1, '#2a1430');
      pline(D(-9), sy - 5, D(-12), sy - 3, 1, '#2a1430');
      rect(D(-7) - 1, sy - 7, 2, 2, '#8c2a46');
    }
    /* weapon on the ground beside her */
    if (c.weapon === 'glaive') pline(D(6), sy + 1, D(26), sy - 1, 2, C('#53381f'));
    else if (c.weapon === 'sword') pline(D(6), sy + 1, D(22), sy, 2, C('#f4fbff'));
    else { pline(D(8), sy + 1, D(14), sy, 2, C('#eafcff')); pline(D(14), sy + 2, D(20), sy + 1, 2, C('#eafcff')); }
  }

  /* ---------------------------- paint ------------------------------- */
  function body(ox, oy) {
    var bx = sx, by = sy;
    sx += ox; sy += oy;
    if (o.ko) {
      downed();
    } else {
      hairBack();
      arm(p.hB, true);
      if (c.weapon === 'daggers') weapon(p.hB, p.wAng - 38, 13, 'daggers');
      leg(p.fB, true);
      leg(p.fF, false);
      torso();
      head();
      arm(p.hF, false);
      if (c.weapon === 'sword') weapon(p.hF, p.wAng, 28, 'sword');
      else if (c.weapon === 'glaive') weapon(p.hF, p.wAng, 34, 'glaive');
      else weapon(p.hF, p.wAng, 13, 'daggers');
    }
    sx = bx; sy = by;
  }

  if (o.aura) glow(sx, sy - 24, 22 + o.aura * 10, c.accent, 0.3 + o.aura * 0.3);
  if (TINT) { body(0, 0); return; }    /* already a flash pass */
  outlined(body, sx, sy - 22);
}

/* ------------------------------------------------------------------ */
/* demons                                                              */
/* ------------------------------------------------------------------ */
var DEMON = {
  gremlin: { h: 30, w: 15, hp: 34, dmg: 4, spd: 0.52, reach: 24, body: '#4c2f80', body2: '#2d1a52',
             rim: '#8f68dd', mark: '#ff4fb0', core: '#44f0d8', score: 120, mass: 0.8 },
  stalker: { h: 42, w: 16, hp: 56, dmg: 7, spd: 0.46, reach: 28, body: '#4d2363', body2: '#2b1139',
             rim: '#bb5fe4', mark: '#56e8ff', core: '#ff5bd0', score: 220, mass: 1.0 },
  brute:   { h: 56, w: 27, hp: 150, dmg: 12, spd: 0.26, reach: 34, body: '#5c2a46', body2: '#35172a',
             rim: '#dd7b8c', mark: '#ffb13f', core: '#7cff5b', score: 480, mass: 2.4 },
  spitter: { h: 44, w: 17, hp: 70, dmg: 7, spd: 0.30, reach: 96, body: '#1f4a5e', body2: '#102935',
             rim: '#5fe2f0', mark: '#b7ff3f', core: '#ff8a3f', score: 300, mass: 1.0 },
  boss:    { h: 80, w: 37, hp: 1250, dmg: 15, spd: 0.34, reach: 44, body: '#46194f', body2: '#260c31',
             rim: '#f065c6', mark: '#ffd23f', core: '#7df9ff', score: 4000, mass: 6 }
};

/* deterministic little PRNG so a demon's markings never shimmer */
function seeded(seed) {
  var s = seed >>> 0 || 1;
  return function () { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
function makeMarks(type, seed) {
  var r = seeded(seed), d = DEMON[type], m = [], n = type === 'boss' ? 16 : type === 'brute' ? 11 : 7;
  for (var i = 0; i < n; i++) {
    var y = d.h * (0.12 + r() * 0.78);
    var x = (r() * 2 - 1) * (d.w * 0.5);
    var a = r() * Math.PI * 2;
    m.push({ x: x, y: y, a: a, l: 3 + r() * (d.w * 0.35), c: r() < 0.3 ? d.core : d.mark, k: r() });
  }
  return m;
}

function drawCrystal(cx, cy, r, col, hpFrac, t, bright) {
  if (SIL) return;
  /* faceted gem: two stacked triangles of pixel rows */
  var up = Math.round(r * 1.25), lo = Math.round(r * 0.72);
  var pulse = 0.72 + Math.sin(t * 5) * 0.18 + (1 - hpFrac) * 0.4;
  glow(cx, cy, r * (2.2 + (1 - hpFrac) * 1.6), col, clamp(0.45 * pulse * (bright || 1), 0, 1));
  var y, wdt;
  for (y = -up; y <= 0; y++) {
    wdt = Math.round(r * (1 - Math.abs(y) / (up + 1)) * 0.95) + 1;
    rect(cx - wdt, cy + y, wdt * 2 + 1, 1, col);
  }
  for (y = 1; y <= lo; y++) {
    wdt = Math.round(r * (1 - y / (lo + 1)));
    rect(cx - wdt, cy + y, wdt * 2 + 1, 1, col);
  }
  /* facets */
  rect(cx - 1, cy - up + 1, 1, up + lo - 1, '#ffffff');
  pline(cx - r + 1, cy - 1, cx, cy - up + 1, 1, '#ffffff');
  /* cracks appear as it loses health */
  if (hpFrac < 0.66) pline(cx - r + 1, cy + 1, cx + 1, cy - 2, 1, '#2a0a1e');
  if (hpFrac < 0.33) { pline(cx + r - 1, cy - 2, cx - 1, cy + 2, 1, '#2a0a1e'); pline(cx, cy - up + 2, cx + 2, cy, 1, '#2a0a1e'); }
}

function drawDemon(d, sx, sy, t) {
  var s = DEMON[d.type];
  sx = Math.round(sx); sy = Math.round(sy);
  var dir = d.dir;
  var hpF = clamp(d.hp / d.hpMax, 0, 1);
  var body = C(s.body), body2 = C(s.body2), rim = C(s.rim);
  var breathe = Math.sin(t * 3 + d.seed) * 0.6;
  var anim = d.anim || 0;
  function X(x) { return sx + dir * x; }
  function Y(y) { return sy - y; }

  /* shared: glowing pattern over the hide */
  function patterns(scaleY) {
    if (SIL) return;
    g.save(); g.globalCompositeOperation = 'lighter';
    for (var i = 0; i < d.marks.length; i++) {
      var m = d.marks[i];
      var fl = 0.55 + 0.45 * Math.sin(t * 2.4 + m.k * 9 + d.seed);
      g.globalAlpha = (0.35 + fl * 0.4) * (0.6 + (1 - hpF) * 0.8);
      var mx = m.x, my = m.y * (scaleY || 1) + breathe;
      pline(X(mx), Y(my), X(mx + Math.cos(m.a) * m.l), Y(my + Math.sin(m.a) * m.l), 1, m.c);
      if (m.k > 0.55) px(X(mx + Math.cos(m.a) * m.l), Y(my + Math.sin(m.a) * m.l), '#ffffff');
    }
    g.restore();
  }
  function eyes(ex, ey, w, col) {
    if (SIL) return;
    var open = d.stun > 0 ? 0.45 : 1;
    rect(X(ex) - w, Y(ey), w * 2 + 1, Math.max(1, Math.round(3 * open)), '#0a0410');
    g.save(); g.globalCompositeOperation = 'lighter';
    rect(X(ex) - w + 1, Y(ey), w * 2 - 1, Math.max(1, Math.round(2 * open)), col);
    g.restore();
    glow(X(ex), Y(ey), 4, col, 0.4);
  }

  if (d.type === 'gremlin') {
    var hop = Math.abs(Math.sin(t * 6 + d.seed)) * (d.vx !== 0 ? 2 : 0);
    sy -= hop;
    /* legs */
    pline(X(-4), Y(7), X(-5), Y(0), 3, body2); pline(X(4), Y(7), X(5), Y(0), 3, body2);
    rect(X(-5) - 2, Y(0) - 1, 5, 2, body2); rect(X(5) - 2, Y(0) - 1, 5, 2, body2);
    /* round body */
    ellipseFill(X(0), Y(13 + breathe), 9, 9, body);
    ellipseFill(X(dir * 3), Y(14 + breathe), 6, 6, rim);
    ellipseFill(X(0), Y(13 + breathe), 8, 8, body);
    /* arms */
    var sw = Math.sin(t * 7 + d.seed) * 3 + (d.state === 'attack' ? 7 : 0);
    pline(X(-8), Y(16), X(-11), Y(10 + sw), 3, body2);
    pline(X(8), Y(16), X(12), Y(10 - sw), 3, body);
    /* claws */
    px(X(12), Y(9 - sw), '#ffe9f7'); px(X(-11), Y(9 + sw), '#ffe9f7');
    /* horns + ears */
    pline(X(-5), Y(20), X(-8), Y(26), 2, rim); pline(X(5), Y(20), X(8), Y(26), 2, rim);
    patterns(1);
    eyes(dir * 3, 15, 3, s.mark);
    px(X(dir * 3 + 1), Y(16), '#ffffff');
    /* grin */
    rect(X(dir * 2) - 2, Y(11), 5, 1, '#0a0410');
    px(X(dir * 2) - 1, Y(10), '#fff0fa'); px(X(dir * 2) + 2, Y(10), '#fff0fa');
    drawCrystal(X(0), Y(13), 3, C(s.core), hpF, t + d.seed, 1);

  } else if (d.type === 'stalker') {
    pline(X(-3), Y(16), X(-5), Y(0), 3, body2); pline(X(3), Y(16), X(5), Y(0), 3, body);
    rect(X(-5) - 2, Y(0) - 1, 5, 2, body2); rect(X(5) - 2, Y(0) - 1, 5, 2, body2);
    rect(X(0) - 6, Y(30 + breathe), 12, 16, body);
    rect(X(dir * 4) - 2, Y(30 + breathe), 4, 16, rim);
    rect(X(0) - 6, Y(30 + breathe), 12, 2, body2);
    var rch = d.state === 'attack' ? 9 : Math.sin(t * 3 + d.seed) * 2;
    pline(X(-5), Y(27), X(-9 - rch), Y(18), 3, body2);
    pline(X(5), Y(27), X(10 + rch), Y(19), 3, body);
    pline(X(10 + rch), Y(19), X(14 + rch), Y(16), 2, '#ffd9f3');
    ellipseFill(X(0), Y(35 + breathe), 6, 7, body);
    pline(X(-4), Y(40), X(-9), Y(49), 2, rim); pline(X(4), Y(40), X(9), Y(49), 2, rim);
    patterns(1);
    eyes(dir * 2, 35, 4, s.mark);
    drawCrystal(X(0), Y(26), 4, C(s.core), hpF, t + d.seed, 1);

  } else if (d.type === 'brute') {
    var sqw = d.state === 'attack' ? 3 : 0;
    pline(X(-7), Y(20), X(-9), Y(0), 6, body2); pline(X(7), Y(20), X(9), Y(0), 6, body);
    rect(X(-9) - 4, Y(0) - 2, 9, 3, body2); rect(X(9) - 4, Y(0) - 2, 9, 3, body2);
    rect(X(0) - 13, Y(44 + breathe - sqw), 26, 26 + sqw, body);
    rect(X(dir * 8) - 5, Y(44 + breathe), 10, 24, rim);
    rect(X(0) - 13, Y(44 + breathe - sqw), 26, 3, body2);
    /* shoulder plates */
    ellipseFill(X(-12), Y(42), 6, 5, body2); ellipseFill(X(12), Y(42), 6, 5, rim);
    var punch = d.state === 'attack' ? 12 : 0;
    pline(X(-13), Y(40), X(-17), Y(22), 5, body2);
    pline(X(13), Y(40), X(16 + punch), Y(26 - punch * 0.4), 5, body);
    ellipseFill(X(16 + punch), Y(24 - punch * 0.4), 5, 5, body);
    /* head sunk into shoulders */
    ellipseFill(X(0), Y(49 + breathe), 7, 6, body);
    pline(X(-6), Y(52), X(-12), Y(62), 3, rim); pline(X(6), Y(52), X(12), Y(62), 3, rim);
    pline(X(-2), Y(54), X(-3), Y(60), 2, rim); pline(X(2), Y(54), X(3), Y(60), 2, rim);
    patterns(1);
    eyes(dir * 2, 49, 4, s.mark);
    rect(X(0) - 4, Y(45), 9, 1, '#0a0410');
    /* chest plate hides the core until it is broken off */
    if (d.armor > 0) {
      rect(X(0) - 8, Y(36), 17, 12, '#4a2b3a');
      rect(X(0) - 8, Y(36), 17, 2, '#6b4155');
      rect(X(0) - 6, Y(33), 13, 1, '#2a1620');
      for (var ci = 0; ci < 3; ci++) if (d.armor < 1 - ci * 0.3) pline(X(-7 + ci * 5), Y(35), X(-3 + ci * 5), Y(46), 1, '#1a0c14');
      glow(X(0), Y(31), 6, C(s.core), 0.25);
    } else {
      drawCrystal(X(0), Y(31), 7, C(s.core), hpF, t + d.seed, 1.3);
    }

  } else if (d.type === 'spitter') {
    var fl = Math.sin(t * 2.5 + d.seed) * 2;
    sy -= 4 + fl;
    /* tattered lower half instead of legs */
    g.save(); g.globalAlpha = 0.8;
    for (var w2 = 0; w2 < 5; w2++) {
      var wx = -6 + w2 * 3;
      pline(X(wx), Y(14), X(wx + Math.sin(t * 3 + w2) * 3), Y(-2 - fl), 2, body2);
    }
    g.restore();
    rect(X(0) - 7, Y(32 + breathe), 14, 18, body);
    rect(X(dir * 4) - 3, Y(32 + breathe), 6, 18, rim);
    var cast = d.state === 'attack' ? 1 : 0;
    pline(X(-6), Y(29), X(-11), Y(20 + cast * 12), 3, body2);
    pline(X(6), Y(29), X(12), Y(20 + cast * 14), 3, body);
    if (cast) glow(X(12 * dir > 0 ? 12 : 12), Y(34), 5, C(s.mark), 0.6);
    ellipseFill(X(0), Y(38 + breathe), 7, 8, body);
    /* hood */
    ellipseFill(X(0), Y(42 + breathe), 8, 6, body2);
    rect(X(0) - 8, Y(40), 17, 3, body2);
    patterns(1);
    eyes(dir * 2, 37, 4, s.mark);
    drawCrystal(X(0), Y(28), 5, C(s.core), hpF, t + d.seed, 1);

  } else {
    /* ---- boss: the crowned one ---- */
    var ph = d.phase || 1;
    var bb = Math.sin(t * 2 + d.seed) * 1.5;
    pline(X(-10), Y(26), X(-14), Y(0), 7, body2); pline(X(10), Y(26), X(14), Y(0), 7, body);
    rect(X(-14) - 6, Y(0) - 3, 13, 4, body2); rect(X(14) - 6, Y(0) - 3, 13, 4, body2);
    /* cloak */
    g.save(); g.globalAlpha = 0.95;
    for (var k2 = -3; k2 <= 3; k2++) {
      pline(X(k2 * 5), Y(56), X(k2 * 8 + Math.sin(t * 1.6 + k2) * 4), Y(4), 4, k2 % 2 ? body2 : '#1d0a28');
    }
    g.restore();
    rect(X(0) - 15, Y(62 + bb), 30, 30, body);
    rect(X(dir * 9) - 6, Y(62 + bb), 12, 28, rim);
    rect(X(0) - 15, Y(62 + bb), 30, 3, body2);
    var swing = d.state === 'attack' ? 1 : 0;
    pline(X(-15), Y(57), X(-22 - swing * 6), Y(34 + swing * 10), 5, body2);
    pline(X(15), Y(57), X(22 + swing * 8), Y(34 + swing * 6), 5, body);
    ellipseFill(X(22 + swing * 8), Y(32 + swing * 6), 6, 6, body);
    ellipseFill(X(-22 - swing * 6), Y(32 + swing * 10), 6, 6, body2);
    /* head and crown of horns */
    ellipseFill(X(0), Y(70 + bb), 9, 9, body);
    for (var hcount = -2; hcount <= 2; hcount++) {
      pline(X(hcount * 4), Y(76), X(hcount * 8), Y(86 + Math.abs(hcount) * -3), 2, rim);
      px(X(hcount * 8), Y(86 + Math.abs(hcount) * -3), '#fff0c9');
    }
    patterns(1);
    eyes(dir * 3, 70, 5, ph > 1 ? '#ff2b5e' : s.mark);
    rect(X(0) - 5, Y(65), 11, 2, '#0a0410');
    for (var ti = 0; ti < 5; ti++) px(X(-4 + ti * 2), Y(64), '#fff0fa');
    drawCrystal(X(0), Y(48), 7, C(s.core), hpF, t + d.seed, 1.4);
    if (ph > 1) glow(X(0), Y(45), 26, '#ff2b5e', 0.25);
  }
}

/* ------------------------------------------------------------------ */
/* world art — parallax city built once per stage                      */
/* ------------------------------------------------------------------ */
var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function mix(c1, c2, t) {
  function hx(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
  var a = hx(c1), b = hx(c2), o = '#';
  for (var i = 0; i < 3; i++) {
    var v = Math.round(lerp(a[i], b[i], t)).toString(16);
    o += v.length < 2 ? '0' + v : v;
  }
  return o;
}
/* vertical gradient with ordered dithering — keeps the pixel feel */
function ditherV(x, y, w, h, c1, c2) {
  if (SMOOTH) {
    var grad = g.createLinearGradient(0, y, 0, y + h);
    grad.addColorStop(0, c1); grad.addColorStop(1, c2);
    g.fillStyle = grad; g.fillRect(x, y, w, h);
    return;
  }
  for (var j = 0; j < h; j++) {
    var t = j / (h - 1 || 1);
    var lo = mix(c1, c2, Math.floor(t * 8) / 8);
    var hi = mix(c1, c2, Math.min(1, Math.floor(t * 8) / 8 + 0.125));
    var f = (t * 8) % 1;
    for (var i = 0; i < w; i++) {
      var th = BAYER[(i & 3) + ((j & 3) << 2)] / 16;
      px(x + i, y + j, f > th ? hi : lo);
    }
  }
}

var THEMES = [
  { key: 'market', name: 'NEON MARKET',
    skyA: '#140b2e', skyB: '#4a1550', skyC: '#a8325f', skyD: '#ff8a4c',
    far: '#1d1038', mid: '#271445', near: '#160c28',
    neon: ['#ff3fa4', '#3fe8ff', '#ffd23f', '#9b5bff', '#4fff9b'],
    road: '#201433', road2: '#2c1b44', line: '#ffd23f',
    fog: '#3a1a5c', weather: 'sparks' },
  { key: 'rooftop', name: 'RAIN ROOFTOPS',
    skyA: '#06101f', skyB: '#0d2338', skyC: '#1d4a63', skyD: '#49889b',
    far: '#0b1b2b', mid: '#102638', near: '#09131f',
    neon: ['#3fe8ff', '#5b8bff', '#b6f0ff', '#ff6fae', '#9bffdc'],
    road: '#14202e', road2: '#1b2b3c', line: '#7fd4ff',
    fog: '#17384f', weather: 'rain' },
  { key: 'gate', name: 'THE DEMON GATE',
    skyA: '#120210', skyB: '#3b0520', skyC: '#7d0a2c', skyD: '#ff5a2b',
    far: '#1b0518', mid: '#260823', near: '#120310',
    neon: ['#ff2b5e', '#ff8a3f', '#ffd23f', '#c23fff', '#ff5bd0'],
    road: '#1c0716', road2: '#290b20', line: '#ff5a2b',
    fog: '#5a0f2e', weather: 'embers' }
];

function buildStage(theme, worldLen) {
  var T = theme;
  var st = { theme: T, worldLen: worldLen, layers: [] };
  var rr = seeded(theme.key.charCodeAt(0) * 7919 + worldLen);

  /* --- sky: static, screen sized --- */
  var sky = cv(W, H);
  withCtx(sky, function () {
    ditherV(0, 0, W, 80, T.skyA, T.skyB);
    ditherV(0, 80, W, 52, T.skyB, T.skyC);
    ditherV(0, 132, W, 22, T.skyC, T.skyD);
    /* moon */
    if (T.key !== 'gate') {
      glow(304, 38, 24, '#ffe8c9', 0.30);
      ellipseFill(304, 38, 12, 12, '#fff3dd');
      ellipseFill(300, 34, 3, 3, '#e9d4b8'); ellipseFill(308, 43, 2, 2, '#e9d4b8');
      ellipseFill(309, 32, 2, 2, '#e9d4b8');
    } else {
      glow(304, 38, 32, '#ff4a2b', 0.42);
      ellipseFill(304, 38, 14, 14, '#ff7b3f');
      ellipseFill(300, 34, 4, 3, '#ffb36b'); ellipseFill(309, 44, 3, 2, '#d6381c');
    }
    /* stars */
    for (var i = 0; i < 90; i++) {
      var sx2 = Math.floor(rr() * W), sy2 = Math.floor(rr() * 96);
      g.globalAlpha = 0.25 + rr() * 0.6;
      px(sx2, sy2, '#ffffff');
    }
    g.globalAlpha = 1;
    /* cloud bands */
    for (var c2 = 0; c2 < 7; c2++) {
      var cy2 = 50 + rr() * 68, cw = 60 + rr() * 150, cx2 = rr() * W;
      g.globalAlpha = 0.16 + rr() * 0.12;
      ellipseFill(cx2, cy2, cw / 2, 3 + rr() * 4, mix(T.skyC, '#ffffff', 0.35));
      g.globalAlpha = 1;
    }
  });
  st.sky = sky;

  /* --- far skyline --- */
  var fw = Math.ceil(worldLen * 0.18) + W;
  var far = cv(fw, H);
  withCtx(far, function () {
    var x = -20;
    while (x < fw) {
      var bw = 16 + Math.floor(rr() * 34), bh = 30 + Math.floor(rr() * 70);
      var top = HORIZON - bh;
      rect(x, top, bw, bh + 10, T.far);
      rect(x, top, bw, 1, mix(T.far, '#ffffff', 0.18));
      /* antenna */
      if (rr() < 0.3) { rect(x + (bw >> 1), top - 10, 1, 10, T.far); px(x + (bw >> 1), top - 11, '#ff5b5b'); }
      /* windows */
      for (var wy = top + 4; wy < HORIZON - 2; wy += 5) {
        for (var wx = x + 3; wx < x + bw - 2; wx += 4) {
          if (rr() < 0.42) {
            g.globalAlpha = 0.35 + rr() * 0.5;
            px(wx, wy, pick(T.neon)); g.globalAlpha = 1;
          }
        }
      }
      x += bw + 2 + Math.floor(rr() * 7);
    }
    /* haze over the base of the skyline */
    for (var hy = 0; hy < 26; hy++) {
      g.globalAlpha = (hy / 26) * 0.55;
      rect(0, HORIZON - 26 + hy, fw, 1, T.fog);
    }
    g.globalAlpha = 1;
  });
  st.layers.push({ c: far, p: 0.18, y: 0 });

  /* --- mid buildings with neon signage --- */
  var mw = Math.ceil(worldLen * 0.45) + W;
  var mid = cv(mw, H);
  withCtx(mid, function () {
    var x = -30;
    while (x < mw) {
      var bw = 42 + Math.floor(rr() * 56), bh = 54 + Math.floor(rr() * 72);
      var top = HORIZON + 6 - bh;
      rect(x, top, bw, bh + 24, T.mid);
      rect(x, top, bw, 2, mix(T.mid, '#ffffff', 0.22));
      rect(x + bw - 2, top, 2, bh + 24, mix(T.mid, '#000000', 0.35));
      /* window grid */
      for (var wy = top + 6; wy < HORIZON; wy += 8) {
        for (var wx = x + 4; wx < x + bw - 5; wx += 7) {
          var lit = rr() < 0.4;
          rect(wx, wy, 4, 5, lit ? mix(pick(T.neon), '#ffffff', 0.4) : mix(T.mid, '#000000', 0.45));
          if (lit) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.22; rect(wx - 1, wy - 1, 6, 7, pick(T.neon)); g.restore(); }
        }
      }
      /* vertical neon sign */
      if (rr() < 0.72) {
        var col = pick(T.neon);
        var sgx = x + (rr() < 0.5 ? 3 : bw - 9), sgy = top + 8, sgh = 14 + Math.floor(rr() * 5) * 8;
        rect(sgx, sgy, 7, sgh, mix(T.mid, '#000000', 0.5));
        rect(sgx, sgy, 7, 1, col);
        for (var q = 0; q < sgh - 6; q += 8) {
          rect(sgx + 2, sgy + 4 + q, 3, 3, col);
          px(sgx + 1, sgy + 5 + q, col); px(sgx + 5, sgy + 5 + q, col);
        }
        g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.3;
        rect(sgx - 3, sgy - 2, 13, sgh + 4, col); g.restore();
      }
      /* horizontal banner */
      if (rr() < 0.5) {
        var col2 = pick(T.neon), byy = top + 4 + Math.floor(rr() * 20);
        rect(x + 4, byy, bw - 8, 6, mix(T.mid, '#000000', 0.55));
        for (var bq = 0; bq < bw - 14; bq += 6) rect(x + 7 + bq, byy + 2, 3, 2, col2);
        g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.26;
        rect(x + 2, byy - 2, bw - 4, 10, col2); g.restore();
      }
      x += bw + 1;
    }
  });
  st.layers.push({ c: mid, p: 0.45, y: 0 });

  /* --- near layer: shopfronts, lamps, cables, lanterns --- */
  var nw = Math.ceil(worldLen * 0.80) + W;
  var near = cv(nw, H);
  withCtx(near, function () {
    /* back wall of the street */
    rect(0, HORIZON - 30, nw, 30 + 8, T.near);
    rect(0, HORIZON - 30, nw, 2, mix(T.near, '#ffffff', 0.16));
    var x = 0;
    while (x < nw) {
      var sw = 46 + Math.floor(rr() * 40);
      var col = pick(T.neon);
      /* shutter / shopfront */
      rect(x + 3, HORIZON - 25, sw - 8, 25, mix(T.near, '#000000', 0.3));
      for (var sy3 = HORIZON - 24; sy3 < HORIZON; sy3 += 3) rect(x + 4, sy3, sw - 10, 1, mix(T.near, '#ffffff', 0.07));
      /* doorway light */
      if (rr() < 0.5) {
        rect(x + 10, HORIZON - 20, 12, 20, mix(col, '#000000', 0.55));
        g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.3;
        rect(x + 7, HORIZON - 23, 18, 26, col); g.restore();
      }
      /* awning */
      if (rr() < 0.6) {
        var a2 = pick(T.neon);
        for (var ax = 0; ax < sw - 8; ax++) px(x + 3 + ax, HORIZON - 27, ((ax >> 2) & 1) ? a2 : mix(a2, '#ffffff', 0.5));
        rect(x + 3, HORIZON - 26, sw - 8, 2, mix(a2, '#000000', 0.45));
      }
      /* sign over the door */
      if (rr() < 0.65) {
        var c3 = pick(T.neon);
        rect(x + 6, HORIZON - 36, sw - 14, 8, mix(T.near, '#000000', 0.5));
        for (var gq = 0; gq < sw - 22; gq += 7) { rect(x + 9 + gq, HORIZON - 34, 4, 4, c3); px(x + 10 + gq, HORIZON - 35, '#ffffff'); }
        g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.33;
        rect(x + 3, HORIZON - 39, sw - 8, 14, c3); g.restore();
      }
      x += sw;
    }
    /* street lamps + paper lanterns */
    for (var lx = 20; lx < nw; lx += 96 + Math.floor(rr() * 40)) {
      rect(lx, HORIZON - 54, 2, 54, mix(T.near, '#ffffff', 0.1));
      rect(lx - 4, HORIZON - 58, 10, 4, mix(T.near, '#ffffff', 0.18));
      glow(lx + 1, HORIZON - 54, 16, '#ffd9a0', 0.5);
      ellipseFill(lx + 1, HORIZON - 55, 3, 2, '#fff0c9');
      if (T.key === 'gate') {
        /* iron braziers burning along the approach */
        for (var li = 1; li <= 2; li++) {
          var bnx = lx + li * 30;
          if (bnx > nw) break;
          rect(bnx - 1, HORIZON - 22, 3, 22, '#2a1118');
          rect(bnx - 5, HORIZON - 28, 11, 6, '#3a1a22');
          rect(bnx - 5, HORIZON - 28, 11, 1, '#5e2b33');
          for (var fl2 = 0; fl2 < 7; fl2++)
            rect(bnx - 3 + (fl2 % 4), HORIZON - 34 + Math.floor(fl2 / 3) * 3, 2, 3, fl2 % 3 ? '#ff7b2b' : '#ffd23f');
          glow(bnx, HORIZON - 32, 16, '#ff6a2b', 0.6);
        }
      } else {
        /* lanterns strung along */
        for (var li2 = 1; li2 <= 3; li2++) {
          var lnx = lx + li2 * 22, lny = HORIZON - 50 + Math.sin(li2) * 3;
          if (lnx > nw) break;
          ellipseFill(lnx, lny, 4, 5, li2 % 2 ? '#e8403f' : '#ffb13f');
          rect(lnx - 4, lny - 1, 9, 1, '#2a0f16');
          glow(lnx, lny, 8, li2 % 2 ? '#ff6b5c' : '#ffd23f', 0.42);
        }
      }
    }
    /* cables */
    g.globalAlpha = 0.8;
    for (var cb = 0; cb < nw; cb += 180) {
      for (var cx3 = 0; cx3 < 180 && cb + cx3 < nw; cx3++) {
        var t3 = cx3 / 180;
        px(cb + cx3, HORIZON - 62 + Math.sin(t3 * Math.PI) * 9, '#0d0718');
        px(cb + cx3, HORIZON - 68 + Math.sin(t3 * Math.PI) * 12, '#0d0718');
      }
    }
    g.globalAlpha = 1;
  });
  st.layers.push({ c: near, p: 0.80, y: 0 });

  /* --- floor: wet ground with neon reflections --- */
  var gw = Math.ceil(worldLen) + W;
  var floor = cv(gw, H);
  withCtx(floor, function () {
    /* the dither pattern repeats every 4px, so build one tile and stamp it */
    var tileW = Math.min(gw, 64);
    var bandH = H - HORIZON;
    ditherV(0, HORIZON, tileW, bandH, T.road, T.road2);
    for (var tx = tileW; tx < gw; tx += tileW) {
      var tw2 = Math.min(tileW, gw - tx);
      g.drawImage(floor, 0, HORIZON * SS, tw2 * SS, bandH * SS, tx, HORIZON, tw2, bandH);
    }
    /* kerb at the far edge */
    rect(0, HORIZON, gw, 2, mix(T.road, '#ffffff', 0.18));
    rect(0, HORIZON + 2, gw, 2, mix(T.road, '#000000', 0.4));
    /* paving seams, receding */
    for (var py2 = 0; py2 < 7; py2++) {
      var yy = GROUND_TOP - 4 + py2 * 10;
      g.globalAlpha = 0.16;
      rect(0, yy, gw, 1, mix(T.road, '#ffffff', 0.5));
      g.globalAlpha = 1;
    }
    for (var sx4 = 0; sx4 < gw; sx4 += 28) {
      g.globalAlpha = 0.13;
      pline(sx4, HORIZON + 6, sx4 - 10, GROUND_TOP + GROUND_DEPTH + 14, 1, mix(T.road, '#ffffff', 0.6));
      g.globalAlpha = 1;
    }
    /* centre line */
    for (var ml = 0; ml < gw; ml += 24) { g.globalAlpha = 0.5; rect(ml, GROUND_TOP + 24, 12, 2, T.line); g.globalAlpha = 1; }
    /* puddles reflecting the neon */
    for (var pz = 0; pz < Math.floor(gw / 70); pz++) {
      var qx = rr() * gw, qy = GROUND_TOP + rr() * GROUND_DEPTH, qr = 6 + rr() * 16;
      g.globalAlpha = 0.22;
      ellipseFill(qx, qy, qr, qr * 0.3, mix(T.road, '#ffffff', 0.35));
      g.globalAlpha = 0.5;
      var rc = pick(T.neon);
      ellipseFill(qx, qy, qr * 0.6, qr * 0.14, rc);
      g.globalAlpha = 0.25;
      for (var st2 = 0; st2 < 3; st2++) rect(qx - qr * 0.5, qy - 2 + st2 * 2, qr, 1, rc);
      g.globalAlpha = 1;
    }
    /* long vertical smears of neon reflection from the shopfronts */
    g.save(); g.globalCompositeOperation = 'lighter';
    for (var rf = 0; rf < gw; rf += 40 + Math.floor(rr() * 50)) {
      var rcol = pick(T.neon);
      for (var ry = 0; ry < 26; ry++) {
        g.globalAlpha = 0.12 * (1 - ry / 26);
        rect(rf + Math.sin(ry * 0.6) * 1.5, HORIZON + 4 + ry, 5, 1, rcol);
      }
    }
    g.restore(); g.globalAlpha = 1;
    /* props along the kerb and out in the road */
    for (var pr = 20; pr < gw; pr += 34 + Math.floor(rr() * 46)) {
      var farSide = rr() < 0.62;
      var py3 = farSide ? HORIZON + 4 + rr() * 10 : GROUND_TOP + GROUND_DEPTH - 2 + rr() * 8;
      var kind = Math.floor(rr() * 5);
      var pc = mix(T.near, '#ffffff', 0.14), pd = mix(T.near, '#000000', 0.45);
      if (kind === 0) {
        rect(pr, py3 - 11, 11, 11, pc); rect(pr, py3 - 11, 11, 1, mix(pc, '#ffffff', 0.3));
        rect(pr + 1, py3 - 10, 9, 9, pd); rect(pr + 2, py3 - 9, 7, 7, pc);
        rect(pr + 3, py3 - 18, 8, 7, pc); rect(pr + 4, py3 - 17, 6, 5, pd);
      } else if (kind === 1) {
        var bc = pick(T.neon);
        rect(pr, py3 - 13, 9, 13, pd); rect(pr + 1, py3 - 13, 7, 13, pc);
        rect(pr, py3 - 9, 9, 2, bc); rect(pr, py3 - 4, 9, 2, bc);
        rect(pr + 1, py3 - 14, 7, 1, mix(pc, '#ffffff', 0.4));
        g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.22; rect(pr - 2, py3 - 15, 13, 16, bc); g.restore();
      } else if (kind === 2) {
        for (var cw2 = 0; cw2 < 8; cw2++) rect(pr + 3 - cw2 * 0.4, py3 - 9 + cw2, 1 + cw2 * 0.8, 1, cw2 === 3 || cw2 === 4 ? '#f4f4f4' : '#e0632a');
        rect(pr - 1, py3 - 1, 9, 2, '#d2531f');
      } else if (kind === 3) {
        ellipseFill(pr + 4, py3 - 3, 5, 4, pd);
        ellipseFill(pr + 9, py3 - 2, 4, 3, mix(pd, '#ffffff', 0.12));
        px(pr + 4, py3 - 7, pd); px(pr + 9, py3 - 5, pd);
      } else {
        rect(pr + 2, py3 - 14, 3, 14, pd);
        rect(pr + 1, py3 - 17, 5, 4, pc);
        glow(pr + 3, py3 - 15, 7, '#ffd9a0', 0.4);
      }
    }
    /* grates and cracks */
    for (var dq = 0; dq < Math.floor(gw / 200); dq++) {
      var dx2 = rr() * gw, dy2 = GROUND_TOP + 10 + rr() * (GROUND_DEPTH - 16);
      rect(dx2, dy2, 14, 8, mix(T.road, '#000000', 0.5));
      for (var dl = 0; dl < 4; dl++) rect(dx2 + 2 + dl * 3, dy2 + 1, 1, 6, mix(T.road, '#ffffff', 0.2));
    }
  });
  st.floor = floor;
  return st;
}

/* ------------------------------------------------------------------ */
/* input                                                               */
/* ------------------------------------------------------------------ */
var K = {}, pressed = {};
var MAP = {
  arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right',
  arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down',
  ' ': 'jump', j: 'light', z: 'light', k: 'heavy', x: 'heavy',
  l: 'special', c: 'special', shift: 'dash', enter: 'start', escape: 'pause', p: 'pause',
  m: 'mute', '1': 'n1', '2': 'n2', '3': 'n3', r: 'retry', g: 'style'
};
function keyname(e) {
  var k = e.key ? e.key.toLowerCase() : '';
  return MAP[k] || null;
}
window.addEventListener('keydown', function (e) {
  var n = keyname(e);
  if (!n) return;
  if (!K[n]) pressed[n] = (pressed[n] || 0) + 1;
  K[n] = true;
  if (['left', 'right', 'up', 'down', 'jump', 'light', 'heavy', 'special', 'dash'].indexOf(n) >= 0) e.preventDefault();
  ensureAudio();
});
window.addEventListener('keyup', function (e) {
  var n = keyname(e);
  if (n) { K[n] = false; }
});
window.addEventListener('blur', function () { K = {}; });

/* touch */
(function () {
  var pad = document.getElementById('pad');
  var coarse = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) ||
              (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  if (coarse) pad.classList.add('on');
  var binds = { btnL: 'left', btnR: 'right', btnU: 'up', btnD: 'down', btnJ: 'jump', btnA: 'light', btnB: 'heavy', btnS: 'special' };
  Object.keys(binds).forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    var n = binds[id];
    function on(e) { e.preventDefault(); if (!K[n]) pressed[n] = (pressed[n] || 0) + 1; K[n] = true; ensureAudio(); }
    function off(e) { e.preventDefault(); K[n] = false; }
    el.addEventListener('touchstart', on, { passive: false });
    el.addEventListener('touchend', off, { passive: false });
    el.addEventListener('touchcancel', off, { passive: false });
    el.addEventListener('mousedown', on);
    window.addEventListener('mouseup', off);
  });
  view.addEventListener('touchstart', function (e) { pressed.start = (pressed.start || 0) + 1; ensureAudio(); e.preventDefault(); }, { passive: false });
  view.addEventListener('mousedown', function () { pressed.start = (pressed.start || 0) + 1; ensureAudio(); });
})();

/* ------------------------------------------------------------------ */
/* audio — small synth, no files                                       */
/* ------------------------------------------------------------------ */
var AC = null, master = null, muted = false, musicGain = null;
function ensureAudio() {
  if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
  var Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  AC = new Ctx();
  master = AC.createGain(); master.gain.value = 0.5; master.connect(AC.destination);
  musicGain = AC.createGain(); musicGain.gain.value = 0.32; musicGain.connect(master);
}
function tone(freq, dur, type, vol, slideTo, dest) {
  if (!AC || muted) return;
  var o = AC.createOscillator(), gn = AC.createGain();
  o.type = type || 'square';
  o.frequency.setValueAtTime(freq, AC.currentTime);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), AC.currentTime + dur);
  gn.gain.setValueAtTime(0.0001, AC.currentTime);
  gn.gain.exponentialRampToValueAtTime(vol || 0.2, AC.currentTime + 0.005);
  gn.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + dur);
  o.connect(gn); gn.connect(dest || master);
  o.start(); o.stop(AC.currentTime + dur + 0.02);
}
function noise(dur, vol, hp, dest) {
  if (!AC || muted) return;
  var n = Math.floor(AC.sampleRate * dur);
  var b = AC.createBuffer(1, n, AC.sampleRate), ch = b.getChannelData(0);
  for (var i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n);
  var src = AC.createBufferSource(); src.buffer = b;
  var f = AC.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp || 600;
  var gn = AC.createGain(); gn.gain.value = vol || 0.25;
  src.connect(f); f.connect(gn); gn.connect(dest || master);
  src.start();
}
var SFX = {
  slash: function () { noise(0.09, 0.16, 1800); tone(760, 0.07, 'sawtooth', 0.08, 380); },
  hit:   function () { noise(0.07, 0.3, 500); tone(180, 0.09, 'square', 0.16, 70); },
  heavy: function () { noise(0.14, 0.4, 260); tone(110, 0.18, 'sawtooth', 0.22, 42); },
  crack: function () { tone(1400, 0.06, 'square', 0.1, 2400); noise(0.06, 0.18, 2600); },
  shatter: function () {
    noise(0.3, 0.3, 1400);
    [1200, 1700, 2300, 900].forEach(function (f, i) { setTimeout(function () { tone(f, 0.12, 'triangle', 0.1, f * 1.6); }, i * 35); });
  },
  hurt:  function () { tone(320, 0.18, 'square', 0.18, 90); noise(0.1, 0.2, 400); },
  jump:  function () { tone(340, 0.12, 'square', 0.1, 680); },
  dash:  function () { noise(0.16, 0.14, 1200); },
  pick:  function () { tone(880, 0.07, 'triangle', 0.14); setTimeout(function () { tone(1320, 0.1, 'triangle', 0.12); }, 60); },
  select:function () { tone(660, 0.06, 'square', 0.14); setTimeout(function () { tone(990, 0.09, 'square', 0.12); }, 55); },
  move:  function () { tone(440, 0.04, 'square', 0.08); },
  special: function () {
    [440, 660, 880, 1320].forEach(function (f, i) { setTimeout(function () { tone(f, 0.3, 'sawtooth', 0.13, f * 2); }, i * 50); });
    noise(0.5, 0.25, 300);
  },
  win:   function () { [523, 659, 784, 1047].forEach(function (f, i) { setTimeout(function () { tone(f, 0.26, 'triangle', 0.16); }, i * 120); }); },
  lose:  function () { [392, 330, 262, 196].forEach(function (f, i) { setTimeout(function () { tone(f, 0.3, 'sawtooth', 0.14); }, i * 150); }); }
};

/* a driving loop per stage */
var music = { on: true, step: 0, next: 0, bpm: 148, pattern: 0 };
var BASSLINE = [
  [0, 0, 7, 0, 3, 0, 5, 7], [0, 0, 5, 0, 3, 0, 10, 7], [-2, 0, 5, 7, 3, 0, 8, 10]
];
function musicTick(now) {
  if (!AC || muted || !music.on) return;
  var spb = 60 / music.bpm / 2;
  if (now < music.next) return;
  music.next = (music.next === 0 ? now : music.next) + spb;
  var s = music.step++;
  var root = [55, 49, 46][music.pattern % 3];
  var line = BASSLINE[music.pattern % 3];
  var n = line[s % 8];
  tone(root * Math.pow(2, n / 12), spb * 0.9, 'sawtooth', 0.1, null, musicGain);
  if (s % 4 === 0) { noise(0.1, 0.3, 90, musicGain); tone(90, 0.1, 'sine', 0.3, 40, musicGain); }
  if (s % 8 === 4) noise(0.12, 0.2, 1400, musicGain);
  if (s % 2 === 1) noise(0.03, 0.06, 6000, musicGain);
  if (s % 16 === 14) tone(root * 4 * Math.pow(2, 7 / 12), spb * 0.6, 'square', 0.05, null, musicGain);
}

/* ------------------------------------------------------------------ */
/* world state                                                         */
/* ------------------------------------------------------------------ */
var state = 'title';
var T = 0;                      // running time
var stageIdx = 0, stage = null, waveIdx = 0;
var cam = 0, camMin = 0, camMax = 0;
var shake = 0, hitstop = 0, flashScreen = 0, fadeT = 0, fadeDir = 0, fadeThen = null;
var player = null, enemies = [], parts = [], texts = [], arcs = [], shards = [], drops = [], rings = [];
var selIdx = 0, titleT = 0, msg = null, msgT = 0, gateOpen = false, introT = 0, endT = 0;
var totalScore = 0, combo = 0, comboT = 0, bestCombo = 0, killCount = 0;
var weather = [];

function wts(x, z, y) { return [x - cam, GROUND_TOP + z * GROUND_DEPTH - (y || 0)]; }

/* ---- effects ---- */
function spark(x, z, y, n, col, pow) {
  for (var i = 0; i < n; i++) {
    parts.push({ x: x, z: z, y: y, vx: rnd(-1, 1) * (pow || 60), vy: rnd(0.2, 1) * (pow || 60),
                 vz: rnd(-0.3, 0.3), life: rnd(0.25, 0.6), max: 0.6, col: col, s: rndi(1, 2), grav: 240, lit: true });
  }
}
function dust(x, z, n) {
  for (var i = 0; i < n; i++) {
    parts.push({ x: x, z: z, y: 0, vx: rnd(-28, 28), vy: rnd(6, 34), vz: 0,
                 life: rnd(0.2, 0.45), max: 0.45, col: '#c8b4e8', s: 1, grav: 60, lit: false, fade: true });
  }
}
function crystalBurst(x, z, y, col, n) {
  for (var i = 0; i < n; i++) {
    shards.push({ x: x, z: z, y: y, vx: rnd(-80, 80), vy: rnd(30, 150), vz: rnd(-0.5, 0.5),
                  rot: rnd(0, 6.3), vr: rnd(-9, 9), life: rnd(0.6, 1.3), col: col, s: rndi(2, 4) });
  }
}
function ring(x, z, y, col, r) { rings.push({ x: x, z: z, y: y, col: col, r: 2, max: r || 26, life: 0.3, t: 0.3 }); }
function arc(x, z, y, dir, col, r, span, life) {
  arcs.push({ x: x, z: z, y: y, dir: dir, col: col, r: r, span: span || 2.0, t: 0, life: life || 0.16 });
}
function float(x, z, y, str, col, big) { texts.push({ x: x, z: z, y: y, s: str, col: col, t: 0, life: 0.75, big: big }); }
function quake(a) { shake = Math.max(shake, a); }
function freeze(t) { hitstop = Math.max(hitstop, t); }
function banner(str, time) { msg = str; msgT = time || 1.6; }

/* ------------------------------------------------------------------ */
/* moves                                                               */
/* ------------------------------------------------------------------ */
var MOVES = {
  a1:    { pose: 'a1', dur: [0.055, 0.085, 0.10], hit: 1, dmg: 9,  range: 19, kb: 46, up: 0, meter: 6, arc: 1 },
  a2:    { pose: 'a2', dur: [0.055, 0.085, 0.11], hit: 1, dmg: 11, range: 19, kb: 52, up: 0, meter: 7, arc: 2 },
  a3:    { pose: 'a3', dur: [0.07, 0.10, 0.17],   hit: 1, dmg: 17, range: 24, kb: 150, up: 60, meter: 10, knock: true, arc: 3, shake: 2.5 },
  heavy: { pose: 'heavy', dur: [0.10, 0.07, 0.10, 0.17], hit: 2, dmg: 27, range: 25, kb: 190, up: 95, meter: 14, knock: true, arc: 4, shake: 4.5, heavy: true },
  airatk:{ pose: 'a1', dur: [0.05, 0.12, 0.08],   hit: 1, dmg: 14, range: 21, kb: 70, up: 0, meter: 8, arc: 1 },
  dashatk:{ pose: 'a3', dur: [0.05, 0.10, 0.16],  hit: 1, dmg: 15, range: 23, kb: 120, up: 40, meter: 9, arc: 3, shake: 2 }
};

function makePlayer(cfg) {
  return {
    cfg: cfg, x: 60, z: 0.6, y: 0, vy: 0, dir: 1,
    hp: 120, hpMax: 120, meter: 0, meterMax: 100,
    state: 'idle', t: 0, f: 0, move: null, step: 0, hitSet: null,
    inv: 0, flash: 0, air: false, dashT: 0, dashCd: 0, buffer: 0,
    chain: 0, lives: 3, blink: 0, trail: []
  };
}

function playerPose() {
  var p = player, c = p.cfg;
  if (p.state === 'attack') {
    var m = p.move, list = POSE[m.pose];
    return list[Math.min(p.step, list.length - 1)];
  }
  if (p.state === 'special') return POSE.special[Math.min(p.step, 2)];
  if (p.state === 'hurt') return POSE.hurt[0];
  if (p.state === 'down' || p.state === 'rise') return POSE.down[0];
  if (p.state === 'dash') return POSE.dash[0];
  if (p.air) return POSE.jump[0];
  if (p.state === 'walk') return POSE.walk[Math.floor(p.f) % 4];
  if (p.state === 'victory') return POSE.victory[Math.floor(p.f) % 2];
  return POSE.idle[Math.floor(p.f) % 2];
}

function startMove(name) {
  var p = player, m = MOVES[name];
  p.state = 'attack'; p.move = m; p.step = 0; p.t = 0; p.hitSet = {};
  SFX.slash();
}

function updatePlayer(dt) {
  var p = player, c = p.cfg;
  p.blink -= dt;
  if (p.blink < -2.6) p.blink = 0.12;
  if (p.inv > 0) p.inv -= dt;
  if (p.flash > 0) p.flash -= dt * 6;
  if (p.dashCd > 0) p.dashCd -= dt;
  if (p.buffer > 0) p.buffer -= dt;
  if (pressed.light) p.buffer = 0.22;

  var spd = 86 * c.speed;
  var busy = p.state === 'attack' || p.state === 'special' || p.state === 'hurt' || p.state === 'down' || p.state === 'rise';

  /* ---- gravity ---- */
  if (p.air) {
    p.vy -= 560 * dt;
    p.y += p.vy * dt;
    if (p.y <= 0) {
      p.y = 0; p.vy = 0; p.air = false;
      dust(p.x, p.z, 5);
      if (p.state === 'attack') { p.state = 'idle'; p.move = null; }
    }
  }

  /* ---- dash ---- */
  if (p.state === 'dash') {
    p.t += dt;
    p.x += p.dir * 250 * c.speed * dt;
    if (Math.floor(p.t * 60) % 2 === 0) p.trail.push({ x: p.x, z: p.z, y: p.y, dir: p.dir, t: 0.22, pose: POSE.dash[0] });
    if (p.t > 0.2) { p.state = 'idle'; }
    if (pressed.light) { startMove('dashatk'); }
  }

  if (!busy && p.state !== 'dash') {
    var mx = (K.right ? 1 : 0) - (K.left ? 1 : 0);
    var mz = (K.down ? 1 : 0) - (K.up ? 1 : 0);
    if (mx || mz) {
      var n = (mx && mz) ? 0.72 : 1;
      p.x += mx * spd * n * dt;
      if (!p.air) p.z = clamp(p.z + mz * spd * 0.62 * n * dt / GROUND_DEPTH * 18, 0, 1);
      if (mx) p.dir = mx;
      if (!p.air) { p.state = 'walk'; p.f += dt * 9 * c.speed; }
    } else if (!p.air) { p.state = 'idle'; p.f += dt * 2.4; }

    if (pressed.jump && !p.air) { p.air = true; p.vy = 182; SFX.jump(); dust(p.x, p.z, 4); }
    if (pressed.dash && p.dashCd <= 0 && !p.air) {
      p.state = 'dash'; p.t = 0; p.dashCd = 0.5; p.inv = 0.16; SFX.dash();
    }
    if (p.buffer > 0 && !p.air) {
      p.buffer = 0;
      var nm = p.chain === 0 ? 'a1' : p.chain === 1 ? 'a2' : 'a3';
      startMove(nm);
      p.chain = (p.chain + 1) % 3;
    } else if (p.buffer > 0 && p.air) {
      p.buffer = 0; startMove('airatk');
    }
    if (pressed.heavy && !p.air) { startMove('heavy'); p.chain = 0; }
    if (pressed.special && p.meter >= p.meterMax) {
      p.meter = 0; p.state = 'special'; p.step = 0; p.t = 0; p.hitSet = {}; p.inv = 1.1;
      SFX.special(); flashScreen = 0.6; quake(5);
    }
  }

  /* ---- attack timeline ---- */
  if (p.state === 'attack') {
    var m = p.move;
    p.t += dt * c.speed;
    var dur = m.dur[p.step] || 0.1;
    if (p.step === m.hit && !p.hitDone) {
      p.hitDone = true;
      swingHit(m);
    }
    if (p.t >= dur) {
      p.t = 0; p.step++; p.hitDone = false;
      if (p.step >= m.dur.length) {
        p.state = p.air ? 'idle' : 'idle'; p.move = null;
        if (p.buffer > 0 && !p.air) {
          p.buffer = 0;
          startMove(p.chain === 0 ? 'a1' : p.chain === 1 ? 'a2' : 'a3');
          p.chain = (p.chain + 1) % 3;
        } else p.chain = 0;
      }
    }
    if (p.step === m.hit && p.t < 0.02 && !p.air) p.x += p.dir * 16 * dt * 30;
  }

  /* ---- special ---- */
  if (p.state === 'special') {
    p.t += dt;
    var sd = [0.3, 0.35, 0.45];
    if (p.step === 1 && !p.hitDone) {
      p.hitDone = true;
      specialHit();
    }
    if (p.t >= sd[p.step]) { p.t = 0; p.step++; p.hitDone = false; if (p.step > 2) { p.state = 'idle'; p.hitDone = false; } }
  }

  if (p.state === 'hurt') { p.t += dt; p.x += p.kbx * dt; p.kbx *= 0.86; if (p.t > 0.3) p.state = 'idle'; }
  if (p.state === 'down') {
    p.t += dt; p.x += p.kbx * dt; p.kbx *= 0.9;
    if (p.y > 0 || p.vy > 0) { p.vy -= 560 * dt; p.y += p.vy * dt; if (p.y < 0) { p.y = 0; p.vy = 0; dust(p.x, p.z, 7); quake(2); } }
    if (p.t > 1.0) { p.state = 'rise'; p.t = 0; p.inv = 0.7; }
  }
  if (p.state === 'rise') { p.t += dt; if (p.t > 0.35) p.state = 'idle'; }

  /* nobody shares your square metre of pavement */
  for (var ei = 0; ei < enemies.length; ei++) {
    var en = enemies[ei];
    if (en.dead || en.state === 'down') continue;
    var ddx = en.x - p.x, ddz = (en.z - p.z) * GROUND_DEPTH;
    var need = DEMON[en.type].w * 0.5 + 8;
    if (Math.abs(ddx) < need && Math.abs(ddz) < 9) {
      var sh2 = (1 - Math.abs(ddx) / need) * 52 * dt;
      en.x += sign(ddx || 1) * sh2 * 0.65;
      p.x -= sign(ddx || 1) * sh2 * 0.35;
    }
  }

  /* trail decay */
  for (var i = p.trail.length - 1; i >= 0; i--) { p.trail[i].t -= dt; if (p.trail[i].t <= 0) p.trail.splice(i, 1); }
  p.x = clamp(p.x, cam + 10, cam + W - 10);
}

/* a swing: find demons in the arc in front of the hunter */
function swingHit(m) {
  var p = player, c = p.cfg;
  var reach = m.range * c.reach;
  var ox = p.x + p.dir * (reach * 0.55 + 4);
  arc(p.x + p.dir * 6, p.z, p.y + 20, p.dir, c.accent, reach * 0.95, m.arc >= 3 ? 2.6 : 1.9, 0.16);
  var any = false;
  for (var i = 0; i < enemies.length; i++) {
    var e = enemies[i];
    if (e.dead) continue;
    var fx = (e.x - p.x) * p.dir;
    if (fx < -9 || fx > reach + 9) continue;
    if (Math.abs(e.z - p.z) > 0.18) continue;
    var eh = DEMON[e.type].h;
    if (p.air && p.y > eh + 8) continue;
    if (!p.air && e.y > 26) continue;
    hitDemon(e, m.dmg * c.power, m, p.dir);
    any = true;
  }
  if (!any) { if (m.heavy) quake(1.2); }
}

function specialHit() {
  var p = player, c = p.cfg;
  flashScreen = 0.8; quake(7); freeze(0.12);
  ring(p.x, p.z, 16, c.accent, 120);
  ring(p.x, p.z, 16, '#ffffff', 80);
  for (var k = 0; k < 40; k++) spark(p.x + rnd(-60, 60), clamp(p.z + rnd(-0.3, 0.3), 0, 1), rnd(0, 50), 1, k % 2 ? c.accent : c.accent2, 120);
  for (var i = 0; i < enemies.length; i++) {
    var e = enemies[i];
    if (e.dead) continue;
    if (Math.abs(e.x - p.x) > 120) continue;
    hitDemon(e, 70 * c.power, { kb: 220, up: 130, knock: true, dmg: 70, arc: 4, heavy: true }, e.x > p.x ? 1 : -1);
  }
}

/* ------------------------------------------------------------------ */
/* demons: spawning, AI, damage                                        */
/* ------------------------------------------------------------------ */
var bolts = [];
var seedN = 1;
var ATTACKERS = 0, MAXATTACK = 1;
function spawnDemon(type, x, z) {
  var s = DEMON[type];
  var scale = 1 + stageIdx * 0.22;
  var e = {
    type: type, x: x, z: clamp(z, 0.05, 0.98), y: 0, vy: 0, vx: 0, vz: 0,
    hp: Math.round(s.hp * scale), hpMax: Math.round(s.hp * scale),
    dir: -1, state: 'walkin', t: 0, cd: rnd(1.1, 2.6), stun: 0, flash: 0,
    slotSide: Math.random() < 0.5 ? -1 : 1, slotLane: rnd(-0.13, 0.13), slotT: rnd(2, 5),
    seed: seedN++, marks: makeMarks(type, seedN * 2654435761 % 2147483647),
    armor: type === 'brute' ? 1 : 0, dead: false, anim: 0, phase: 1, enraged: false
  };
  enemies.push(e);
  return e;
}

function hitDemon(e, dmg, m, dir) {
  var s = DEMON[e.type];
  var p = player;
  if (e.armor > 0) {
    e.armor -= m.heavy ? 0.45 : 0.14;
    if (e.armor <= 0) {
      e.armor = 0;
      banner('PLATE BROKEN'); SFX.crack(); freeze(0.1); quake(4);
      crystalBurst(e.x, e.z, 36, '#6b4155', 10);
      float(e.x, e.z, s.h + 6, 'CORE EXPOSED', '#ffd23f', true);
    }
    dmg *= 0.3;
  }
  e.hp -= dmg;
  e.flash = 1;
  e.stun = m.heavy ? 0.34 : 0.17;
  e.vx = dir * (m.kb || 50) * (1 / s.mass);
  var wp = wts(e.x, e.z, s.h * 0.55);
  spark(e.x, e.z, s.h * 0.5, m.heavy ? 14 : 8, s.core, m.heavy ? 130 : 80);
  spark(e.x, e.z, s.h * 0.5, 4, '#ffffff', 60);
  ring(e.x, e.z, s.h * 0.5, m.heavy ? '#ffffff' : s.mark, m.heavy ? 34 : 20);
  freeze(m.heavy ? 0.085 : 0.035);
  quake(m.shake || 1.5);
  if (m.heavy) SFX.heavy(); else SFX.hit();

  combo++; comboT = 1.6;
  if (combo > bestCombo) bestCombo = combo;
  var sc = Math.round(dmg * 3 * (1 + combo * 0.05));
  totalScore += sc;
  float(e.x, e.z, s.h + rnd(-3, 5), String(Math.round(dmg)), m.heavy ? '#ffd23f' : '#ffffff', m.heavy);
  p.meter = Math.min(p.meterMax, p.meter + (m.meter || 8));

  if (m.knock && e.type !== 'boss') {
    e.state = 'down'; e.t = 0; e.vy = (m.up || 60) * (1 / s.mass) * 1.4; e.y = Math.max(e.y, 1);
  } else if (e.type === 'boss') {
    e.state = 'stun'; e.t = 0;
  } else if (e.state !== 'down') { e.state = 'stun'; e.t = 0; }

  if (e.hp <= 0) killDemon(e);
}

function killDemon(e) {
  var s = DEMON[e.type];
  e.dead = true; e.deadT = 0;
  killCount++;
  totalScore += s.score;
  SFX.shatter(); freeze(e.type === 'boss' ? 0.4 : 0.09);
  quake(e.type === 'boss' ? 10 : 3.5);
  flashScreen = Math.max(flashScreen, e.type === 'boss' ? 1 : 0.35);
  crystalBurst(e.x, e.z, s.h * 0.5, s.core, e.type === 'boss' ? 60 : 16);
  crystalBurst(e.x, e.z, s.h * 0.6, '#ffffff', 8);
  ring(e.x, e.z, s.h * 0.5, s.core, e.type === 'boss' ? 150 : 44);
  spark(e.x, e.z, s.h * 0.5, 22, s.mark, 110);
  float(e.x, e.z, s.h + 8, '+' + s.score, s.core, true);
  /* drops */
  var r = Math.random();
  if (e.type === 'brute' || e.type === 'boss' || r < 0.22) drops.push({ x: e.x, z: e.z, y: 26, vy: 90, kind: r < 0.5 || e.type === 'boss' ? 'heart' : 'soul', t: 0, bob: 0 });
}

function demonAttack(e) {
  var s = DEMON[e.type], p = player;
  if (e.type === 'spitter') {
    var d = p.x > e.x ? 1 : -1;
    bolts.push({ x: e.x + d * 10, z: e.z, y: 28, vx: d * 125, vz: (p.z - e.z) * 0.6, t: 0, col: s.mark, dmg: s.dmg });
    SFX.slash();
    return;
  }
  var fx = (p.x - e.x) * e.dir;
  var reach = s.reach;
  if (fx > -8 && fx < reach && Math.abs(p.z - e.z) < 0.17 && p.y < 26) hurtPlayer(s.dmg, e.dir, e.type === 'brute' || e.type === 'boss');
  else { dust(e.x + e.dir * 12, e.z, 3); }
  if (e.type === 'brute' || e.type === 'boss') { quake(3); noise(0.12, 0.2, 300); }
}

function updateDemon(e, dt) {
  var s = DEMON[e.type], p = player;
  e.anim += dt;
  if (e.flash > 0) e.flash -= dt * 7;
  if (e.dead) { e.deadT += dt; return; }

  /* knockback slide + gravity */
  e.x += e.vx * dt; e.vx *= 0.86;
  if (e.y > 0 || e.vy > 0) {
    e.vy -= 480 * dt; e.y += e.vy * dt;
    if (e.y <= 0) { e.y = 0; e.vy = 0; dust(e.x, e.z, 5); quake(1); }
  }

  if (e.state === 'down') {
    e.t += dt;
    if (e.t > 1.1 + s.mass * 0.15 && e.y <= 0) { e.state = 'chase'; e.t = 0; e.cd = 0.4; }
    return;
  }
  if (e.state === 'stun') {
    e.t += dt; e.stun = Math.max(0, e.stun - dt);
    if (e.t > 0.22) { e.state = 'chase'; e.t = 0; }
    return;
  }
  if (e.state === 'walkin') {
    e.x += (e.dirIn || -1) * s.spd * 46 * dt;
    e.t += dt;
    if (e.t > 0.9 || Math.abs(e.x - p.x) < 150) e.state = 'chase';
    return;
  }

  e.dir = p.x > e.x ? 1 : -1;
  var dx = p.x - e.x, dz = p.z - e.z;
  var adx = Math.abs(dx);
  var want = e.type === 'spitter' ? 78 : Math.max(s.reach * 0.78, s.w * 0.5 + 11);

  /* demons never stand inside one another, whatever they are doing */
  for (var si = 0; si < enemies.length; si++) {
    var o = enemies[si];
    if (o === e || o.dead || o.state === 'down') continue;
    var ox = o.x - e.x, oz = (o.z - e.z) * GROUND_DEPTH;
    var minX = (DEMON[o.type].w + s.w) * 0.5 + 2;
    if (Math.abs(ox) < minX && Math.abs(oz) < 9) {
      var push = (1 - Math.abs(ox) / minX) * 44 * dt;
      e.x -= sign(ox || (e.seed % 2 ? 1 : -1)) * push;
      e.z = clamp(e.z - sign(oz || (e.seed % 2 ? 1 : -1)) * 0.6 * dt, 0, 1);
    }
  }

  if (e.state === 'chase') {
    e.cd -= dt;
    e.slotT -= dt;
    if (e.slotT <= 0) { e.slotT = rnd(2.5, 5); if (Math.random() < 0.4) e.slotSide = -e.slotSide; e.slotLane = rnd(-0.13, 0.13); }
    /* walk to my own spot in the circle rather than everyone's spot */
    var tgtX = p.x - e.slotSide * want;
    var tgtZ = clamp(p.z + e.slotLane, 0.05, 0.98);
    var mv = s.spd * 62 * (1 + stageIdx * 0.1) * (e.enraged ? 1.35 : 1);
    if (Math.abs(tgtX - e.x) > 3) e.x += sign(tgtX - e.x) * mv * dt;
    if (Math.abs(tgtZ - e.z) > 0.02) e.z = clamp(e.z + sign(tgtZ - e.z) * Math.min(Math.abs(tgtZ - e.z), dt * 0.5), 0, 1);
    var inRange = e.type === 'spitter'
      ? (adx < 160 && adx > 40 && Math.abs(dz) < 0.3)
      : (adx < s.reach && Math.abs(dz) < 0.16);
    /* only a couple of them may commit at once — classic brawler manners */
    if (inRange && e.cd <= 0 && ATTACKERS < MAXATTACK) { e.state = 'wind'; e.t = 0; ATTACKERS++; }
  } else if (e.state === 'wind') {
    e.t += dt;
    var wind = e.type === 'brute' ? 0.6 : e.type === 'boss' ? 0.45 : 0.34;
    if (e.enraged) wind *= 0.72;
    if (e.t > wind) { e.state = 'attack'; e.t = 0; demonAttack(e); }
  } else if (e.state === 'attack') {
    e.t += dt;
    if (e.t > 0.22) { e.state = 'recover'; e.t = 0; }
  } else if (e.state === 'recover') {
    e.t += dt;
    if (e.t > (e.type === 'brute' ? 0.8 : 0.5)) { e.state = 'chase'; e.cd = rnd(1.0, 2.4) / (1 + stageIdx * 0.18); }
  }

  /* boss gets angry at half health */
  if (e.type === 'boss' && e.hp < e.hpMax * 0.5 && e.phase === 1) {
    e.phase = 2; e.enraged = true;
    banner('THE GATE OPENS'); flashScreen = 0.8; quake(8); SFX.special();
    for (var q = 0; q < 3; q++) spawnDemon('gremlin', e.x + rnd(-60, 60), clamp(e.z + rnd(-0.3, 0.3), 0.1, 0.95));
  }
}

function hurtPlayer(dmg, dir, knock) {
  var p = player;
  if (p.inv > 0 || p.state === 'down' || p.state === 'rise') return;
  p.hp -= dmg;
  p.flash = 1; p.inv = 0.6;
  p.kbx = dir * (knock ? 130 : 70);
  combo = 0;
  SFX.hurt(); quake(knock ? 4 : 2); freeze(0.06);
  spark(p.x, p.z, 22, 8, '#ff5577', 70);
  float(p.x, p.z, 46, '-' + dmg, '#ff5577');
  if (p.hp <= 0) {
    p.hp = 0; p.lives--;
    p.state = 'down'; p.t = -0.6; p.vy = 120; p.y = 1; p.inv = 2.2;
    if (p.lives > 0) { setTimeout(function () { if (player) { player.hp = player.hpMax; } }, 1200); banner('GET UP'); }
    else { state = 'gameover'; endT = 0; SFX.lose(); }
  } else if (knock) { p.state = 'down'; p.t = 0; p.vy = 110; p.y = 1; }
  else { p.state = 'hurt'; p.t = 0; }
}

/* ------------------------------------------------------------------ */
/* stages and waves                                                    */
/* ------------------------------------------------------------------ */
var STAGES = [
  { theme: 0, len: 2300, waves: [
      { at: 240, list: [['gremlin', 3]] },
      { at: 760, list: [['gremlin', 3], ['stalker', 1]] },
      { at: 1320, list: [['stalker', 2], ['spitter', 1]] },
      { at: 1852, list: [['brute', 1], ['gremlin', 2]] }
    ] },
  { theme: 1, len: 2500, waves: [
      { at: 260, list: [['stalker', 2], ['gremlin', 2]] },
      { at: 820, list: [['spitter', 2], ['gremlin', 3]] },
      { at: 1400, list: [['brute', 1], ['stalker', 2]] },
      { at: 2052, list: [['brute', 2], ['spitter', 1], ['gremlin', 2]] }
    ] },
  { theme: 2, len: 1900, waves: [
      { at: 300, list: [['stalker', 3], ['spitter', 1]] },
      { at: 900, list: [['brute', 2], ['gremlin', 4]] },
      { at: 1452, list: [['boss', 1]] }
    ] }
];
var waveState = 'travel';

function startStage(i) {
  stageIdx = i;
  var S = STAGES[i];
  stage = buildStage(THEMES[S.theme], S.len);
  waveIdx = 0; waveState = 'travel';
  enemies = []; parts = []; texts = []; arcs = []; shards = []; drops = []; rings = []; bolts = [];
  cam = 0; camMin = 0; camMax = S.waves[0].at;
  player.x = 46; player.z = 0.62; player.y = 0; player.state = 'idle'; player.dir = 1;
  player.hp = player.hpMax;
  music.pattern = i;
  music.bpm = 142 + i * 10;
  buildWeather(THEMES[S.theme].weather);
  state = 'intro'; introT = 0; endT = 0;
  banner(THEMES[S.theme].name, 2.2);
}

function spawnWave() {
  var w = STAGES[stageIdx].waves[waveIdx];
  for (var i = 0; i < w.list.length; i++) {
    var type = w.list[i][0], n = w.list[i][1];
    for (var k = 0; k < n; k++) {
      var side = Math.random() < 0.72 ? 1 : -1;
      var x = cam + (side > 0 ? W + 20 + k * 26 : -20 - k * 26);
      var e = spawnDemon(type, x, rnd(0.18, 0.95));
      e.dirIn = -side;
      if (type === 'boss') { e.x = cam + W - 60; e.z = 0.6; banner('CROWNED DEMON', 2.4); }
    }
  }
  waveState = 'fight';
}

function aliveCount() {
  var n = 0;
  for (var i = 0; i < enemies.length; i++) if (!enemies[i].dead) n++;
  return n;
}

function updateWaves(dt) {
  var S = STAGES[stageIdx];
  if (waveState === 'travel') {
    if (cam >= camMax - 1.5) { spawnWave(); }
  } else if (waveState === 'fight') {
    if (aliveCount() === 0) {
      waveIdx++;
      if (waveIdx >= S.waves.length) {
        waveState = 'done';
        setTimeout(function () { if (state === 'play') { state = 'stageclear'; endT = 0; SFX.win(); } }, 900);
        banner('STAGE CLEAR', 2);
      } else {
        waveState = 'travel';
        camMax = S.waves[waveIdx].at;
        gateOpen = true;
        banner('GO', 1.1);
      }
    }
  }
  if (waveState === 'done') camMax = Math.min(S.len - W, cam + 2);
}

/* ------------------------------------------------------------------ */
/* weather                                                             */
/* ------------------------------------------------------------------ */
function buildWeather(kind) {
  weather = [];
  var n = kind === 'rain' ? 120 : 46;
  for (var i = 0; i < n; i++) {
    weather.push({ kind: kind, x: Math.random() * (W + 80), y: Math.random() * H,
                   v: kind === 'rain' ? rnd(300, 470) : rnd(-26, -9), d: rnd(-16, 16),
                   l: kind === 'rain' ? rndi(5, 11) : rndi(1, 2), a: Math.random() });
  }
}
function updateWeather(dt) {
  for (var i = 0; i < weather.length; i++) {
    var p = weather[i];
    p.y += p.v * dt; p.x += p.d * dt;
    p.a += dt * 2;
    if (p.kind === 'rain') { if (p.y > H) { p.y = -10; p.x = Math.random() * (W + 80); } }
    else if (p.y < -8) { p.y = H + rnd(0, 30); p.x = Math.random() * (W + 80); }
    if (p.x < -20) p.x += W + 60; if (p.x > W + 40) p.x -= W + 60;
  }
}
function drawWeather() {
  if (!stage) return;
  var kind = stage.theme.weather;
  g.save();
  if (kind === 'rain') {
    g.globalAlpha = 0.34;
    for (var i = 0; i < weather.length; i++) {
      var p = weather[i];
      pline(p.x, p.y, p.x - 2, p.y + p.l, 1, '#9fd8ff');
    }
  } else {
    g.globalCompositeOperation = 'lighter';
    for (var j = 0; j < weather.length; j++) {
      var q = weather[j];
      g.globalAlpha = 0.3 + Math.sin(q.a) * 0.3;
      var col = kind === 'embers' ? (j % 3 ? '#ff7a3f' : '#ffd23f') : (j % 2 ? '#ff8ad4' : '#8adcff');
      rect(q.x, q.y, q.l, q.l, col);
    }
  }
  g.restore();
}

/* ------------------------------------------------------------------ */
/* drawing the world                                                   */
/* ------------------------------------------------------------------ */
function shadow(x, z, y, w) {
  var s = wts(x, z, 0);
  var k = clamp(1 - y / 80, 0.35, 1);
  g.save(); g.globalAlpha = 0.42 * k;
  ellipseFill(s[0], s[1] + 1, w * k, Math.max(1, w * 0.34 * k), '#000000');
  g.restore();
}

function drawPlayerEntity() {
  var p = player, c = p.cfg;
  shadow(p.x, p.z, p.y, p.state === 'down' ? 14 : 9);
  var s = wts(p.x, p.z, p.y);
  /* dash afterimages */
  for (var i = 0; i < p.trail.length; i++) {
    var tr = p.trail[i], ts = wts(tr.x, tr.z, tr.y);
    g.save(); g.globalAlpha = tr.t * 1.4; g.globalCompositeOperation = 'lighter';
    TINT = c.accent; drawHunter(c, ts[0], ts[1], tr.dir, tr.pose, {}); TINT = null;
    g.restore();
  }
  if (p.inv > 0 && p.state !== 'down' && Math.floor(T * 22) % 2 === 0 && p.flash <= 0) return;
  var o = { t: T, blink: p.blink > 0, ko: p.state === 'down', shout: p.state === 'attack' || p.state === 'special',
            aura: p.state === 'special' ? 1 : (p.meter >= p.meterMax ? 0.35 + Math.sin(T * 6) * 0.1 : 0) };
  if (p.flash > 0) TINT = '#ffffff';
  drawHunter(c, s[0], s[1], p.dir, playerPose(), o);
  TINT = null;
  /* meter-full sparkle */
  if (p.meter >= p.meterMax && p.state !== 'special') {
    for (var k = 0; k < 3; k++) {
      var a = T * 2.2 + k * 2.1;
      g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.8;
      rect(s[0] + Math.cos(a) * 13, s[1] - 20 + Math.sin(a * 1.3) * 16, 2, 2, c.accent);
      g.restore();
    }
  }
}

function drawDemonEntity(e) {
  var s = DEMON[e.type];
  if (e.dead) {
    /* dissolve into light */
    var k = clamp(1 - e.deadT * 3, 0, 1);
    if (k <= 0) return;
    g.save(); g.globalAlpha = k; g.globalCompositeOperation = 'lighter';
    var sp = wts(e.x, e.z, e.y);
    glow(sp[0], sp[1] - s.h * 0.5, s.h * 0.6 * (1 + e.deadT * 2), s.core, k * 0.7);
    g.restore();
    return;
  }
  shadow(e.x, e.z, e.y, s.w * 0.6);
  var sp = wts(e.x, e.z, e.y);
  /* telegraph flash before a swing */
  if (e.state === 'wind') {
    var pulse = Math.sin(e.t * 42) * 0.5 + 0.5;
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.3 + pulse * 0.4;
    glow(sp[0], sp[1] - s.h * 0.5, s.w, '#ff3344', 0.8);
    g.restore();
  }
  if (e.flash > 0) {
    TINT = '#ffffff';
    drawDemon(e, sp[0], sp[1], T);
    TINT = null;
  } else {
    outlined(function (ox, oy) { drawDemon(e, sp[0] + ox, sp[1] + oy, T); }, sp[0], sp[1] - DEMON[e.type].h * 0.45);
  }
}

function drawFX() {
  var i, s;
  /* ground rings */
  for (i = 0; i < rings.length; i++) {
    var r = rings[i], k = r.t / r.life;
    s = wts(r.x, r.z, r.y);
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = k * 0.75;
    var rad = lerp(r.max, 2, k);
    ellipseFill(s[0], s[1], rad, rad * 0.32, r.col);
    g.globalAlpha = k * 0.9;
    ellipseFill(s[0], s[1], rad * 0.8, rad * 0.24, '#000000');
    g.restore();
  }
  /* slash arcs */
  for (i = 0; i < arcs.length; i++) {
    var a = arcs[i], kk = 1 - a.t / a.life;
    s = wts(a.x, a.z, a.y);
    g.save(); g.globalCompositeOperation = 'lighter';
    var steps = 16;
    for (var q = 0; q <= steps; q++) {
      var th = -a.span / 2 + (a.span * q) / steps + (1 - kk) * 0.9;
      var ax = s[0] + Math.cos(th) * a.r * a.dir;
      var ay = s[1] - Math.sin(th) * a.r * 0.85;
      g.globalAlpha = kk * (0.35 + 0.65 * Math.sin((q / steps) * Math.PI));
      rect(ax, ay, 2, 2, a.col);
      g.globalAlpha = kk * 0.5;
      rect(ax, ay, 1, 1, '#ffffff');
    }
    g.restore();
  }
  /* particles */
  for (i = 0; i < parts.length; i++) {
    var p = parts[i];
    s = wts(p.x, p.z, p.y);
    var k2 = p.life / p.max;
    g.save();
    if (p.lit) g.globalCompositeOperation = 'lighter';
    g.globalAlpha = clamp(k2 * 1.3, 0, 1);
    rect(s[0], s[1], p.s, p.s, p.col);
    g.restore();
  }
  /* crystal shards */
  for (i = 0; i < shards.length; i++) {
    var sh = shards[i];
    s = wts(sh.x, sh.z, sh.y);
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = clamp(sh.life, 0, 1);
    var w2 = sh.s, hh = Math.abs(Math.cos(sh.rot)) * sh.s + 1;
    rect(s[0] - w2 / 2, s[1] - hh / 2, w2, hh, sh.col);
    rect(s[0] - w2 / 2, s[1] - hh / 2, 1, 1, '#ffffff');
    g.restore();
  }
  /* projectiles */
  for (i = 0; i < bolts.length; i++) {
    var b = bolts[i];
    s = wts(b.x, b.z, b.y);
    g.save(); g.globalCompositeOperation = 'lighter';
    glow(s[0], s[1], 7, b.col, 0.6);
    g.restore();
    rect(s[0] - 2, s[1] - 2, 5, 5, b.col);
    rect(s[0] - 1, s[1] - 1, 2, 2, '#ffffff');
  }
  /* drops */
  for (i = 0; i < drops.length; i++) {
    var d = drops[i];
    s = wts(d.x, d.z, d.y);
    var col = d.kind === 'heart' ? '#ff5d8f' : '#3fe8ff';
    g.save(); g.globalCompositeOperation = 'lighter'; glow(s[0], s[1], 9, col, 0.5); g.restore();
    drawCrystal(s[0], s[1], 4, col, 1, T * 1.4, 1);
  }
  /* floating text */
  for (i = 0; i < texts.length; i++) {
    var tx = texts[i];
    s = wts(tx.x, tx.z, tx.y + tx.t * 26);
    g.save(); g.globalAlpha = clamp(1 - tx.t / tx.life, 0, 1);
    textCShadow(tx.s, s[0], s[1], tx.col, tx.big ? 2 : 1);
    g.restore();
  }
}

function drawWorld() {
  /* sky, gently drifting */
  blit(stage.sky, 0, 0);
  var i, L;
  for (i = 0; i < stage.layers.length; i++) {
    L = stage.layers[i];
    blit(L.c, -Math.round(cam * L.p), L.y);
  }
  blit(stage.floor, -Math.round(cam), 0);

  /* collect everything that stands on the floor and sort back-to-front */
  var list = [];
  list.push({ z: player.z, f: drawPlayerEntity });
  for (i = 0; i < enemies.length; i++) (function (e) { list.push({ z: e.z, f: function () { drawDemonEntity(e); } }); })(enemies[i]);
  list.sort(function (a, b) { return a.z - b.z; });
  for (i = 0; i < list.length; i++) list[i].f();
  drawFX();
  drawWeather();
}

/* ------------------------------------------------------------------ */
/* HUD                                                                 */
/* ------------------------------------------------------------------ */
var vignette = null;
function buildVignette() {
  vignette = cv(W, H);
  withCtx(vignette, function () {
    if (SMOOTH) {
      var gr = g.createRadialGradient(W / 2, H / 2, H * 0.34, W / 2, H / 2, H * 0.92);
      gr.addColorStop(0, 'rgba(0,0,0,0)');
      gr.addColorStop(1, 'rgba(0,0,0,0.55)');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      return;
    }
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var dx = (x - W / 2) / (W / 2), dy = (y - H / 2) / (H / 2);
      var d = Math.sqrt(dx * dx * 0.8 + dy * dy);
      var a = clamp((d - 0.62) * 0.85, 0, 0.5);
      if (a > 0.02) { g.globalAlpha = a; px(x, y, '#000000'); }
    }
    g.globalAlpha = 1;
  });
}

function panel(x, y, w, h, fill, edge) {
  rect(x, y, w, h, fill || 'rgba(12,6,24,0.78)');
  rect(x, y, w, 1, edge || '#6b3fa0');
  rect(x, y + h - 1, w, 1, '#2a1240');
  rect(x, y, 1, h, edge || '#6b3fa0');
  rect(x + w - 1, y, 1, h, '#2a1240');
}

function bar(x, y, w, h, frac, col, col2, segs) {
  rect(x - 1, y - 1, w + 2, h + 2, '#120820');
  rect(x, y, w, h, '#2b1840');
  var fw = Math.round(w * clamp(frac, 0, 1));
  if (fw > 0) {
    rect(x, y, fw, h, col);
    rect(x, y, fw, 1, col2 || '#ffffff');
  }
  if (segs) for (var i = 1; i < segs; i++) rect(x + Math.round((w * i) / segs), y, 1, h, '#120820');
}

function drawPortrait(c, x, y, w, h) {
  rect(x, y, w, h, '#1a0f2e');
  g.save();
  g.beginPath(); g.rect(x, y, w, h); g.clip();
  glow(x + w / 2, y + h / 2, w * 0.7, c.accent, 0.3);
  drawHunter(c, x + w / 2, y + h / 2 + 33, 1, POSE.idle[0], { t: T, blink: player && player.blink > 0 });
  g.restore();
  rect(x, y, w, 1, '#6b3fa0'); rect(x, y + h - 1, w, 1, '#2a1240');
  rect(x, y, 1, h, '#6b3fa0'); rect(x + w - 1, y, 1, h, '#2a1240');
}

function drawHUD() {
  var p = player, c = p.cfg;
  panel(3, 3, 132, 38);
  drawPortrait(c, 5, 5, 26, 34);
  text(c.name, 35, 8, '#ffffff', 1);
  bar(35, 16, 94, 6, p.hp / p.hpMax, p.hp / p.hpMax > 0.3 ? '#4fe36b' : '#ff4a5e', '#c9ffd4', 5);
  var full = p.meter >= p.meterMax;
  bar(35, 25, 94, 5, p.meter / p.meterMax, full ? (Math.floor(T * 10) % 2 ? '#ffffff' : c.accent) : c.accent, '#ffffff', 4);
  text(full ? 'SOUL READY' : 'SOUL', 35, 32, full ? '#ffe9a0' : '#8a6fb8', 1);
  /* lives */
  for (var i = 0; i < p.lives - 1; i++) drawCrystal(140 + i * 10, 14, 3, '#ff5d8f', 1, T + i, 1);

  /* score + stage */
  var ss = String(totalScore);
  var lbl = 'STAGE ' + (stageIdx + 1) + '-' + Math.min(waveIdx + 1, STAGES[stageIdx].waves.length);
  var tn = stage.theme.name;
  var pw = Math.max(textWidth(ss, 2), textWidth(lbl, 1), textWidth(tn, 1)) + 8;
  panel(W - 3 - pw, 3, pw, 34);
  textShadow(ss, W - 7 - textWidth(ss, 2), 6, '#ffffff', 2);
  textShadow(lbl, W - 7 - textWidth(lbl, 1), 19, '#c9a7ff', 1);
  textShadow(tn, W - 7 - textWidth(tn, 1), 27, '#8a6fb8', 1);

  /* combo */
  if (combo > 1) {
    var k = clamp(comboT / 1.6, 0, 1);
    var sc = combo >= 10 ? 3 : 2;
    g.save(); g.globalAlpha = 0.55 + k * 0.45;
    textCShadow(String(combo), W - 42, 44, combo >= 10 ? '#ffd23f' : '#ffffff', sc);
    textCShadow('HITS', W - 42, 46 + sc * 6, '#c9a7ff', 1);
    g.restore();
  }

  /* boss bar */
  for (var b = 0; b < enemies.length; b++) {
    var e = enemies[b];
    if (e.type === 'boss' && !e.dead) {
      panel(78, H - 24, W - 156, 18);
      textC('CROWNED DEMON', W / 2, H - 21, '#ff8ad4', 1);
      bar(84, H - 14, W - 168, 6, e.hp / e.hpMax, e.phase > 1 ? '#ff2b5e' : '#b24aff', '#ffd1f2', 10);
    }
  }

  /* go arrow */
  if (waveState === 'travel' && Math.floor(T * 3) % 2 === 0) {
    var ax = W - 30 + Math.sin(T * 6) * 3;
    textShadow('GO', ax - 10, 60, '#ffd23f', 2);
    for (var q = 0; q < 3; q++) pline(ax + 6 + q * 4, 62, ax + 10 + q * 4, 67, 2, '#ffd23f');
    for (var q2 = 0; q2 < 3; q2++) pline(ax + 10 + q2 * 4, 67, ax + 6 + q2 * 4, 72, 2, '#ffd23f');
  }

  /* banner */
  if (msgT > 0) {
    var a2 = clamp(msgT, 0, 1);
    g.save(); g.globalAlpha = a2;
    rect(0, 92, W, 24, 'rgba(10,4,20,0.72)');
    rect(0, 92, W, 1, '#b24aff'); rect(0, 115, W, 1, '#b24aff');
    textCShadow(msg, W / 2, 99, '#ffffff', 2);
    g.restore();
  }
}

/* ------------------------------------------------------------------ */
/* screens                                                             */
/* ------------------------------------------------------------------ */
var titleStage = null;
function titleBG() {
  if (!titleStage) titleStage = buildStage(THEMES[0], 900);
  blit(titleStage.sky, 0, 0);
  for (var i = 0; i < titleStage.layers.length; i++) {
    var L = titleStage.layers[i];
    blit(L.c, -Math.round(titleT * 10 * L.p) % (L.c.lw - W), 0);
  }
  blit(titleStage.floor, -Math.round(titleT * 10) % (titleStage.floor.lw - W), 0);
}

function drawTitle() {
  titleBG();
  g.save(); g.globalAlpha = 0.55; rect(0, 0, W, H, '#0d0420'); g.restore();
  /* the three of them, lined up */
  for (var i = 0; i < 3; i++) {
    var c = HUNTERS[i];
    var bx = 76 + i * 116, by = 188 + Math.sin(titleT * 2 + i) * 2;
    g.save(); g.translate(bx, by); g.scale(2, 2);
    glow(0, -42, 34, c.accent, 0.22);
    drawHunter(c, 0, 0, i === 1 ? 1 : (i === 0 ? 1 : -1), POSE.idle[Math.floor(titleT * 2 + i) % 2], { t: titleT, blink: Math.sin(titleT * 1.7 + i * 2) > 0.95 });
    g.restore();
  }
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.5;
  rect(0, 10, W, 54, '#2b0b3a'); g.restore();
  textCShadow('CRYSTAL', W / 2, 16, '#ffd23f', 4, '#5a1030');
  textCShadow('DEMON HUNTERS', W / 2, 44, '#ff3fa4', 4, '#2a0a30');
  if (Math.floor(titleT * 2) % 2 === 0) textCShadow('PRESS ENTER TO HUNT', W / 2, 74, '#ffffff', 1);
  textCShadow('ARROWS MOVE   J SLASH   K HEAVY   L SOUL   SPACE JUMP   SHIFT DASH', W / 2, H - 16, '#8a6fb8', 1);
  textCShadow('G CHANGES ART STYLE   P PAUSE   M MUTE', W / 2, H - 8, '#5f4a86', 1);
}

function drawSelect() {
  titleBG();
  g.save(); g.globalAlpha = 0.72; rect(0, 0, W, H, '#0d0420'); g.restore();
  textCShadow('CHOOSE YOUR HUNTER', W / 2, 10, '#ffffff', 2);
  for (var i = 0; i < 3; i++) {
    var c = HUNTERS[i], on = i === selIdx;
    var x = 8 + i * 123, y = 22, w = 118, h = 170;
    panel(x, y, w, h, on ? 'rgba(40,14,64,0.92)' : 'rgba(14,6,26,0.82)', on ? c.accent : '#3a2258');
    if (on) {
      g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.2 + Math.sin(T * 5) * 0.08;
      rect(x + 1, y + 1, w - 2, h - 2, c.accent); g.restore();
    }
    g.save(); g.translate(x + w / 2, y + 110 + (on ? Math.sin(T * 3) * 2 : 0)); g.scale(2, 2);
    glow(0, -40, 36, c.accent, on ? 0.3 : 0.12);
    drawHunter(c, 0, 0, 1, on ? POSE.idle[Math.floor(T * 3) % 2] : POSE.idle[0], { t: T, blink: Math.sin(T * 2 + i) > 0.96 });
    g.restore();
    textCShadow(c.name, x + w / 2, y + 114, on ? '#ffffff' : '#9d82c4', 3);
    textCShadow(c.tag, x + w / 2, y + 132, c.accent, 1);
    textCShadow(c.weaponName, x + w / 2, y + 140, '#c9a7ff', 1);
    var labels = ['SPD', 'PWR', 'RCH'];
    for (var s = 0; s < 3; s++) {
      text(labels[s], x + 8, y + 150 + s * 6, '#8a6fb8', 1);
      bar(x + 30, y + 150 + s * 6, 80, 4, c.stats[s] / 5, c.accent, '#ffffff', 5);
    }
  }
  var cc = HUNTERS[selIdx];
  textCShadow('< >  CHOOSE     ENTER  CONFIRM', W / 2, H - 10, '#8a6fb8', 1);
}

function drawCard(title, lines, col, ty) {
  ty = ty || 52;
  g.save(); g.globalAlpha = 0.82; rect(0, 0, W, H, '#0a0418'); g.restore();
  textCShadow(title, W / 2, ty, col || '#ffd23f', 3);
  for (var i = 0; i < lines.length; i++) textCShadow(lines[i], W / 2, ty + 38 + i * 12, '#dcc8ff', 1);
}

/* ------------------------------------------------------------------ */
/* fx + pickups update                                                 */
/* ------------------------------------------------------------------ */
function updateFX(dt) {
  var i;
  for (i = parts.length - 1; i >= 0; i--) {
    var p = parts[i];
    p.life -= dt; if (p.life <= 0) { parts.splice(i, 1); continue; }
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    p.vy -= p.grav * dt;
    if (p.y < 0) { p.y = 0; p.vy *= -0.3; p.vx *= 0.6; }
  }
  for (i = shards.length - 1; i >= 0; i--) {
    var s = shards[i];
    s.life -= dt; if (s.life <= 0) { shards.splice(i, 1); continue; }
    s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; s.rot += s.vr * dt;
    s.vy -= 300 * dt;
    if (s.y < 0) { s.y = 0; s.vy *= -0.4; s.vx *= 0.7; }
  }
  for (i = texts.length - 1; i >= 0; i--) { texts[i].t += dt; if (texts[i].t > texts[i].life) texts.splice(i, 1); }
  for (i = arcs.length - 1; i >= 0; i--) { arcs[i].t += dt; if (arcs[i].t > arcs[i].life) arcs.splice(i, 1); }
  for (i = rings.length - 1; i >= 0; i--) { rings[i].t -= dt; if (rings[i].t <= 0) rings.splice(i, 1); }
  for (i = bolts.length - 1; i >= 0; i--) {
    var b = bolts[i];
    b.t += dt; b.x += b.vx * dt; b.z = clamp(b.z + b.vz * dt, 0, 1);
    if (b.t > 3 || b.x < cam - 30 || b.x > cam + W + 30) { bolts.splice(i, 1); continue; }
    if (Math.abs(b.x - player.x) < 8 && Math.abs(b.z - player.z) < 0.14 && player.y < 26) {
      hurtPlayer(b.dmg, sign(b.vx), false);
      spark(b.x, b.z, 24, 8, b.col, 70);
      bolts.splice(i, 1);
    }
  }
  for (i = drops.length - 1; i >= 0; i--) {
    var d = drops[i];
    d.t += dt;
    if (d.y > 6 || d.vy > 0) { d.vy -= 320 * dt; d.y += d.vy * dt; if (d.y < 6) { d.y = 6; d.vy = 0; } }
    else d.y = 6 + Math.sin(d.t * 3) * 1.5;
    if (Math.abs(d.x - player.x) < 12 && Math.abs(d.z - player.z) < 0.2) {
      if (d.kind === 'heart') { player.hp = Math.min(player.hpMax, player.hp + 28); float(d.x, d.z, 40, '+28 HP', '#ff8ab0'); }
      else { player.meter = Math.min(player.meterMax, player.meter + 45); float(d.x, d.z, 40, '+SOUL', '#3fe8ff'); }
      SFX.pick(); spark(d.x, d.z, 20, 10, d.kind === 'heart' ? '#ff5d8f' : '#3fe8ff', 70);
      drops.splice(i, 1);
    } else if (d.t > 14) drops.splice(i, 1);
  }
  if (comboT > 0) { comboT -= dt; if (comboT <= 0) combo = 0; }
  if (msgT > 0) msgT -= dt;
  if (shake > 0) shake = Math.max(0, shake - dt * 26);
  if (flashScreen > 0) flashScreen = Math.max(0, flashScreen - dt * 3.4);
}

/* ------------------------------------------------------------------ */
/* main loop                                                           */
/* ------------------------------------------------------------------ */
function startRun(idx) {
  player = makePlayer(HUNTERS[idx]);
  totalScore = 0; combo = 0; bestCombo = 0; killCount = 0;
  startStage(0);
}

function update(dt) {
  if (state === 'title') {
    titleT += dt;
    if (pressed.start || pressed.light || pressed.jump) { state = 'select'; SFX.select(); }
    return;
  }
  if (state === 'select') {
    titleT += dt;
    if (pressed.left) { selIdx = (selIdx + 2) % 3; SFX.move(); }
    if (pressed.right) { selIdx = (selIdx + 1) % 3; SFX.move(); }
    if (pressed.n1) { selIdx = 0; SFX.move(); }
    if (pressed.n2) { selIdx = 1; SFX.move(); }
    if (pressed.n3) { selIdx = 2; SFX.move(); }
    if (pressed.start || pressed.light || pressed.jump) { SFX.select(); startRun(selIdx); }
    return;
  }
  if (state === 'intro') {
    introT += dt;
    updateFX(dt);
    if (introT > 1.9 || pressed.start || pressed.light) { state = 'play'; introT = 0; }
    return;
  }
  if (state === 'stageclear') {
    endT += dt;
    updateFX(dt);
    if (endT > 1.2 && (pressed.start || pressed.light || pressed.jump)) {
      endT = 0;
      if (stageIdx + 1 >= STAGES.length) { state = 'win'; endT = 0; SFX.win(); }
      else startStage(stageIdx + 1);
    }
    return;
  }
  if (state === 'gameover' || state === 'win') {
    endT += dt;
    updateFX(dt);
    if (endT > 1.2 && (pressed.start || pressed.retry || pressed.light)) { endT = 0; state = 'title'; player = null; }
    return;
  }

  /* ---- playing ---- */
  if (hitstop > 0) { hitstop -= dt; updateFX(dt * 0.25); return; }
  updatePlayer(dt);
  ATTACKERS = 0; MAXATTACK = 1 + stageIdx;
  for (var a0 = 0; a0 < enemies.length; a0++) {
    var e0 = enemies[a0];
    if (!e0.dead && (e0.state === 'wind' || e0.state === 'attack')) ATTACKERS++;
  }
  for (var i = 0; i < enemies.length; i++) updateDemon(enemies[i], dt);
  for (var j = enemies.length - 1; j >= 0; j--) if (enemies[j].dead && enemies[j].deadT > 1.2) enemies.splice(j, 1);
  updateWaves(dt);
  updateFX(dt);
  updateWeather(dt);

  /* camera */
  var want = clamp(player.x - W * 0.42, camMin, Math.max(camMin, camMax));
  cam = lerp(cam, want, 1 - Math.pow(0.001, dt));
  if (cam < camMin) cam = camMin;
}

function render() {
  g = SMOOTH ? vctx : bufctx;
  g.setTransform(SS, 0, 0, SS, 0, 0);
  g.imageSmoothingEnabled = SMOOTH;
  g.save();
  if (shake > 0.1) g.translate(Math.round(rnd(-shake, shake)), Math.round(rnd(-shake, shake)));

  if (state === 'title') drawTitle();
  else if (state === 'select') drawSelect();
  else {
    drawWorld();
    if (vignette) blit(vignette, 0, 0);
    if (state === 'play' || state === 'intro') drawHUD();
    if (state === 'intro') {
      var k = clamp(1 - Math.abs(introT - 0.9) / 0.9, 0, 1);
      g.save(); g.globalAlpha = k;
      rect(0, 96, W, 40, 'rgba(8,3,18,0.8)');
      rect(0, 96, W, 1, '#b24aff'); rect(0, 135, W, 1, '#b24aff');
      textCShadow('STAGE ' + (stageIdx + 1), W / 2, 103, '#ffd23f', 2);
      textCShadow(stage.theme.name, W / 2, 120, '#ffffff', 2);
      g.restore();
    }
    if (state === 'stageclear') {
      drawCard('STAGE CLEAR', ['SCORE  ' + totalScore, 'DEMONS SHATTERED  ' + killCount,
        'BEST COMBO  ' + bestCombo + ' HITS', '', 'PRESS ENTER'], '#4fe36b');
    }
    if (state === 'gameover') {
      drawCard('THE CITY FALLS', ['SCORE  ' + totalScore, 'DEMONS SHATTERED  ' + killCount, '', 'PRESS ENTER TO TRY AGAIN'], '#ff4a5e');
    }
    if (state === 'win') {
      drawCard('THE GATE IS SEALED', ['FINAL SCORE  ' + totalScore, 'DEMONS SHATTERED  ' + killCount,
        'BEST COMBO  ' + bestCombo + ' HITS', '', 'PRESS ENTER'], '#ffd23f', 18);
      for (var i = 0; i < 3; i++) {
        var c = HUNTERS[i];
        g.save(); g.translate(72 + i * 120, 214); g.scale(2, 2);
        drawHunter(c, 0, 0, 1, POSE.victory[Math.floor(T * 3 + i) % 2], { t: T });
        g.restore();
      }
    }
  }
  g.restore();

  if (flashScreen > 0) {
    g.save(); g.globalAlpha = clamp(flashScreen, 0, 0.85); g.globalCompositeOperation = 'lighter';
    rect(0, 0, W, H, '#ffffff'); g.restore();
  }

  if (!SMOOTH) {
    vctx.setTransform(1, 0, 0, 1, 0, 0);
    vctx.imageSmoothingEnabled = false;
    vctx.drawImage(buf, 0, 0, W, H, 0, 0, view.width, view.height);
  }
}

/* the stage art is baked into canvases, so a style change rebuilds it */
function rebuildArt() {
  buildVignette();
  titleStage = null;
  if (stage) stage = buildStage(stage.theme, stage.worldLen);
}
function setStyle(on) {
  if (SMOOTH === on) return;
  SMOOTH = on;
  fit();
  rebuildArt();
  var btn = document.getElementById('styleBtn');
  if (btn) btn.textContent = SMOOTH ? 'SMOOTH' : 'PIXEL';
  try { localStorage.setItem('cdh-style', on ? 'smooth' : 'pixel'); } catch (e) {}
}

var last = 0;
function frame(now) {
  try { step(now); } catch (err) { if (!frame.warned) { frame.warned = 1; console.error(err); } }
  requestAnimationFrame(frame);
}
function step(now) {
  if (!last) last = now;
  var dt = Math.min(0.034, (now - last) / 1000);
  last = now;
  T += dt;
  if (AC) musicTick(AC.currentTime);
  if (pressed.mute) { muted = !muted; if (master) master.gain.value = muted ? 0 : 0.5; }
  if (pressed.pause && (state === 'play')) { state = 'paused'; }
  else if (pressed.pause && state === 'paused') { state = 'play'; }
  if (pressed.style) setStyle(!SMOOTH);
  if (state === 'paused') {
    render();
    g.save(); g.globalAlpha = 0.7; rect(0, 0, W, H, '#0a0418'); g.restore();
    textCShadow('PAUSED', W / 2, 92, '#ffffff', 3);
    textCShadow('P RESUMES   G CHANGES STYLE', W / 2, 116, '#c9a7ff', 1);
    if (!SMOOTH) {
      vctx.setTransform(1, 0, 0, 1, 0, 0);
      vctx.drawImage(buf, 0, 0, W, H, 0, 0, view.width, view.height);
    }
  } else {
    update(dt);
    render();
  }
  /* consume one press per key per frame, so nothing queued is lost */
  for (var pk in pressed) { if (--pressed[pk] <= 0) delete pressed[pk]; }
}

buildVignette();
(function () {
  var btn = document.getElementById('styleBtn');
  if (btn) btn.addEventListener('click', function () { setStyle(!SMOOTH); btn.blur(); });
  var saved = null;
  try { saved = localStorage.getItem('cdh-style'); } catch (e) {}
  if (saved === 'smooth') setStyle(true);
})();
requestAnimationFrame(frame);

})();
