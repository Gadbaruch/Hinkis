// Sends a song to an artist by link, and brings their recordings back.
import { S, $, SIM, meta, flush, stop, openSong, openCtx, hasTakes, say, save, ui, wav24, locked } from './main.js';
import { store } from './store.js';
const enc = b => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, ''); export const newId = () => enc(crypto.getRandomValues(new Uint8Array(16)));
export const LINK = new URLSearchParams(location.search).get('song'), artist = () => !!S.from;
// Where songs are passed on. Empty means this copy has no server: everything works except sharing by link.
const API = document.querySelector('meta[name=api]')?.content ?? 'api/'; export const canShare = !!API;
async function call(path, o = {}) { if (!API) throw Error('Sharing by link is not set up here yet.'); let r; try { r = await fetch(API + path, o); } catch { throw Error('No connection. Check the internet and try again.'); } if (!r.ok) throw Object.assign(Error((await r.json().catch(() => ({}))).error || 'Something went wrong. Try again.'), { status: r.status }); return r; }
const json = (path, method = 'GET', body, h = {}) => call(path, { method, headers: { ...h, ...(body ? { 'content-type': 'application/json' } : {}) }, body: body && JSON.stringify(body) }).then(r => r.json());
const enter = b => { const v = new DataView(b), n = Math.min(v.getUint32(40, true), b.byteLength - 44) / 3 | 0, u = new Uint8Array(b, 44), o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = ((u[i * 3] | u[i * 3 + 1] << 8 | u[i * 3 + 2] << 16) << 8 >> 8) / 8388608; return o; };

// What travels: the song's setup plus a list of recordings. Never the producer's key.
async function pack(withTakes = true) {
  await flush(); const m = meta(), T = []; for (const c of S.chs) for (const t of withTakes ? c.takes : []) { if (!t.tid) { t.tid = newId(); await store.putTake({ song: S.id, ch: c.id, ...plain(t) }); } T.push({ tid: t.tid, id: t.id, n: t.n, ch: c.id, start: t.start, len: t.data.length, checked: !!t.checked }); }
  const { map, name, bpm, bar1, len, sections, lyr, per, fx, beatVol, sel, punch, groups } = m; return { v: 1, song: { map, name, bpm, bar1, len, sections, lyr, per, fx, beatVol, sel, punch, groups, chs: m.chs.map(c => ({ ...c, arr: withTakes ? c.arr : [] })) }, takes: T };
}
const plain = ({ id, n, start, data, checked, tid }) => ({ id, n, start, data, checked, tid });
// Packets come from another computer, so every field is checked before it is stored.
const num = (v, d, lo = -1e12, hi = 1e12) => Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d, txt = (v, n, d = '') => typeof v === 'string' ? v.slice(0, n) : d, arr = (v, n) => Array.isArray(v) ? v.slice(0, n).filter(x => x && typeof x === 'object') : [];
function clean(p) {
  const s = p?.song; if (!s) throw Error('This song could not be read.'); const T = arr(p.takes, 2000).filter(t => /^[\w-]{22}$/.test(t.tid)).map(t => ({ tid: t.tid, id: num(t.id | 0, 0, 1), n: num(t.n | 0, 1, 1), ch: txt(t.ch, 40), start: Math.round(num(t.start, 0)), len: num(t.len, 0), checked: !!t.checked })), ids = new Set(T.map(t => t.id));
  const G = arr(s.groups, 40).map(g => ({ id: txt(g.id, 40), name: txt(g.name, 40, 'Stack'), color: num(g.color | 0, 0, 0, 5), width: num(g.width, .8, 0, 1), vol: num(g.vol, .8, 0, 2), mute: !!g.mute, open: true, hear: ['both', 'lead', 'stack'].includes(g.hear) ? g.hear : 'both' })), gid = new Set(G.map(g => g.id));
  const C = arr(s.chs, 200).map(c => { let e = 0; return { id: txt(c.id, 40), name: txt(c.name, 40, 'Part'), group: gid.has(c.group) ? c.group : null, color: num(c.color | 0, 0, 0, 5), vol: num(c.vol, 1, 0, 2), mute: !!c.mute, open: false, arr: arr(c.arr, 5000).map(r => ({ start: Math.round(num(r.start, 0, 0)), end: Math.round(num(r.end, 0, 0)), take: r.take })).sort((a, b) => a.start - b.start).filter(r => ids.has(r.take) && r.end > r.start && r.start >= e && ((e = r.end), true)) }; }); if (!C.length) throw Error('This song could not be read.');
  return { T, m: { map: arr(s.map, 2000).map(x => ({ from: Math.round(num(x.from, 0, 0)), to: Math.round(num(x.to, 0, 0)) })), name: txt(s.name, 200, 'Song'), bpm: num(s.bpm, 90, 40, 240), bar1: Math.round(num(s.bar1, 0, 0)), sections: arr(s.sections, 200).map(x => ({ p: Math.round(num(x.p, 0, 0)), name: txt(x.name, 24) })), lyr: arr(s.lyr, 2000).map(x => ({ p: Math.round(num(x.p, 0, 0)), text: txt(x.text, 2000), ...(typeof x.ch === 'string' ? { ch: txt(x.ch, 40) } : {}) })), per: s.per === 2 ? 2 : 4, fx: { polish: num(s.fx?.polish, .3, 0, 1), reverb: num(s.fx?.reverb, .25, 0, 1), delay: num(s.fx?.delay, 0, 0, 1) }, beatVol: num(s.beatVol, .9, 0, 1.2), sel: C.some(c => c.id === s.sel) ? s.sel : C[0].id, punch: Math.round(num(s.punch, 0, 0)), groups: G.filter(g => C.some(c => c.group === g.id)), chs: C } };
}
async function install(id, packet, beat, getTake, extra, step = () => {}) { const { T, m } = clean(packet); await store.putBeat(id, beat); let i = 0; for (const t of T) { step(++i, T.length); const { len, ch, ...r } = t; await store.putTake({ song: id, ch, ...r, data: enter(await getTake(t.tid)) }); } await store.putSong({ ...m, ...extra, id, updated: Date.now() }); return openSong(id); }
async function upTakes(id, h, step) { const all = S.chs.flatMap(c => c.takes), { missing } = await json(`songs/${id}/missing`, 'POST', { takes: all.map(t => t.tid) }), need = all.filter(t => missing.includes(t.tid)); let i = 0; for (const t of need) { step(++i, need.length); await call(`songs/${id}/takes/${t.tid}`, { method: 'PUT', headers: h, body: wav24([t.data]) }); } }

