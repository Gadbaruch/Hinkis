/* TEN · Studio — the LOOKS. Each one is a value per role; the roles are explained
   at the top of ui/studio.css, and no other file names a surface colour.

   To add one: copy a line of LOOKS. s is the plastic in nine steps, dark side to
   light side (what is pressed is lighter than the body, in a light look too);
   t is what is written, strong to faint. The screens (well) stay dark in every
   look: the notes are light on a screen, and that is what makes a hue readable.
   The choice itself is the engine's (CFG.look, setLook), so it is saved with the
   other settings and the arrows walk it on the Settings page. */
(() => {
'use strict';
const ST = window.STUDIO, doc = document.documentElement;
const POP = { 1: '#FF7A6B', 2: '#FFB547', 3: '#C7F25A', 4: '#5CF0B5', 5: '#4FD8F0', 6: '#6C9BFF', 7: '#A88BFF', 8: '#F27BD8', 9: '#E8D5A8' };
const LOOKS = [
  { id: 'plum', name: 'Plum', say: 'the plastic box',
    s: '#302C45 #332F49 #3A3553 #413B5D #484167 #4F4871 #5A527E #6B6292 #8077A8', t: '#F7F4FF #E3DEF2 #CFC9E4 #BDB6D8 #A79FC6 #8F86B3',
    hi: '#FFFFFF', p0: '#2C2740', well: '#211D33', tray: '#262239', lip: '#1F1B31', sh: '#1B1730',
    key: '#EFE6DA #2E2640 #6B5F78', home: '#FFC062 #3A2208 #5E3B10', press: '#FF7A6B', dice: '#5A469E #6B55B8 #E2D8FF',
    sigt: '#8CF0D2', redt: '#FFA9A1', logo: '#FF7A6B #C9483F #FFB547 #5CF0B5', knob: '#8C82B8 #645B8B #443D62', font: 'Fredoka', r: 0.16 },
  { id: 'night', name: 'Night', say: 'dark and quiet',
    s: '#07080B #0C0E12 #101318 #161A21 #1C212A #232934 #2D3442 #3A4355 #566178', t: '#F0F2F7 #D5DAE5 #BAC1D0 #A0A8BA #8B94A8 #6F788C',
    hi: '#FFFFFF', p0: '#0D0F14', well: '#05060A', tray: '#080A0E', lip: '#000000', sh: '#000000',
    key: '#1D2731 #D9F2FA #87AAB8', home: '#1C5362 #EFFBFF #A9DCE8', press: '#4FD8F0', dice: '#3B2E68 #4C3B86 #D9CCFF',
    sigt: '#8CF0D2', redt: '#FF9A90', logo: '#F0F2F7 #566178 #3A4355 #232934', knob: '#4A5468 #2D3442 #161A21', font: 'Inter', r: 0.16 },
  { id: 'bone', name: 'Bone', say: 'light, with dark screens',
    s: '#C4BBAA #CBC2B2 #D6CEBF #DFD8CA #E5DFD3 #ECE7DD #F4F0E8 #FCFAF6 #A89E8B', t: '#231F1A #37322B #464037 #504A40 #595246 #6E6657',
    hi: '#1F1B17', p0: '#F2EDE3', well: '#23211F', tray: '#BDB4A3', lip: '#9C927F', sh: '#6B604C',
    key: '#FBF9F5 #2A2620 #70685A', home: '#F2703A #2B0F04 #3F1705', press: '#FFC23D', dice: '#5B4BA8 #6D5CBF #4A3A93',
    sigt: '#0B6349', redt: '#A6261B', logo: '#F2703A #B0461B #FFC23D #3DA58A', knob: '#FFFFFF #E4DED2 #B5AB99', font: 'Inter', r: 0.14,
    hue: { 1: '#F4583F', 2: '#F59A1B', 3: '#93C01F', 4: '#1FB582', 5: '#18A9CC', 6: '#4A7BF0', 7: '#8A63EE', 8: '#E04FB4', 9: '#B8935A', 0: '#F3EFE7' } },
  { id: 'tape', name: 'Tape', say: 'a brown 70s studio',
    s: '#33241B #3B2A20 #453226 #503B2D #5B4434 #674E3C #785C47 #8D6E56 #A98A70', t: '#FFF3DF #F2E1C6 #E4D0B2 #D6BF9F #C6AD8C #A68D6E',
    hi: '#FFF8EA', p0: '#33231A', well: '#1C130E', tray: '#291C14', lip: '#1C120C', sh: '#140B06',
    key: '#F3E2C0 #33221A #77604A', home: '#EC7A35 #2B1004 #3F1805', press: '#F6C544', dice: '#7A3F6E #914D84 #F6D3EA',
    sigt: '#F6C544', redt: '#FFAE9A', logo: '#F6C544 #EC7A35 #D2452E #7A2F2A', knob: '#B08A68 #7A5A43 #46311F', font: 'Righteous', r: 0.12,
    hue: { 1: '#F2664A', 2: '#F6A93B', 3: '#D3CC52', 4: '#7CC795', 5: '#5CC0B8', 6: '#7FA8DC', 7: '#BC97DA', 8: '#EC86A8', 9: '#EBD7AE' } },
  { id: 'gum', name: 'Bubblegum', say: 'light, round and sweet',
    s: '#EFAFCB #F2B9D2 #F6C6DB #F9D3E4 #FBDDEA #FDE7F1 #FFF1F7 #FFFFFF #D486AC', t: '#3A1238 #4C1F4A #5C2E59 #683865 #73426F #8E5F88',
    hi: '#341031', p0: '#FFF3F8', well: '#341748', tray: '#E9A0C1', lip: '#C9749D', sh: '#8E3A6C',
    key: '#FFFFFF #3A1238 #85577E', home: '#7FE6D4 #0C3A34 #1B5A50', press: '#FFD84D', dice: '#7A4BD0 #8D5EE2 #5B2FB0',
    sigt: '#0A5E50', redt: '#B01745', logo: '#FF4F9A #C72A70 #FFD84D #7FE6D4', knob: '#FFFFFF #FFC3DC #E88BB4', font: 'Fredoka', r: 0.34,
    hue: { 1: '#FF5F6D', 2: '#FF9D2E', 3: '#A9CF1C', 4: '#22C793', 5: '#22B8E0', 6: '#5B86FF', 7: '#9A6BFF', 8: '#FF52B8', 9: '#D3A25C', 0: '#FFF3F8' } },
  { id: 'arcade', name: 'Arcade', say: 'neon, flat and square', flat: 1,
    s: '#05030F #090619 #0D0922 #130E2E #1A143B #221B4A #2E2561 #40347F #6352B5', t: '#F2EFFF #D8D2F7 #C0B8EA #A9A0D9 #968CCB #7A70B0',
    hi: '#FFFFFF', p0: '#0B0720', well: '#020108', tray: '#070414', lip: '#000000', sh: '#000000',
    key: '#16103A #35F0FF #9BA6E8', home: '#4B1150 #FF8DEB #E9A9E0', press: '#EAFF3B', dice: '#4A22A8 #5F30CC #D9C8FF',
    sigt: '#2BFF9A', redt: '#FF8CA8', logo: '#EAFF3B #FF4FD8 #35F0FF #4B7BFF', knob: '#2E2561 #1A143B #0D0922', font: 'Chakra Petch', r: 0.05,
    hue: { 1: '#FF4D74', 2: '#FFA51F', 3: '#E6FF3B', 4: '#2BFF9A', 5: '#19E3FF', 6: '#5F8BFF', 7: '#B06CFF', 8: '#FF4FD8', 9: '#FFE3A0' } },
];
ST.looks = LOOKS;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const lum = h => { const c = rgb(h).map(v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const C = ST.C, HUE = ST.HUE;
ST.look = null;
ST.setLook = id => {
  const k = LOOKS.find(x => x.id === id) || LOOKS[0]; if (ST.look === k) return; ST.look = k;
  const set = (n, v) => doc.style.setProperty('--' + n, v), sp = v => v.split(' ');
  sp(k.s).forEach((v, i) => set('s' + i, v));
  sp(k.t).forEach((v, i) => set(i ? 't' + (i + 1) : 'ink', v));
  for (const n of ['hi', 'p0', 'well', 'tray', 'lip', 'sh', 'press', 'sigt', 'redt']) set(n, k[n]);
  const K = sp(k.key), M = sp(k.home), D = sp(k.dice), N = sp(k.logo);
  set('key', K[0]); set('keyt', K[1]); set('keyt2', K[2]); set('home', M[0]); set('homet', M[1]); set('homet2', M[2]);
  set('dice', D[0]); set('dice2', D[1]); set('dicet', D[2]); N.forEach((v, i) => set('n' + (i + 1), v));
  set('kh', lum(K[0]) > 0.3 ? '#FFFFFFB0' : '#FFFFFF22');      // the lit edge of a note key
  set('on', '#1B1730'); set('lit', '#F7F4FF'); set('dt', '#E6DEFF'); set('rk', k.r);
  set('fun', "'" + k.font + "',Inter,system-ui,sans-serif");
  /* the canvas: w* is inside a screen, the rest is on the plastic */
  const light = lum(sp(k.s)[2]) > 0.3; C.light = light;
  const tint = mix('#B9A8FF', k.knob.split(' ')[1], 0.35);
  C.w1 = mix(k.well, tint, 0.09); C.w2 = mix(k.well, tint, 0.28); C.wl = mix(k.well, tint, 0.24); C.wt = mix(k.well, '#FFFFFF', 0.55); C.well = k.well;
  C.tr = light ? sp(k.s)[0] : mix(k.well, sp(k.s)[6], 0.45); C.tk = sp(k.t)[light ? 1 : 0]; C.ring = sp(k.t)[5]; C.rt = light ? C.tr : sp(k.s)[0] < '#100000' ? sp(k.s)[6] : C.tr; C.knob = sp(k.knob); C.kp = lum(C.knob[1]) > 0.3 ? '#231F1A' : '#FFFFFF'; C.sh = k.sh;
  /* the channel colours change under whoever already holds one */
  const was = { ...HUE }; Object.assign(HUE, POP, { 0: '#F7F4FF' }, k.hue || {});
  for (const el of document.querySelectorAll('[style*="--hue"]')) { const v = el.style.getPropertyValue('--hue').trim().toUpperCase(); for (const i in was) if (was[i].toUpperCase() === v) { el.style.setProperty('--hue', HUE[i]); break; } }
  doc.style.background = sp(k.s)[2]; doc.dataset.look = k.id; doc.classList.toggle('lk-light', light); doc.classList.toggle('lk-flat', !!k.flat);
  try { localStorage.setItem('ten-look-bg', sp(k.s)[2]); } catch (_) {}          // so the next load opens on this colour, not on another look's
  ST.relook && ST.relook(); ST.moved();
};
ST.texts.unshift(() => { const id = CFG.look || 'plum'; if (!ST.look || ST.look.id !== id) ST.setLook(id); });
ST.setLook(CFG.look);

/* a look as a thing to pick: the box itself, small, in its own colours */
ST.lookPics = () => LOOKS.map(k => {
  const s = k.s.split(' '), h = { ...POP, ...(k.hue || {}) }, r = Math.max(1, k.r * 14), key = k.key.split(' ')[0], home = k.home.split(' ')[0];
  return `<button type="button" class="lk" data-look="${k.id}" aria-label="${k.name}: ${k.say}"><svg viewBox="0 0 120 66" aria-hidden="true"><rect width="120" height="66" rx="${4 + r}" fill="${s[2]}"/>`
    + [1, 2, 3, 4, 5, 7, 8].map((c, i) => `<rect x="${7 + i * 15.4}" y="7" width="13" height="23" rx="2" fill="${k.well}"/><rect x="${9.5 + i * 15.4}" y="${10 + (i * 7) % 13}" width="8" height="4" rx="1" fill="${h[c]}"/>`).join('')
    + [0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${7 + i * 15.4}" y="37" width="13" height="10" rx="${r}" fill="${k.lip}"/><rect x="${7 + i * 15.4}" y="36" width="13" height="9.5" rx="${r}" fill="${i % 4 ? key : home}"/>`).join('')
    + `<rect x="7" y="51.5" width="28" height="8.5" rx="${r}" fill="${h[1]}"/><rect x="37.8" y="51.5" width="59" height="8.5" rx="${r}" fill="${s[6]}"/><rect x="99.4" y="51.5" width="13" height="8.5" rx="${r}" fill="${k.dice.split(' ')[0]}"/></svg><b>${k.name}</b></button>`;
}).join('');
})();
