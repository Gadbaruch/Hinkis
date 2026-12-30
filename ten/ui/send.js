"use strict";
/* =====================================================================
   TEN · from the phone to the computer.

   Gad, 2026-12-30: "otherwise I will send it to people, they'll open it on their phone, they'll
   say cute, and move on… Maybe it should start with like showing the full thing… Do you want to
   try the minimal version?… send it to my desktop".

     HELLO     the first thing on a phone: pictures of the full TEN, then the way into this one
     MORE      the same, later, from the button at the top, with SEND
     SEND      the whole set as a link: AirDrop, a message, a mail, or copied. The set IS the link
               (the part after #, which browsers never send to a server): no account, nothing stored
     ARRIVED   the link opened anywhere: a card that opens it. What was there is kept first

   Loaded with a mouse too, because that is where a link is opened; it does nothing without one.
   ===================================================================== */
(function(){
const J = window.JUNIOR, touch = !!(J && J.touch), HI = 'ten-touch-hi', NUDGE = 'ten-touch-nudge', MARK = /[#&]set=1\.([\w-]+)/;
const get = k => { try { return localStorage[k]; } catch (_) { return '1'; } }, set = k => { try { localStorage[k] = '1'; } catch (_) {} };
const had = !!(J && J.had);
const pad = Math.min(innerWidth, innerHeight) >= 600;
document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'ui/send.css' }));

/* ---- A SET AS A LINK ---- 190 KB of set is 5 to 7 KB pressed, and a third more as text.
   Recordings and dropped files would not fit in any link and stay behind; the card says so */
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const home = () => location.origin + location.pathname.replace(/index\.html$/, '');
const KEEP = ['scaleOn', 'scale', 'key'];                        // of the settings only what the notes need: the rest is each machine's own
async function link() {
  if (!window.CompressionStream) return home();
  const o = JSON.stringify({ cfg: Object.fromEntries(KEEP.map(k => [k, CFG[k] | 0])), set: JSON.parse(serialize(true)) });
  const u = new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
  return home() + '#set=1.' + b64(u);
}
/* ANYONE CAN MAKE A LINK. It is only ever data, but names in it are written into the page, so
   nothing that could be markup gets through, and a small link can not unpack into a huge one */
