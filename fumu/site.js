// one screen: scrolling turns the wheel of products
import { createScene } from './scene.js?v=14';
const $$ = s => [...document.querySelectorAll(s)], canvas = document.querySelector('canvas');
const scr = $$('.scr'), bgs = $$('.bg'), nav = $$('.tabs a'), N = scr.length;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const slug = i => scr[i].id;
const old = { 'infinite-crate': 1, bundle: 4 }; // links to the previous page still land in the right place
let target = Math.max(0, scr.findIndex(s => '#' + s.id === location.hash)), pos, now = -1, view = null, drag = null, lock = 0, sum = 0, quiet = 0;
if (!target && location.hash.slice(1) in old) target = old[location.hash.slice(1)];
pos = target;

// the tune keeps going while you look around, so it needs an off switch everywhere
const off = document.querySelector('#hush'), edit = $$('#undo,#clear');
off.addEventListener('click', () => window.FUMU.toggle());
edit.forEach(b => b.addEventListener('click', () => window.FUMU[b.id]()));
addEventListener('fumu:live', e => {
  const { playing, notes } = e.detail; off.hidden = !notes; edit.forEach(b => { b.hidden = !notes; });
  off.classList.toggle('on', playing); off.querySelector('span').textContent = playing ? 'Stop' : 'Play'; off.setAttribute('aria-label', playing ? 'Stop your loop' : 'Play your loop');
});

function go(i, keep) { target = clamp(i, 0, N - 1); if (!keep) mark(Math.round(target)); }
function mark(i) {
  if (i === now) return; now = i;
  scr.forEach((s, j) => { s.inert = j !== i; });
  nav.forEach((a, j) => j === i - 1 ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  const strip = nav[0].parentNode, tab = nav[i - 1]; strip.scrollTo({ left: tab ? tab.offsetLeft - strip.clientWidth / 2 + tab.offsetWidth / 2 : 0, behavior: 'smooth' });
  history.replaceState(null, '', i ? '#' + slug(i) : location.pathname + location.search);
  document.body.dataset.ink = scr[i].dataset.ink;
}
mark(target);
nav.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); go(i + 1); }));
$$('[data-go]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); go(+b.dataset.go); }));
addEventListener('hashchange', () => { const i = scr.findIndex(s => '#' + s.id === location.hash); if (i >= 0) go(i); });

// a wheel notch or a trackpad swipe moves exactly one product
addEventListener('wheel', e => {
  if (e.ctrlKey) return; e.preventDefault();
  const t = performance.now(), d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
  if (t - quiet > 160) { sum = 0; if (t > lock) lock = 0; } quiet = t;
  if (t < lock) return;
  sum += d; if (Math.abs(sum) > 28) { go(now + Math.sign(sum)); sum = 0; lock = t + 750; }
}, { passive: false });
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const part = now === 0 && !e.shiftKey && { a: 'drums', s: 'clap', d: 'hats', f: 'perc', g: 'bass', h: 'chords', j: 'arp', k: 'lead' }[e.key.toLowerCase()];
  if (part) { if (!e.repeat) window.FUMU.tap(part); return; }
  const s = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, ArrowUp: -1, ArrowLeft: -1, PageUp: -1 }[e.key];
  if (s) { e.preventDefault(); go(now + s); } else if (e.key === 'Home') go(0); else if (e.key === 'End') go(N - 1);
});
// a finger turns the wheel directly
addEventListener('touchstart', e => { drag = e.touches.length === 1 && !e.target.closest('.tabs') ? { y: e.touches[0].clientY, x: e.touches[0].clientX, from: now, t: performance.now() } : null; }, { passive: true });
addEventListener('touchmove', e => {
  if (!drag) return; e.preventDefault();
  const dy = drag.y - e.touches[0].clientY, dx = drag.x - e.touches[0].clientX, d = Math.abs(dy) > Math.abs(dx) ? dy : dx;
  drag.d = d; if (Math.abs(d) > 8) go(drag.from + clamp(d / (innerHeight * .55), -1, 1), true);
}, { passive: false });
const drop = () => { if (!drag) return; const d = drag.d || 0, fast = performance.now() - drag.t < 350; go(Math.abs(d) > (fast ? 28 : innerHeight * .16) ? drag.from + Math.sign(d) : drag.from); drag = null; };
addEventListener('touchend', drop); addEventListener('touchcancel', drop);

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let then = performance.now();
function frame(t) {
  const dt = Math.min(.05, (t - then) / 1000); then = t;
  pos += (target - pos) * (1 - Math.exp(-dt * (drag ? 18 : 6.5))); if (Math.abs(target - pos) < .0004) pos = target;
  scr.forEach((s, i) => {
    const d = i - pos, a = Math.abs(d); s.style.visibility = a < .6 ? 'visible' : 'hidden'; if (a >= .6) return;
    s.style.opacity = clamp(1 - (a - .12) * 2.6, 0, 1);
    s.style.transform = calm ? '' : `perspective(1100px) translateY(${d * 62}vh) rotateX(${d * -78}deg)`;
  });
  // the next colour slides in along the logo's slash
  bgs.forEach((b, i) => { const k = clamp(pos - i + 1, 0, 1); b.style.visibility = k > 0 && pos - i < 1.001 ? 'visible' : 'hidden'; b.style.setProperty('--go', k); });
  view && view.render(pos);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

try {
  view = await createScene(canvas, { piecesUrl: canvas.dataset.pieces, shots: scr.map(s => s.dataset.shot && { src: s.dataset.shot, video: s.dataset.video, ratio: +s.dataset.ratio }), onPiece: p => window.FUMU.tap(p), onSlip: () => window.FUMU.undo(), awake: () => window.FUMU.awake(), onOpen: i => { location.href = scr[i].querySelector('.more').href; } });
  document.body.classList.add('gl');
  addEventListener('fumu:hit', e => view.hit(e.detail));
  addEventListener('fumu:live', e => view.live(e.detail));
  addEventListener('fumu:step', e => view.step(e.detail));
  $$('#logo .pc').forEach(p => { p.addEventListener('focus', () => view.focus(p.dataset.part)); p.addEventListener('blur', () => view.focus('')); });
} catch (e) { console.warn('FUMU: showing the flat version', e); }
