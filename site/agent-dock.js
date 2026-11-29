// The agent's composer, docked at the bottom of every page: a click grows it into a sheet holding the agent page itself
// (agent.html?embed in an iframe), so the conversation is exactly the one of the agent page
(() => {
  // Where the visitor came from, noted once per tab on the first page they land on (host only, no path), sent with
  // each question so the agent needn't ask, and shown in the private conversations page
  try { if (!sessionStorage.getItem('ot-from')) { const utm = new URLSearchParams(location.search).get('utm_source'); let h = ''; try { h = new URL(document.referrer).hostname.replace(/^www\./, ''); } catch (e) {} sessionStorage.setItem('ot-from', utm ? 'utm:' + utm.toLowerCase().replace(/[^a-z0-9_.-]/g, '').slice(0, 40) : h === location.hostname.replace(/^www\./, '') ? 'site' : h || 'direct'); } } catch (e) {}
  if (/\/agent(\.html)?$/.test(location.pathname)) return;
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = { fr: { ph: 'Une question sur mon parcours ?', open: 'Ouvrir l’agent IA', title: 'Agent IA' }, en: { ph: 'Any question about my work?', open: 'Open the AI agent', title: 'AI agent' } };
  const lang = () => root.lang === 'en' ? 'en' : 'fr';

  document.head.insertAdjacentHTML('beforeend', `<style>
/* The same glass, halo and ring as the agent's composer (agent.html, .compose) */
/* A little narrower than the content column (32px gutters, 16 on phones), so it never lines up with the images and thumbnails */
/* Only as wide as the field and lifted off the bottom edge: Safari on iOS takes a full-width fixed bar glued to the
   bottom for a toolbar, and fills the space under its own floating address bar with a solid colour */
.agd { position: fixed; z-index: 90; left: 50%; bottom: max(22px, env(safe-area-inset-bottom, 0px)); width: min(640px, calc(100% - 96px)); translate: -50% 0; display: flex; pointer-events: none; transition: opacity .18s, translate .18s; }
.agd.away { opacity: 0; translate: -50% 8px; }
/* While the window grows out of it, the field stays on top of it, then fades once the window is open */
.agd.lift { z-index: 1001; }
/* It waits a beat after the page loads, then pops out of its bottom edge with an overshoot, like the agent's bubbles */
/* No fill: an animation still applied after it ends stops the glass from blurring the page behind it */
.agd.later { visibility: hidden; }
.agd.in .agd-field { animation: agd-in .32s cubic-bezier(.2,.9,.3,1.35); }
@keyframes agd-in { from { opacity: 0; transform: translateY(10px) scale(.5); } 40% { opacity: 1; } }
.agd-field { pointer-events: auto; position: relative; isolation: isolate; width: 100%; display: flex; align-items: center; gap: 8px; padding: 5px 5px 5px 17px; border-radius: 26px; border: 1px solid rgba(255,255,255,.85); background: none; cursor: text; text-align: left;
  font: 16px/1.45 var(--sans, "Geist", ui-sans-serif, system-ui, sans-serif); color: var(--fg-3, #5f5f68); -webkit-font-smoothing: antialiased;
  box-shadow: 0 0 0 1px rgba(15,15,18,.08), 0 16px 40px -20px rgba(20,20,40,.3); }
/* More see-through than the agent's composer: the page shows, blurred, through the glass. Opaque enough (72 %) for the
   text to stay readable over a dark image, while keeping the soft look of a placeholder (about 3.3:1 over black) */
.agd-field::before { content: ""; position: absolute; inset: 0; border-radius: inherit; z-index: -1; pointer-events: none; background: rgba(255,255,255,.72); -webkit-backdrop-filter: blur(10px) saturate(1.6); backdrop-filter: blur(10px) saturate(1.6); }
@property --agd-beam { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
@keyframes agd-beam { to { --agd-beam: 360deg; } }
.agd-field::after { content: ""; position: absolute; inset: -65px; padding: 64px; background: conic-gradient(from var(--agd-beam), transparent 0 58%, #7c5cff 70%, #ff5ca8 79%, #ffb547 87%, #4fd1ff 95%, transparent) content-box;
  border-radius: 999px; z-index: -2; pointer-events: none; opacity: .28; filter: blur(22px); animation: agd-beam 5s linear infinite; transition: opacity .3s; }
.agd-field:hover::after, .agd-field:focus-visible::after { opacity: .42; }
/* On hover it swells from its bottom edge, with a slight bounce: it invites the click (pointers only; phones have no hover).
   Not on keyboard focus: closing the sheet hands the focus back to the field, which would leave it swollen */
.agd-field { transform-origin: 50% 100%; transition: transform .3s cubic-bezier(.2,.9,.3,1.5); }
@media (hover: hover) { .agd-field:hover { transform: scale(1.05); } }
.agd-field:focus-visible { outline: none; }
.agd-ring { position: absolute; inset: -1px; border-radius: inherit; pointer-events: none; z-index: 1; opacity: .6; clip-path: inset(50%); transition: opacity .3s;
  background: conic-gradient(from var(--agd-beam), transparent 0 58%, #7c5cff 70%, #ff5ca8 79%, #ffb547 87%, #4fd1ff 95%, transparent); animation: agd-beam 5s linear infinite; }
.agd-field:hover .agd-ring, .agd-field:focus-visible .agd-ring { opacity: .85; }
.agd-ph { flex: 1; min-width: 0; padding: 9px 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.agd-send { flex: none; width: 40px; height: 40px; border-radius: 50%; background: var(--ink, #111113); color: #fff; display: grid; place-items: center; opacity: .25; }
.agd-send svg { width: 18px; height: 18px; }
.agd-space { height: 96px; }
/* Phones: a slimmer field, closer to the bottom edge, so it hides as little of the page as possible */
@media (max-width: 640px) {
  .agd { bottom: max(18px, env(safe-area-inset-bottom, 0px)); width: calc(100% - 88px); }
  .agd-field { padding: 3px 3px 3px 14px; font-size: 15px; }
  .agd-ph { padding: 7px 0; }
  .agd-send { width: 32px; height: 32px; }
  .agd-send svg { width: 15px; height: 15px; }
  .agd-space { height: 72px; }
}
/* The sheet: a floating card, rounded on all four corners, the whole width of the screen less a light margin. Frosted
   glass like the field it grows out of: the page shows through, lightly blurred (the agent page inside is transparent) */
.agd-modal { position: fixed; inset: 0; z-index: 1000; }
.agd-modal[hidden] { display: none; }
.agd-backdrop { position: absolute; inset: 0; background: rgba(15,15,18,.35); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); }
.agd-sheet { position: absolute; left: 50%; translate: -50% 0; width: calc(100% - 24px); top: max(40px, 10svh); bottom: max(12px, env(safe-area-inset-bottom, 0px)); border-radius: 26px; overflow: hidden; background: rgba(241,241,244,.88);  /* --canvas, frosted */ -webkit-backdrop-filter: blur(10px) saturate(1.6); backdrop-filter: blur(10px) saturate(1.6); box-shadow: 0 30px 80px -30px rgba(20,20,40,.45); }
@media (max-width: 640px) { .agd-sheet { width: calc(100% - 16px); top: max(32px, 7svh); bottom: max(8px, env(safe-area-inset-bottom, 0px)); } }
.agd-sheet iframe { display: block; width: 100%; height: 100%; border: 0; opacity: 0; }
@media (prefers-reduced-motion: reduce) { .agd-field::after, .agd-ring, .agd.in .agd-field { animation: none; --agd-beam: 200deg; } .agd-field { transition: none; transform: none !important; } }
</style>`);

  const dock = document.createElement('div');
  dock.className = 'agd no-i18n';
  // The pop plays once per visit: on the next pages the field is simply there
  let seen = false;
  try { seen = sessionStorage.getItem('agent-dock-seen') === '1'; sessionStorage.setItem('agent-dock-seen', '1'); } catch (e) {}
  if (!seen) { dock.classList.add('later'); setTimeout(() => dock.classList.replace('later', 'in'), 2000); }
  dock.innerHTML = `<button class="agd-field" type="button" aria-haspopup="dialog"><i class="agd-ring" aria-hidden="true"></i><span class="agd-ph"></span><span class="agd-send" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></span></button>`;
  const modal = document.createElement('div');
  modal.className = 'agd-modal no-i18n'; modal.hidden = true;
  modal.innerHTML = '<div class="agd-backdrop"></div><div class="agd-sheet" role="dialog" aria-modal="true"></div>';
  const space = document.createElement('div');
  space.className = 'agd-space'; space.setAttribute('aria-hidden', 'true');
  document.body.append(space, dock, modal);
  const field = dock.querySelector('.agd-field'), ring = dock.querySelector('.agd-ring'), ph = dock.querySelector('.agd-ph');
  const backdrop = modal.querySelector('.agd-backdrop'), sheet = modal.querySelector('.agd-sheet');

  const texts = () => { const t = T[lang()]; ph.textContent = t.ph; field.setAttribute('aria-label', t.open); sheet.setAttribute('aria-label', t.title); };
  texts(); addEventListener('langchange', texts);

  // The ring's 1px band, drawn as in agent.html: the rounded outline minus the same outline 1px inside (even-odd)
  const pill = (x, y, w, h, r) => `M${x + r},${y}H${x + w - r}A${r},${r} 0 0 1 ${x + w},${y + r}V${y + h - r}A${r},${r} 0 0 1 ${x + w - r},${y + h}H${x + r}A${r},${r} 0 0 1 ${x},${y + h - r}V${y + r}A${r},${r} 0 0 1 ${x + r},${y}Z`;
  const fitRing = () => {
    const w = field.offsetWidth, h = field.offsetHeight, r = Math.min(26, h / 2);
    if (w && h) ring.style.clipPath = `path(evenodd, '${pill(0, 0, w, h, r)}${pill(1, 1, w - 2, h - 2, r - 1)}')`;
  };
  new ResizeObserver(fitRing).observe(field);

  let frame = null, loaded = false, open = false, anim = [];
  const agent = () => frame?.contentWindow;
  // The agent's composer lands exactly where the field was: same width, same height above the bottom of the screen,
  // the field's slimmer build on phones, and, on screens with a pointer, the 5 % swell the field has under the mouse
  // when it is clicked (agent.html reads these in its embed styles)
  const fit = () => {
    const w = agent();
    if (!loaded || !w) return;
    const root = w.document.documentElement, s = sheet.getBoundingClientRect();
    root.style.setProperty('--dock-w', field.offsetWidth + 'px');
    root.style.setProperty('--dock-b', Math.max(0, parseFloat(getComputedStyle(dock).bottom) - (innerHeight - s.bottom)) + 'px');
    root.classList.toggle('slim', matchMedia('(max-width: 640px)').matches);
    root.classList.toggle('swell', matchMedia('(hover: hover)').matches);
    w.dispatchEvent(new w.Event('sheetfit'));
  };
  addEventListener('resize', fit);
  const sync = () => {
    // The sheet speaks the page's language, and lands in the composer
    const w = agent();
    if (!loaded || !w) return;
    if (w.document.documentElement.lang !== lang()) w.applyLang?.(lang());
    if (open && matchMedia('(hover: hover)').matches) w.document.getElementById('q')?.focus({ preventScroll: true });
  };
  const reveal = () => {
    if (!open || !loaded) return;
    frame.animate([{ opacity: 0 }, { opacity: 1 }], { duration: still ? 0 : 120, easing: 'ease-out', fill: 'forwards' });
    // The page is on screen: its portrait composes itself, then the agent says hello
    agent().dispatchEvent(new (agent().Event)('sheetopen'));
    sync();
  };

  // The sheet grows out of the composer: a clip-path from the composer's outline to the whole sheet
  const from = () => {
    const f = field.getBoundingClientRect(), s = sheet.getBoundingClientRect();
    return `inset(${f.top - s.top}px ${s.right - f.right}px ${s.bottom - f.bottom}px ${f.left - s.left}px round 26px)`;
  };
  const FULL = 'inset(0px 0px 0px 0px round 26px)';

  const show = () => {
    if (open) return;
    open = true;
    anim.forEach(a => a.cancel());
    modal.hidden = false;
    fit();
    root.style.overflow = 'hidden';
    if (!frame) {
      frame = document.createElement('iframe');
      frame.title = T[lang()].title;
      frame.addEventListener('load', () => { loaded = true; fit(); if (!anim.length || anim.every(a => a.playState === 'finished')) reveal(); }, { once: true });
      frame.src = 'agent.html?embed';
      sheet.appendChild(frame);
    }
    dock.classList.add('lift');
    const ms = still ? 0 : 260, ease = 'cubic-bezier(.2,.85,.25,1)';
    anim = [
      sheet.animate([{ clipPath: from(), backgroundColor: 'rgba(255,255,255,.72)' }, { clipPath: FULL, backgroundColor: 'rgba(241,241,244,.88)' }], { duration: ms, easing: ease }),
      backdrop.animate([{ opacity: 0 }, { opacity: 1 }], { duration: still ? 0 : 150, easing: 'ease-out' }),
    ];
    anim[0].finished.then(() => {
      anim = []; reveal();
      dock.classList.add('away');
      setTimeout(() => { if (open) dock.classList.remove('lift'); }, still ? 0 : 200);
    }, () => {});
  };

  const hide = () => {
    if (!open) return;
    open = false;
    anim.forEach(a => a.cancel());
    // Closed before the window finished opening: the field was still on top, it steps back like the rest
    dock.classList.remove('lift'); dock.classList.add('away');
    const ms = still ? 0 : 280, ease = 'cubic-bezier(.5,0,.2,1)';
    const fade = frame.animate([{ opacity: getComputedStyle(frame).opacity }, { opacity: 0 }], { duration: still ? 0 : 90, fill: 'forwards' });
    anim = [
      fade,
      sheet.animate([{ clipPath: FULL, backgroundColor: 'rgba(241,241,244,.88)' }, { clipPath: from(), backgroundColor: 'rgba(255,255,255,.72)' }], { duration: ms, delay: still ? 0 : 40, easing: ease, fill: 'forwards' }),
      backdrop.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, delay: still ? 0 : 40, easing: 'ease-in', fill: 'forwards' }),
    ];
    setTimeout(() => dock.classList.remove('away'), still ? 0 : ms - 80);
    anim[1].finished.then(() => {
      anim.forEach(a => a.cancel()); anim = [];
      modal.hidden = true; root.style.overflow = ''; field.focus({ preventScroll: true });
    }, () => {});
  };

  field.addEventListener('click', show);
  backdrop.addEventListener('click', hide);
  addEventListener('keydown', e => { if (e.key === 'Escape' && open) hide(); });
  addEventListener('message', e => { if (e.origin === location.origin && e.data?.type === 'agent-close') hide(); });
  addEventListener('langchange', () => { if (loaded) sync(); });
})();