const CAP = 12e6;
async function unpack(s) {
  const rd = new Blob([un64(s)]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), parts = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; n += value.length; if (n > CAP) { rd.cancel(); throw Error('too big'); } parts.push(value); }
  const o = JSON.parse(await new Blob(parts).text(), function (k, v) { if (k === '__proto__' || k === 'constructor' || /[<>"`]/.test(k)) return undefined; return typeof v === 'string' ? v.replace(/[<>"`]/g, '') : v; });
  if (!o || !o.set || !Array.isArray(o.set.presets) || !Array.isArray(o.set.patterns)) throw Error('not a set');
  return { set: o.set, cfg: Object.fromEntries(KEEP.filter(k => Number.isFinite(o.cfg && o.cfg[k])).map(k => [k, Math.max(0, Math.min(k === 'key' ? 11 : k === 'scale' ? SCALES.length - 1 : 1, o.cfg[k] | 0))])) };
}

/* ---- THE CARD ---- */
const box = document.createElement('div'); box.id = 'sn'; box.hidden = true; document.body.appendChild(box);
let mode = '', made = '', came = null;
const PICS = '<div class="sn-pics" role="img" aria-label="The full version of TEN on a computer">' + [1, 2, 3].map(i => `<img src="ui/full-${i}.webp" alt="" draggable="false">`).join('') + '</div>';
const LIST = '<ul><li><b>Nine channels</b> you can see and play at once</li><li><b>Every sound opens up</b>: oscillators, filters, effects</li><li><b>Dials that move by themselves</b>, clips, scenes, recording</li></ul>';
const btn = (a, w, c) => `<button type="button" data-a="${a}" class="${c || ''}">${w}</button>`;
const SAY = {
  hi: () => `<div class="sn-in"><div class="sn-logo">TEN</div>${PICS}<h1>This is the full version. It lives on a computer.</h1><p>A whole studio on the computer keyboard. On ${pad ? 'an iPad' : 'a phone'} you get the minimal one: the same music, with pads for your fingers. What you make here can go on there.</p>
    ${btn('in', 'Try the minimal version', 'go')}${btn('send', 'Send TEN to my computer')}</div>`,
  more: () => `<div class="sn-in">${PICS}<h1>There is much more on a computer.</h1>${LIST}
    ${btn('send', 'Send this set to my computer', 'go')}${btn('copy', 'Copy the link')}<p class="sn-s" role="status">${pad ? '' : 'AirDrop it, or send it to yourself. It opens right where you are now.'}</p>${pad ? btn('full', 'Open the full version on this iPad') : ''}${btn('in', 'Back to playing', 'q')}</div>`,
  got: () => `<div class="sn-in"><div class="sn-logo">TEN</div><h1>${came && came.bad ? 'This link is not whole.' : 'A set was sent to you.'}</h1><p>${came && came.bad ? 'Part of it was lost on the way. Send it again, by AirDrop or by mail.' : had ? 'What you have open now is kept: undo brings it back.' : 'It opens just as it was, and from here everything can be changed.'}${touch && !(came && came.bad) ? ` This is the minimal version. The full one is on a computer: tap Full to see it.` : ''}</p>
    ${came && came.bad ? btn('no', 'Start TEN', 'go') : btn('open', 'Open and play', 'go') + btn('no', 'Not now', 'q')}</div>`
};
function show(m) {
  mode = m; box.hidden = !m; box.className = m; box.innerHTML = m ? SAY[m]() : '';
  if (m === 'more' || m === 'hi') { made = ''; if (m === 'more') ready(); else made = home(); }
}
/* made before it is asked for: a phone only opens its share sheet straight from a tap */
const ready = () => link().then(u => { made = u; }).catch(e => { console.error('send', e); made = home(); });
const say = s => { const n = box.querySelector('.sn-s'); if (n) n.textContent = s; };
async function copy() { try { await navigator.clipboard.writeText(made); say('Copied. Paste it in the browser on your computer.'); return true; } catch (_) { say('This browser did not let me copy.'); return false; } }
async function send() {
  if (!made) return;
  if (!navigator.share) { if (mode === 'hi') { const ok = await copy(); const b = box.querySelector('[data-a=send]'); if (b && ok) b.textContent = 'Link copied'; } else copy(); return; }
  try { await navigator.share({ title: 'TEN', url: made }); say('Open it on your computer and go on from here.'); } catch (e) { if (e && e.name !== 'AbortError') copy(); }
}
const clean = () => { try { history.replaceState(null, '', location.pathname + location.search); } catch (_) {} };
function open() {
  const o = came; came = null; clean(); show('');
  if (T.playing) STUDIO.tap('Space', { key: ' ' });
  if (!o || !openStart(o)) { came = { bad: 1 }; show('got'); return; }
  S.curPreset = S.editSnd = [4, 1, 2, 3, 5, 6, 7, 8, 9].find(i => S.patterns[S.editPat].lanes[i] && S.patterns[S.editPat].lanes[i].events.length) || S.curPreset;
  flash('set opened'); STUDIO.tap('Space', { key: ' ' });
}
box.addEventListener('click', e => {
  e.stopPropagation(); const b = e.target.closest('[data-a]'); if (!b) return; b.blur(); const a = b.dataset.a;
  if (a === 'in') { set(HI); show(''); } else if (a === 'send') send(); else if (a === 'copy') copy(); else if (a === 'open') open(); else if (a === 'no') { came = null; clean(); show(''); }
  else if (a === 'full') { show(''); J.go(false); }
});
/* with a card up, the keys are the card's: return opens, esc does not */
addEventListener('keydown', e => { if (!mode || !e.isTrusted || e.metaKey || e.ctrlKey) return; e.stopImmediatePropagation(); if (mode === 'got' && (e.code === 'Enter' || e.code === 'Escape')) { e.preventDefault(); const b = box.querySelector(e.code === 'Enter' ? '.go' : '.q'); if (b) b.click(); } }, true);

/* ---- ARRIVED ---- */
async function arrive() {
  const m = MARK.exec(location.hash); if (!m) return false;
  try { came = await unpack(m[1]); } catch (e) { came = { bad: 1 }; }
  /* the instrument has to be there before it can be filled */
  (function wait() { if (window.STUDIO && STUDIO.padName && STUDIO.tour) show('got'); else setTimeout(wait, 60); })();
  return true;
}
addEventListener('hashchange', arrive);
if (MARK.test(location.hash)) { window.TENSENT = true; arrive(); }
else if (touch && J.on && !get(HI)) show('hi');

/* ---- ONE NUDGE, ONCE ---- when there is something worth taking along: a minute played and something changed */
let bar = null, sec = 0;
const unbar = () => { if (bar) { bar.remove(); bar = null; } };
if (touch && !get(NUDGE)) { const t = setInterval(() => {
  if (typeof T === 'undefined' || !T.playing || !J.on || mode || document.hidden) return;
  if (++sec < (window.TENNUDGE || 60) || UNDO.stack.length < 3) return;
  clearInterval(t); set(NUDGE);
  bar = document.createElement('div'); bar.id = 'sn-bar'; bar.innerHTML = '<button type="button">Sounding good. Go on with it on your computer?</button><button type="button" aria-label="Not now">×</button>'; document.body.appendChild(bar);
  bar.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; unbar(); if (!b.getAttribute('aria-label')) show('more'); });
  setTimeout(unbar, 14000);
}, 1000); }
window.TENSEND = { more: () => { unbar(); show('more'); }, link, mode: () => mode, made: () => made };
})();
