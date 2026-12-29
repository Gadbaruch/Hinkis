// Anonymous counts of what people do on the home page, sent to the same PostHog
// project as the rest of the site. Never what someone types: only that it happened.
// Away from gadbaruch.com nothing is sent; window.homeStats lists it instead.
(function () {
  const live = location.hostname === 'gadbaruch.com', log = window.homeStats = [];
  const done = new Set();
  function send(name, props = {}, once = '') {
    if (once && done.has(once)) return;      // once per visit to the page
    done.add(once);
    log.push([name, props]);
    if (live) try { window.posthog.capture(name, props); } catch {}
  }
  const on = (sel, type, fn) => document.querySelector(sel)?.addEventListener(type, fn);
  // Not the title's own text: stretched lettering keeps a second copy of it.
  const rowOf = el => el.closest('.job').querySelector('.slides').getAttribute('aria-label');

  // ── The name and the face ──────────────────────────────────
  document.addEventListener('gad:play', e => send('home_name_played', { how: e.detail }, 'name'));
  // A press on the stop button counts for nothing.
  on('#play-toggle', 'click', e => { if (e.currentTarget.getAttribute('aria-pressed') === 'true') send('home_loop_started', {}, 'loop'); });
  on('#face', 'click', () => send('home_face_shuffled', {}, 'face'));

  // ── The rows ───────────────────────────────────────────────
  document.addEventListener('gad:row', e => {
    const row = rowOf(e.detail);
    send('home_row_opened', { row }, 'row ' + row);
  });
  on('#work', 'click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    if (a.closest('.slide-all')) return send('home_see_all_clicked', { row: rowOf(a) });
    if (a.matches('.job-site')) return send('home_site_clicked', { site: a.pathname.split('/').filter(Boolean).pop() });
    const s = a.closest('.slide');
    if (s) send('home_project_clicked', {
      row: rowOf(a), project: s.querySelector('h4').textContent.trim(),
      link: a.classList.contains('slide-media') ? 'picture' : a.textContent.trim(),
    });
  });

  // ── Contact ────────────────────────────────────────────────
  on('#contact', 'click', e => { if (e.target.closest('a[href^="mailto:"]')) send('home_contact', { how: 'email link' }); });
  on('#contact-form', 'submit', () => send('home_contact', { how: 'form' }));
})();