// ---- producer ----
const code = () => { const c = localStorage.getItem('code'); return c ? { 'x-code': c } : {}; };
export async function publish({ from, note, takes, code: c }, step) {
  if (c) localStorage.setItem('code', c); const packet = await pack(takes); let sh = S.share;
  if (sh) try { await json('songs/' + sh.id, 'GET', null, { 'x-key': sh.key }); } catch (e) { if (e.status !== 404) throw e; sh = null; }
  if (!sh) { step('Uploading the beat'); const r = await json('songs', 'POST', { from, note, packet: null }, code()); sh = { ...r, seen: [] }; await call(`songs/${sh.id}/beat`, { method: 'PUT', headers: { 'x-key': sh.key }, body: await store.beat(S.id) }); }
  const h = { 'x-key': sh.key }; if (takes) await upTakes(sh.id, h, (i, n) => step(`Uploading recording ${i} of ${n}`)); await json('songs/' + sh.id, 'PUT', { from, note, packet }, h); S.share = { ...sh, from, note, takes }; save(); await flush();
}
export async function linkOf() { const i = await json('info').catch(() => ({})); return { url: `${i.public || location.origin + location.pathname.replace(/\/(index\.html)?$/, '')}/?song=${S.share.id}`, online: !!i.public || !/^(localhost|127\.0\.0\.1)$/.test(location.hostname) }; }
export const sends = sh => json(`songs/${sh.id}/sends`, 'GET', null, { 'x-key': sh.key }).then(r => r.sends);
export const unshare = async () => { await json('songs/' + S.share.id, 'DELETE', null, { 'x-key': S.share.key }).catch(e => { if (e.status !== 404) throw e; }); S.share = null; save(); await flush(); };
export async function receive(songId, sid, step) {
  const all = await store.songs(), have = all.find(m => m.recv === sid); if (have) { await openSong(have.id); return; } const src = all.find(m => m.id === songId), sh = src.share, h = { 'x-key': sh.key };
  const s = await json(`songs/${sh.id}/sends/${sid}`, 'GET', null, h); s.packet.song.name = `${src.name} - ${s.name}`; await install(newId(), s.packet, await store.beat(songId), t => call(`songs/${sh.id}/takes/${t}`, { headers: h }).then(r => r.arrayBuffer()), { recv: sid }, (i, n) => step(`Loading ${i} of ${n}`));
}

// ---- artist ----
export async function peek() { return json('songs/' + encodeURIComponent(LINK)); }
export const mine = async () => (await store.songs()).find(m => m.from?.id === LINK);
export async function accept(info, step) { step('Loading the beat'); await openCtx(); const beat = await call(`songs/${LINK}/beat`).then(r => r.arrayBuffer()); await install(newId(), info.packet, beat, t => call(`songs/${LINK}/takes/${t}`).then(r => r.arrayBuffer()), { from: { id: LINK, name: txt(info.from, 60), had: (info.packet.takes || []).map(t => t.tid) } }, (i, n) => step(`Loading ${i} of ${n}`)); navigator.storage?.persist?.(); }
export const hasMine = () => S.chs.some(c => c.takes.some(t => !S.from?.had?.includes(t.tid)));
export async function sendBack(name, note, step) { stop(); const packet = await pack(); await upTakes(S.from.id, {}, (i, n) => step(`Sending ${i} of ${n}`)); await json(`songs/${S.from.id}/sends`, 'POST', { name, note, packet }); S.from = { ...S.from, sent: Date.now() }; save(); await flush(); }
