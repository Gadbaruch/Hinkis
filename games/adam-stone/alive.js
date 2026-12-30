// Small movements in the close-ups: eyes that blink, flames, rain on the glass, and the knock on the door.
// art/blink.png and art/knocker.png, and the two tables, are baked by tools/alive.py. Everything is in 384x216 coordinates.
const BLINK = {call:[0,0,12,7,156,68,2],captain:[24,0,32,8,150,68,2],car:[88,0,40,11,225,74,1],colcafe:[168,0,40,10,177,48,1],colface:[248,0,71,11,159,76,1],colonel:[390,0,27,7,108,60,1],ester:[0,11,67,14,160,66,1],frustrated:[134,11,31,11,160,68,2],judith:[196,11,32,8,162,82,2],lila:[260,11,69,15,162,66,1],lilasad:[0,26,70,11,156,78,1],natan:[140,26,67,14,154,63,1],natandawn:[274,26,65,15,148,57,1],opens:[404,26,30,8,164,76,2],rabbi:[0,41,47,14,177,62,1],sweeper:[94,41,33,9,154,68,2]}; // sheet x, y, size of one frame, place in the picture, pixel size
const TWINKLE = {march:[[319,61],[321,61],[309,62],[312,62],[304,63],[321,64],[297,66],[327,67],[293,68],[296,68],[324,68],[330,68],[300,69],[302,70],[323,70],[305,71],[325,71],[291,72],[331,72],[310,73],[286,75],[334,75],[265,77],[262,79],[219,86],[284,94],[294,93],[259,94],[296,94],[267,96],[251,98],[153,99],[269,100],[317,98],[232,100],[154,103],[220,103],[170,105],[192,104],[220,107],[275,106],[300,105],[240,107],[195,108],[299,108],[172,111],[275,109],[279,111],[264,113],[69,116],[155,115],[263,115],[140,118],[172,119],[321,120],[138,121],[228,123],[235,123],[321,124],[138,124],[141,124],[242,124],[80,131],[141,132],[79,134],[131,134],[133,136],[67,135],[164,135],[81,136],[66,137],[268,141],[267,167],[268,170]],mob:[[76,81],[77,84],[83,84],[129,89],[285,86],[24,86],[82,86],[295,86],[298,87],[298,91],[284,90],[285,92],[334,90],[133,93],[159,93],[249,94],[158,96],[161,96],[28,101],[250,98],[330,98],[161,98],[243,99],[179,99],[37,100],[181,100],[321,100],[39,101],[332,101],[181,102],[232,102],[327,103],[364,102]]}; // far candles and torches
const FLAMES = { ester: [[85, 140, 16, 20]], natan: [[296, 129, 16, 20]], rabbi: [[99, 88, 21, 32]], toe: [[38, 10, 20, 46]], mouth: [[5, 14, 19, 34]], opens: [[150, 148, 15, 26]], mob: [[21, 70, 22, 44], [69, 64, 18, 26], [315, 78, 22, 36], [359, 60, 24, 54]] };
const GLOW = { yard: [194, 166, 44], ester: [93, 152, 34], natan: [304, 140, 36], rabbi: [109, 106, 60], toe: [48, 38, 60], mouth: [14, 34, 70], opens: [157, 163, 50] };
const PANES = { car: [[72, 26, 256, 132]], judith: [[137, 0, 24, 90], [228, 0, 56, 88]] }; // where rain runs down the glass

