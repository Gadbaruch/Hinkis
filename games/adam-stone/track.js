// The feedback button, and anonymous notes on where players get stuck or stop. Loads last.
// No names, no cookies, no outside script: a random number per browser, and what happened in the game. It can be turned off on the title screen.
const Track = (() => {
  const to = { url: 'https://eu.i.posthog.com/i/v0/e/', key: 'phc_xnKMLWMtY8jqdWP3FC6jYufoTHCnXN7nycNx5HZGT7gj', live: ['gadbaruch.com', 'gadbaruch.github.io'].includes(location.hostname) }, sent = [], KEY = 'adam-stone-beta';
  let me; try { me = JSON.parse(localStorage.getItem(KEY)); } catch { } me = me && me.id ? me : { id: '', top: 0, off: 0 };
  const rnd = () => (crypto.randomUUID ? crypto.randomUUID() : [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('')), visit = rnd();
  const put = () => { try { localStorage.setItem(KEY, JSON.stringify(me)); } catch { } };
  const refuses = navigator.globalPrivacyControl || navigator.doNotTrack === '1' || (to.live && navigator.webdriver), quiet = () => me.off || refuses || me.author; // the author's own visits don't count
  const post = (event, props, id) => {
    const o = { event: 'adam_' + event, distinct_id: id, timestamp: new Date().toISOString(), properties: { ...props, visit, $process_person_profile: false, $geoip_disable: true } }; sent.push(o); if (!to.live || !to.key) return Promise.resolve(false);
    return fetch(to.url, { method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ api_key: to.key, ...o }) }).then(r => r.ok, () => false);
  };
  // ---- where the player is
  let cur = null, active = 0, still = 0, was = '', told = '', touch = Date.now(), taps = 0;
  const where = () => { const t = S.room === 'title'; return { chapter: t ? 0 : S.prologue ? 1 : chapterOf(state()), room: S.room, side: S.f.dir || '', puzzle: cur ? cur.name : '', phone: matchMedia('(pointer:coarse)').matches, minutes: Math.round(active / 6) / 10 }; };
  const note = (event, props = {}) => { if (quiet()) return; if (!me.id) { me.id = rnd(); put(); } post(event, { ...where(), ...props }, me.id); };
  const chapter = n => { if (n <= me.top || quiet()) return; me.top = n; put(); note('chapter_started', { chapter: n, chapter_name: CHAPTERS[n][0] }); };
  // ---- puzzles
  const begin = name => { cur = { name, t: active, hints: 0, adam: 0, last: '' }; note('puzzle_started'); };
  const end = r => { if (!cur) return; note('puzzle_finished', { seconds: active - cur.t, hints: cur.hints, by_adam: !!cur.adam, last_button: cur.last, ...(r && typeof r.slips === 'number' ? { slips: r.slips } : {}) }); cur = null; };
  const NAMES = { cleanLetter: 'Clean the letter', mendSeal: 'Mend the seal', openWheels: 'The three wheels', carveYear: 'The year on the tomb', wetClay: 'The wet clay', shredded: 'The shredded page', matchPrint: 'Whose thumb', threeMarks: 'Three marks', unwrap: 'The three cloths', wallTalk: 'Knocking in the wall', questions: 'The colonel’s questions', nightTalk: 'Knocking in the dark', fiveLetters: 'Five letters', sugar: 'The sugar machine', tapeOrder: 'The answering machine', untie: 'The string', oldPlan: 'The old plan', listener: 'Who is listening', lastEvening: 'The second cup' };
  for (const [fn, name] of Object.entries(NAMES)) { const f = window[fn]; window[fn] = async (...a) => { const mine = !cur; if (mine) begin(name); let r; try { r = await f(...a); } finally { if (mine) end(r); } return r; }; }
  const BY = { 'One of these is four hundred years old': 'The two ears', 'There is a second skin under the tear': 'The torn page', 'Judith says it’s wrong in three places': 'The lamp and the thumb' };
  const run = runView; runView = v => { if (cur || !v.hints) return run(v); const h = v.hint.split(/[.?!]/)[0]; begin(BY[h] || h.slice(0, 48)); return run(v).then(r => { end(r); return r; }); }; // the rest go by the first words of their instructions
  $('hint').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !cur) return; const t = b.textContent; cur.last = t.slice(0, 30); if (!b.classList.contains('hint')) return; if (t.startsWith('Let')) { cur.adam = 1; note('skipped_puzzle', { seconds: active - cur.t }); } else { cur.hints++; note('hint_used', { hint: +t.match(/\d/)?.[0] || 0, seconds: active - cur.t, stage: String(G.view?.stage?.() ?? '') }); } }, true);
  // ---- the story
  const mark0 = mark; mark = n => { mark0(n); chapter(n); }; const new0 = newGame; newGame = () => { chapter(1); return new0(); };
  const all0 = openAll; openAll = () => { all0(); if ($('chap').open) { me.author = 1; put(); } };
  $('bGoal').addEventListener('click', () => note('asked_what_now', { still_for: still }));
  addEventListener('error', e => note('game_error', { message: String(e.message).slice(0, 200), at: `${String(e.filename).split('/').pop()}:${e.lineno}` })); addEventListener('unhandledrejection', e => note('game_error', { message: String(e.reason).slice(0, 200) }));
  for (const t of ['pointerdown', 'keydown', 'pointermove']) addEventListener(t, () => { touch = Date.now(); if (t === 'pointerdown') taps++; }, { capture: true, passive: true });
  // Only time with somebody there counts. Four minutes in one place with nothing new found or done is being stuck; talk doesn't count.
  const look = (step = 5) => {
    if (document.hidden || S.room === 'title' || Date.now() - touch > 60000) return; active += step; if (S.f.end === 10 && me.top === 10 && !me.fin && !quiet()) { me.fin = 1; put(); note('reached_the_end'); $('bSay').classList.add('fresh'); }
    const now = [S.room, cur?.name, G.view?.stage?.(), Object.keys(S.f).length, S.f.found?.length, S.inv.length].join('|'); if (now !== was) { was = now; still = 0; taps = 0; } else if (G.view || !G.busy) still += step;
    if (still >= 240 && told !== now) { told = now; note('looks_stuck', { still_for: still, taps, hints: cur ? cur.hints : 0 }); }
  }; setInterval(look, 5000);
  document.addEventListener('visibilitychange', () => { if (document.hidden && S.room !== 'title') note('went_away', { still_for: still, hints: cur ? cur.hints : 0, busy: !!G.busy && !G.view }); });

  // ---- the feedback button: always sent when somebody presses Send, whatever they chose about the rest
  const box = $('fb'), text = $('fbText'), say = $('fbNote'), send = $('fbSend'); let kind = '';
  const kinds = [...box.querySelectorAll('[data-k]')], pick = k => { kind = k; for (const b of kinds) b.setAttribute('aria-pressed', b.dataset.k === k); };
  $('bSay').onclick = e => { e.stopPropagation(); say.textContent = ''; send.disabled = false; box.showModal(); }; for (const b of kinds) b.onclick = () => pick(b.dataset.k); $('fbClose').onclick = () => box.close(); box.addEventListener('keydown', e => e.stopPropagation()); // typing here must not walk Adam about
  send.onclick = async () => {
    const t = text.value.trim(); if (!t && !kind) { say.textContent = 'Pick one, or write a line.'; return; } send.disabled = true; say.textContent = 'Sending…';
    const ok = await post('feedback', { ...where(), kind, text: t.slice(0, 2000), hints: cur ? cur.hints : 0 }, quiet() || !me.id ? rnd() : me.id);
    if (ok) { text.value = ''; pick(''); say.textContent = 'Thank you. It’s been sent.'; $('bSay').classList.remove('fresh'); } else { send.disabled = false; say.textContent = to.live ? 'It didn’t go through. Your words are still here, so please try again.' : 'This is a private copy of the game, so nothing was sent.'; }
  };
  const sw = $('watchOff'), show = () => { $('watchText').textContent = me.off || refuses ? 'The beta isn’t noting anything about how you play.' : 'To find where players get stuck, this beta notes anonymously how far you get. No names, no cookies.'; sw.textContent = me.off ? 'Turn on' : 'Turn off'; sw.hidden = !!refuses; };
  sw.onclick = e => { e.stopPropagation(); me = me.off ? { id: '', top: 0, off: 0 } : { id: 'off', top: 0, off: 1 }; put(); show(); }; show();
  const s = load(); note('game_opened', { returning: !!s, saved_chapter: s ? chapterOf(s) : 0 });
  return { to, sent, look, me: () => me };
})();
