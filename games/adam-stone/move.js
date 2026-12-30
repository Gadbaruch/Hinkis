// The game moved from gadbaruch.github.io/adam-stone to gadbaruch.com/games/adam-stone. Loads first.
// A browser keeps saved games per address, so the old address sends the player's own save along, after the # (which never reaches a server).
(() => {
  const OLD = 'gadbaruch.github.io', NEW = 'https://gadbaruch.com/games/adam-stone/', KEYS = ['adam-stone-ch1', 'adam-stone-ch1-chapters', 'adam-stone-beta'];
  if (location.hostname === OLD) {
    const o = {}; try { for (const k of KEYS) { const v = localStorage.getItem(k); if (v) o[k] = JSON.parse(v); } } catch { }
    location.replace(NEW + (Object.keys(o).length ? '#from=' + encodeURIComponent(JSON.stringify(o)) : location.hash)); return;
  }
  if (!location.hash.startsWith('#from=')) return;
  // Anyone can write a link, so only plain words and numbers are let in, and never over a save that is already here.
  const plain = v => typeof v === 'string' ? !/[<>&"'`\\]/.test(v) : v === null || typeof v !== 'object' ? true : Object.entries(v).every(([k, x]) => /^[\w-]*$/.test(k) && k !== '__proto__' && plain(x));
  try {
    const o = JSON.parse(decodeURIComponent(location.hash.slice(6))), here = localStorage.getItem(KEYS[0]) || localStorage.getItem(KEYS[1]);
    if (o && plain(o)) for (const k of KEYS) if (o[k] && typeof o[k] === 'object' && (k === KEYS[2] ? o[k].off || !localStorage.getItem(k) : !here)) localStorage.setItem(k, JSON.stringify(o[k]));
  } catch { }
  history.replaceState(null, '', location.pathname + location.search);
})();
