// FRIENDS: gangs without accounts. A gang is a secret link; you are a secret key
// kept on this phone. The server keeps the clock and the scores.
const Friends = (() => {
  const API = location.hostname === 'localhost' ? 'http://localhost:8787' : 'https://odd-day-scores.jamscreen.workers.dev';
  const HOME = location.origin + location.pathname, FACES = ['odd', 'beast', 'toaster', 'cactus', 'piano', 'teapot', 'snail', 'cat', 'onion', 'hedgehog', 'penguin', 'boot'];
  const $ = id => document.getElementById(id), root = $('friends');
  const store = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
  let me = store.get('oddday-me'), gangs = store.get('oddday-gangs') || [], at = 0, span = 'today', view = '', G;

  const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) k in e && k !== 'list' ? e[k] = v : e.setAttribute(k, v); e.append(...kids.filter(k => k != null && k !== false)); return e; };
  const plain = (text, onclick) => el('button', { className: 'plain', textContent: text, onclick });
  const big = (text, onclick) => el('button', { className: 'big', type: 'submit', textContent: text, onclick });
  const mug = (f, mood = 'idle') => G.sprite(ART[f] ? f : 'odd', mood, undefined, '');
  const time = ms => { const s = Math.round(ms / 1000); return s < 3600 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : s < 86400 ? `${Math.floor(s / 3600)}h ${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}m` : 'ages'; };

  async function call(path, body) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 9000);
    try {
      const r = await fetch(API + path, { method: body ? 'POST' : 'GET', signal: c.signal, headers: { 'content-type': 'application/json', ...(me && { authorization: 'Bearer ' + me.key }) }, body: body && JSON.stringify(body) });
      const d = await r.json(); if (!r.ok) throw Object.assign(new Error(d.error), { status: r.status }); return d;
    } catch (e) { throw e.status ? e : new Error('Can\'t reach the score keeper. Try again in a moment.'); } finally { clearTimeout(t); }
  }
  const keep = () => { store.set('oddday-me', me); store.set('oddday-gangs', gangs); };
  async function sync() { // refresh who I am and which gangs I'm in
    if (!me) return null;
    try { const d = await call('/me?day=' + G.today()); me.id = d.id; me.nick = d.nick; me.face = d.face; gangs = d.gangs; keep(); return d; }
    catch (e) { if (e.status === 401) { me = null; gangs = []; keep(); } return null; }
  }
  // Run a server action from a button: locks it, shows trouble in the panel.
  const act = (b, fn) => async ev => { ev?.preventDefault?.(); const btn = b || ev.currentTarget; if (btn.disabled) return; btn.disabled = true; trouble(''); try { await fn(); } catch (e) { trouble(e.message); } btn.disabled = false; };
  const trouble = t => { const p = root.querySelector('.trouble'); if (p) p.textContent = t; };
  // Two taps for anything that can't be taken back.
  const sure = (text, again, fn) => { const b = plain(text, async ev => { if (b.dataset.sure) return act(b, fn)(ev); b.dataset.sure = 1; b.textContent = again; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = text; } }, 4000); }); return b; };
  async function share(btn, text, url) {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ text, url }); } catch {} return; }
    try { await navigator.clipboard.writeText(url); const t = btn.textContent; btn.textContent = 'link copied!'; setTimeout(() => btn.textContent = t, 2500); }
    catch { btn.after(el('input', { readOnly: true, value: url, className: 'field', ariaLabel: 'Link to copy' })); btn.nextSibling.select(); }
  }
  const show = (name, ...kids) => { view = name; root.replaceChildren(...kids.filter(Boolean), el('p', { className: 'trouble', role: 'status' }), plain('back to the drawings', () => { clean(); G.open(G.no()); })); G.pane('friends'); };
  const clean = () => { if (location.hash) history.replaceState(null, '', location.pathname + location.search); Track.wake(); };

  // ---- who are you? ----
  function whoFields() {
    let face = me?.face || FACES[Math.floor(Math.random() * FACES.length)];
    const nick = el('input', { id: 'nick', className: 'field', maxLength: 16, required: true, autocomplete: 'nickname', value: me?.nick || '' });
    const wall = el('div', { className: 'faces', role: 'radiogroup', ariaLabel: 'Your face' }, ...FACES.map(f => { const b = el('button', { type: 'button', role: 'radio', ariaLabel: f === 'odd' ? 'the odd one' : f, onclick: () => { face = f; mark(); } }, mug(f)); b.dataset.f = f; return b; }));
    const mark = () => wall.childNodes.forEach(b => b.setAttribute('aria-checked', b.dataset.f === face)); mark();
    return { nodes: [el('label', { htmlFor: 'nick', textContent: 'Your nickname' }), nick, el('p', { textContent: 'Your face' }), wall], save: async () => {
      if (me) { if (me.nick !== nick.value || me.face !== face) { await call('/rename', { nick: nick.value, face }); me.nick = nick.value; me.face = face; } }
      else { const d = await call('/player', { nick: nick.value, face }); me = { key: d.me, nick: d.nick, face: d.face }; }
      keep();
    } };
  }
  const played = () => G.state().tries.length > 0 && !G.state().clock; // already guessed today, off the clock
  const latecomer = () => played() && el('p', { className: 'note', textContent: 'You already started today\'s puzzle, so your race begins tomorrow.' });

  function founding() {
    const w = me ? null : whoFields(), name = el('input', { id: 'gang', className: 'field', maxLength: 24, required: true, autocomplete: 'off' });
    const go = big('start the gang');
    const form = el('form', {}, el('label', { htmlFor: 'gang', textContent: 'What\'s the gang called?' }), name, ...(w ? w.nodes : []), latecomer(), go);
    form.onsubmit = act(go, async () => { await w?.save(); const { code } = await call('/gang', { name: name.value, day: G.today(), seen: played() }); Track.event('gang_started'); await sync(); at = gangs.findIndex(g => g.code === code); span = 'today'; await table(); });
    show('founding', el('h2', { textContent: me ? 'Another gang' : 'Race your friends' }), el('p', { textContent: me ? 'Your results count in every gang you\'re in.' : 'Same puzzle, fastest wins. No sign-up: you send a link, they pick a face.' }), form);
  }
  async function joining(code) {
    show('joining', el('p', { textContent: 'Looking for the gang…' }));
    let g; try { g = await call('/peek/' + code); } catch (e) { trouble(e.message); return; }
    if (me) { await sync(); const i = gangs.findIndex(x => x.code === code); if (i >= 0) { at = i; clean(); return table(); } }
    const w = whoFields(), go = big('I\'m in'), form = el('form', {}, ...w.nodes, latecomer(), go);
    form.onsubmit = act(go, async () => { await w.save(); await call('/join', { code, day: G.today(), seen: played() }); Track.event('gang_joined'); await sync(); at = Math.max(0, gangs.findIndex(x => x.code === code)); clean(); G.open(G.today()); if (!waiting()) await table(); });
    show('joining', el('h2', { textContent: `Join ${g.name}?` }), el('div', { className: 'line' }, ...g.members.slice(0, 8).map(m => el('figure', {}, mug(m.face), el('figcaption', { textContent: m.nick })))),
      el('p', { textContent: 'One ugly puzzle a day. Fastest wins, and every mistake costs 30 seconds.' }), form);
  }
  function returning(key) {
    clean();
    const take = act(null, async () => { const was = me; me = { key }; if (!await sync()) { me = was; keep(); throw new Error('That link doesn\'t fit anyone I know.'); } at = 0; gangs.length ? await table() : founding(); });
    if (!me || me.key === key) { show('returning', el('h2', { textContent: 'Welcome back' }), big('it\'s me', take)); return; }
    show('returning', el('h2', { textContent: 'Swap player?' }), el('p', { textContent: `This phone is playing as ${me.nick}. If you haven't saved ${me.nick}'s own link, those scores will be out of reach.` }), big('swap', take));
  }

  // ---- the table ----
  const WORDS = { 'not yet': 'hasn\'t played yet', playing: 'playing right now', hidden: 'done. Play to see it', tomorrow: 'starts tomorrow', lost: 'beaten by the drawings' };
  function rows(d, compact) {
    const t = r => r.today, order = { solved: 0, lost: 1, hidden: 2, playing: 3, 'not yet': 4, tomorrow: 5 };
    const list = d.rows.slice().sort(span === 'today' || compact ? (a, b) => order[t(a).state] - order[t(b).state] || (t(a).score || 0) - (t(b).score || 0) : (a, b) => b[span].wins - a[span].wins || (a[span].avg ?? 1e12) - (b[span].avg ?? 1e12));
    return el('ol', { className: 'table' }, ...list.map((r, i) => {
      const s = r[span === 'all' ? 'all' : 'week'], now = span === 'today' || compact, lead = i === 0 && (now ? t(r).state === 'solved' : s.wins > 0);
      const main = now ? (t(r).state === 'solved' ? time(t(r).score) : '') : String(s.wins), under = now ? (t(r).state === 'solved' ? (t(r).wrong ? `${time(t(r).ms)} + ${t(r).wrong} wrong` : 'no mistakes') : WORDS[t(r).state])
        : s.played ? [s.avg != null && 'average ' + time(s.avg), s.best != null && 'best ' + time(s.best), s.streak > 1 && s.streak + ' days in a row'].filter(Boolean).join(', ') || 'no solves yet' : 'no races yet';
      const face = el('span', { className: 'mug' }, mug(r.face, now && t(r).state === 'lost' ? 'bad' : lead ? 'good' : 'idle')); if (lead) { const c = G.sprite('crown', 'idle', undefined, 'blank'); c.classList.add('crown'); face.append(c); }
      return el('li', { className: (lead ? 'lead ' : '') + (r.id === d.me ? 'you' : '') }, face, el('span', { className: 'name' }, el('b', { textContent: r.nick + (r.id === d.me ? ' (you)' : '') }), el('small', { textContent: under })),
        el('span', { className: 'num' }, main, !now && el('small', { textContent: s.wins === 1 ? 'win' : 'wins' })),
        !compact && view === 'boss' && r.id !== d.me && sure('remove', 'sure?', async () => { await call('/kick', { code: d.code, id: r.id }); await table(true); }));
    }));
  }
  async function table(boss) {
    const g = gangs[at] || gangs[at = 0]; if (!g) return founding();
    if (!['table', 'boss'].includes(view) || root.hidden) show('table', el('h2', { textContent: g.name }), el('p', { textContent: 'Counting…' }));
    let d; try { d = await call(`/gang/${g.code}?day=${G.today()}`); } catch (e) { trouble(e.message); if (e.status) sync(); return; }
    if (root.hidden && !['table', 'boss'].includes(view)) return;
    view = boss ? 'boss' : 'table';
    const tab = (k, t) => { const b = el('button', { textContent: t, onclick: () => { span = k; table(boss); } }); b.setAttribute('aria-pressed', span === k); return b; };
    const invite = big(d.rows.length > 1 ? 'invite more' : 'send the invite'); invite.type = 'button'; invite.onclick = () => { Track.event('invite_shared'); return share(invite, `Join "${d.name}" on Odd Day. Same ugly puzzle, fastest wins.`, `${HOME}#gang-${d.code}`); };
    const mine = plain('my own link', () => share(mine, 'My private way back into Odd Day', `${HOME}#me-${me.key}`));
    show(view,
      gangs.length > 1 && el('div', { className: 'tabs' }, ...gangs.map((x, i) => { const b = el('button', { textContent: x.name, onclick: () => { at = i; table(); } }); b.setAttribute('aria-pressed', i === at); return b; })),
      el('h2', { textContent: d.name }),
      el('div', { className: 'tabs' }, tab('today', 'today'), tab('week', 'this week'), tab('all', 'all time')),
      rows(d), invite,
      el('p', { className: 'note', textContent: span === 'today' ? 'Every mistake adds 30 seconds.' : 'A day is won once everyone has finished, or when it\'s over everywhere on Earth. Winning takes at least two players.' }),
      el('div', { className: 'bits' }, plain('start another gang', founding), mine,
        d.boss && (boss ? plain('done', () => table()) : plain('manage', () => table(true))),
        boss && sure('new invite link', 'kill the old link?', async () => { await call('/relink', { code: d.code }); await sync(); await table(true); }),
        sure('leave gang', 'really leave?', async () => { await call('/leave', { code: d.code }); at = 0; await sync(); await table(); }),
        boss || !d.boss ? sure('forget me', 'erase me and my scores?', async () => { await call('/forget', {}); me = null; gangs = []; keep(); founding(); }) : null),
      el('p', { className: 'note', textContent: '“My own link” brings your name and scores to a new phone. Save it somewhere, and don\'t share it.' }));
  }
  const open = () => me && gangs.length ? table() : founding();

  // ---- the clock ----
  const waiting = () => { const s = G.state(); return !!(me && gangs.length && G.no() === G.today() && !s.clock && !s.off && !s.tries.length && !s.over); };
  function curtain() {
    const c = $('curtain'), msg = el('p', { role: 'status' }), go = big('go!');
    const begin = () => { G.pane('game'); G.enter(); tock(); };
    go.type = 'button'; go.onclick = async () => {
      if (go.disabled) return; go.disabled = true; msg.textContent = '';
      try { const r = await call('/start', { day: G.no() }), s = G.state(); if (r.done) s.off = true; else s.clock = Date.now() - r.elapsed; G.save(); begin(); if (r.done) G.say('You already raced this one. Just for fun, then.'); }
      catch (e) {
        if (e.status === 401) { await sync(); return begin(); }
        msg.textContent = e.message; if (!c.querySelector('.plain')) c.append(plain('play off the clock', () => { G.state().off = true; G.save(); begin(); }));
      }
      go.disabled = false;
    };
    c.replaceChildren(mug('odd', 'picked'), el('h2', { textContent: 'The drawings are hiding' }), el('p', { textContent: 'The clock starts the moment you see them. Closing the page won\'t stop it, and every mistake costs 30 seconds.' }), go, msg);
    G.pane('curtain');
  }
  function tock() { const s = G.state(), c = $('clock'); c.hidden = !s.clock; if (s.clock) c.textContent = s.score != null ? time(s.score) : time(Date.now() - s.clock); }
  setInterval(() => G && tock(), 1000);

  async function pay() { // send results that are due; keeps them if there is no signal
    const due = store.get('oddday-due') || []; let last = null;
    for (const r of due.slice()) {
      try { last = await call('/finish', { day: r.day, wrong: r.wrong, ago: Date.now() - r.at }); } catch (e) { if (!e.status || e.status >= 429) return null; }
      store.set('oddday-due', (store.get('oddday-due') || []).filter(x => x.day !== r.day)); if (last && r.day === G.no()) { G.state().score = last.score; G.save(); tock(); }
    }
    return last;
  }
  let paying = Promise.resolve();
  function finished(day, wrong) { const s = G.state(); if (!s.clock || !me) return; const at = Date.now(); s.score = at - s.clock + wrong * 30000; G.save(); tock(); store.set('oddday-due', [...(store.get('oddday-due') || []), { day, wrong, at }]); paying = pay(); }
  async function ended() { // the end screen's little table
    const box = $('gangs'); box.replaceChildren(); if (G.no() !== G.today()) return;
    if (!me || !gangs.length) { box.append(el('button', { className: 'big', textContent: 'race your friends', onclick: open })); return; }
    await paying; const g = gangs[at] || gangs[0]; let d; try { d = await call(`/gang/${g.code}?day=${G.today()}`); } catch { box.replaceChildren(plain('see the gang', open)); return; }
    box.replaceChildren(el('h3', { textContent: d.name }), rows(d, true), plain('the whole gang', open));
  }

  function route() { const h = location.hash; let m; if (m = /^#gang-([a-z0-9]{12})$/i.exec(h)) { joining(m[1].toLowerCase()); return true; } if (m = /^#me-([a-z0-9]{12}\.[a-z0-9]{28})$/.exec(h)) { returning(m[1]); return true; } return false; }
  function init(game) {
    G = game; $('mates').onclick = () => { if (!G.busy()) root.hidden ? open() : (clean(), G.open(G.no())); };
    addEventListener('hashchange', () => { if (route() && Track.awake()) clean(); }); // counting is on: don't leave a secret in the address
    addEventListener('online', () => paying = pay());
    setInterval(() => { if (!root.hidden && view === 'table' && !document.hidden && !root.querySelector('[data-sure]') && !root.querySelector('input')) table(); }, 20000);
    const routed = route(); paying = pay();
    if (me) sync().then(d => { if (d?.run && !d.run.done && G.no() === G.today()) { const s = G.state(); if (!s.over && !s.clock && !s.tries.length && !s.off) { s.clock = Date.now() - d.run.elapsed; G.save(); if (!$('curtain').hidden) { G.pane('game'); G.enter(); } tock(); } } });
    return routed;
  }
  return { init, waiting, curtain, finished, ended, tock };
})();
