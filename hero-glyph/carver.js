// one mason: carves what the workshop asks for, away from the page, so the page never freezes
let L, S; const lists = new Map();
self.document = { createElement: () => new OffscreenCanvas(1, 1) };
onmessage = e => { const q = e.data;
  if (q.src) { importScripts(...q.src); return postMessage({ up: 1 }); }
  if (q.k === undefined) { const l = loadRoom(defOf(q.id)), C = carveRoom(l, q.res); return postMessage({ id: q.id, wall: { w: C.w, h: C.h, uw: C.uw, uh: C.uh, res: C.res, whole: C.whole, H: C.H, T: C.T, ink: l.ink } }, [C.H.buffer, C.T.buffer]); }
  if (!lists.has(q.id)) { lists.clear(); lists.set(q.id, plan(q.id)); }
  const raw = lists.get(q.id).get(q.k)(true); postMessage({ id: q.id, k: q.k, raw }, [raw.P.buffer, raw.M.buffer]); };
