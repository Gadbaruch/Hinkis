// Everything is kept in this browser. Recordings in progress are written about once a second.
let db;
const open = () => db ||= new Promise((ok, no) => { const r = indexedDB.open('vocal-recorder', 1); r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('songs', { keyPath: 'id' }); d.createObjectStore('beats'); d.createObjectStore('takes', { keyPath: ['song', 'id'] }); d.createObjectStore('live', { autoIncrement: true }); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function tx(stores, mode, fn) { const d = await open(); return new Promise((ok, no) => { const t = d.transaction(stores, mode); let r; t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => no(t.error || Error('Saving was interrupted')); r = fn(t); }); }
const range = id => IDBKeyRange.bound([id, 0], [id, Infinity]);
export const store = {
  songs: () => tx(['songs'], 'readonly', t => t.objectStore('songs').getAll()),
  song: id => tx(['songs'], 'readonly', t => t.objectStore('songs').get(id)),
  putSong: m => tx(['songs'], 'readwrite', t => t.objectStore('songs').put(m)),
  beat: id => tx(['beats'], 'readonly', t => t.objectStore('beats').get(id)),
  putBeat: (id, b) => tx(['beats'], 'readwrite', t => t.objectStore('beats').put(b, id)),
  takes: id => tx(['takes'], 'readonly', t => t.objectStore('takes').getAll(range(id))),
  putTake: t0 => tx(['takes'], 'readwrite', t => t.objectStore('takes').put(t0)),
  removeTake: (song, id) => tx(['takes'], 'readwrite', t => t.objectStore('takes').delete([song, id])),
  live: () => tx(['live'], 'readonly', t => t.objectStore('live').getAll()),
  putLive: x => tx(['live'], 'readwrite', t => t.objectStore('live').put(x)),
  clearLive: () => tx(['live'], 'readwrite', t => t.objectStore('live').clear()),
  remove: id => tx(['songs', 'beats', 'takes'], 'readwrite', t => { t.objectStore('songs').delete(id); t.objectStore('beats').delete(id); t.objectStore('takes').delete(range(id)); }),
};