function eyes(g, name, t) { // now and then, never on a beat: half shut, shut, half shut
  const b = BLINK[name]; if (!b || !ART.blink.width || t < .8) return; const slot = 3.4, n = Math.floor(t / slot), at = .9 + _h(n, name.length) * 1.7; let u = t - n * slot - at;
  if (_h(n, 9) > .78 && u > .34) u -= .34; // sometimes twice
  if (u < 0 || u > .22) return; const f = u > .06 && u < .15 ? 1 : 0, [x, y, w, h, px, py, k] = b; g.drawImage(ART.blink, x + f * w, y, w, h, px, py, w * k, h * k);
}
function flame(g, img, [x, y, w, h], t, seed) { // the painted flame itself, row by row, swaying more towards its tip
  const s = img.width / W, k = s < 1 ? 2 : 1, tall = 1 + Math.sin(t * 7 + seed) * .05 + Math.sin(t * 17 + seed * 3) * .04;
  for (let r = 0; r < h; r += k) { const up = (h - r) / h, from = h - (h - r) / tall; if (from < 0) continue; const dx = Math.round((Math.sin(t * 6 + r * .22 + seed) * 1.5 + Math.sin(t * 13.7 + seed * 2) * .8) * up * up * 1.3 / k) * k; g.drawImage(img, x * s, (y + from) * s, w * s, k * s, x + dx, y + r, w, k); }
}
const KNOCKS = [.5, .82, 1.14]; // when sfx.knock is heard, see knock() in story.js
function knocking(g, t) { // three pictures: at the door, on the way, drawn back
  const next = KNOCKS.find(k => k > t - .05), d = next == null ? 9 : next - t, f = d > .3 || d < .03 ? 0 : d < .08 ? 1 : d < .22 ? 2 : 1, hit = d < .03 && d > -.05 ? 1 : 0;
  g.drawImage(ART.knocker, 0, 0, 192, 108, hit * 2, 0, W, H); g.drawImage(ART.knocker, 0, 108, 192, 108, [0, 6, 12][f], [0, -2, -6][f], W, H);
}
function softGlow(g, x, y, r, rgb, a) { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(.4, `rgba(${rgb},${a * .4})`); q.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = q; g.fillRect(x - r | 0, y - r | 0, r * 2 + 2 | 0, r * 2 + 2 | 0); }
function closeUp(g, s, now) {
  const t = now - s.t0, n = s.name; if (!s.img.width) return; g.imageSmoothingEnabled = false; if (calm) { g.drawImage(s.img, 0, 0, W, H); return; } // the player has asked for less motion
  if (n === 'knock' && ART.knocker.width) knocking(g, t); else g.drawImage(s.img, 0, 0, W, H);
  if (n === 'studio') { const k = Math.floor(t * 1.6) % 7; if (k === 2 || k === 4) g.drawImage(s.img, 62, 67, 34, 27, 126, 134, 68, 54); }
  (FLAMES[n] || []).forEach((b, i) => flame(g, s.img, b, t, i * 2.3));
  if (GLOW[n]) { const [x, y, r] = GLOW[n]; softGlow(g, x, y, r * (1 + Math.sin(t * 9) * .05 + Math.sin(t * 23) * .04), '255,190,100', .075); }
  if (TWINKLE[n]) TWINKLE[n].forEach(([x, y], i) => { const v = Math.sin(t * (3 + _h(i, 1) * 5) + i * 2.1); if (v > .35) R(g, v > .8 ? '#fff0c0' : '#f0b050', x, y - 1, 1, 2); else if (v < -.55) R(g, 'rgba(20,10,8,.5)', x - 1, y - 1, 3, 3); });
  if (PANES[n]) { g.save(); g.beginPath(); for (const p of PANES[n]) g.rect(...p); g.clip(); g.fillStyle = 'rgba(170,200,225,.30)'; for (let i = 0; i < 26; i++) { const v = 14 + _h(i, 4) * 40, x = _h(i, 1) * W | 0, y = (t * v + _h(i, 2) * 230) % 230 - 8 | 0; g.fillRect(x + Math.round(Math.sin(y / 11 + i)), y, 1, 2 + _h(i, 3) * 4 | 0); } g.restore(); }
  if (n === 'boy') for (let i = 0; i < 9; i++) { const k = (t * .06 + i / 9) % 1; C(g, `rgba(150,158,162,${.10 * Math.sin(k * Math.PI)})`, 238 - k * 90 + Math.sin(i * 3) * 8, 44 - k * 40, 6 + k * 18); } // steam
  if (n === 'natandawn') for (let i = 0; i < 6; i++) { const l = i % 2, x = (l ? 330 : 34) + Math.sin(t * .22 + i * 2) * 16, y = 88 + i * 17; for (const q of [1, .7, .4]) C(g, 'rgba(150,170,200,.022)', x, y, 36 * q, 11 * q); } // mist
  if (n === 'recognise') { const k = Math.sin(t * 21) > .93 ? .3 : 1; softGlow(g, 294, 69, 24, '235,220,170', .16 * k); } // a street lamp that is about to fail
  eyes(g, n, t);
  if (['knock', 'opens', 'recognise', 'captain', 'sweeper'].includes(n)) rain(g, now, 40, .25);
}
