/* Shared by the Sklip screen demos (library.html, composer.html): rebuilt from sklip.studio's
   own markup and stylesheet, played by a scripted cursor. Each page sets window.DEMO = { run, reset }. */
(() => {
  // ── Language: follow the portfolio page around the frame (?lang= when opened alone) ──
  const FR = {
    'Composer': 'Compositeur', 'Settings': 'Paramètres',
    'Samples you add play at +50% speed': 'Les samples ajoutés jouent à +50% de vitesse',
    'Search samples…': 'Rechercher des samples…', 'Favorites': 'Favoris', 'All': 'Tous',
    'Export': 'Exporter', 'Shortcuts': 'Raccourcis', 'Search skips…': 'Rechercher un skip…',
    'Add to collection': 'Ajouter à ma collection', 'In your collection': 'Dans ta collection',
    '© 2026 Sklip. All rights reserved.': '© 2026 Sklip. Tous droits réservés.',
    'Legal notice': 'Mentions légales', 'Privacy': 'Confidentialité', 'Terms': 'CGU', 'Manage cookies': 'Gérer les cookies',
    'Every Sklip sample. Listen to them and star your favorites: you\'ll find them in the composer.':
      'Tous les samples de Sklip. Écoute-les, mets tes préférés en favori : tu les retrouves dans le compositeur.',
    'Open the composer': 'Ouvrir le compositeur', 'Filters': 'Filtres',
    'Star a sample to find it here and in the composer.': 'Clique sur l’étoile d’un sample pour le retrouver ici et dans le compositeur.',
  };
  const EN = Object.fromEntries(Object.entries(FR).map(([en, fr]) => [fr, en]));
  let lang = 'en';
  const parentRoot = (() => { try { return window.parent !== window ? window.parent.document.documentElement : null; } catch (e) { return null; } })();
  const pick = () => {
    const q = new URLSearchParams(location.search).get('lang');
    return q === 'fr' || q === 'en' ? q : (parentRoot?.lang === 'fr' ? 'fr' : 'en');
  };
  const tr = s => (lang === 'fr' ? FR[s.trim()] : EN[s.trim()]);
  const translate = (root = document.body) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = walker.nextNode());) {
      const t = n.data.trim(); if (!t) continue;
      const r = tr(t); if (r) n.data = n.data.replace(t, r);
    }
    root.querySelectorAll('input[placeholder]').forEach(i => { const r = tr(i.placeholder); if (r) i.placeholder = r; });
    document.documentElement.lang = lang;
  };
  const setLang = l => { lang = l; translate(); };
  window.t = s => (lang === 'fr' && FR[s]) || s;
  window.translateDemo = translate;
  try { window.parent.addEventListener('langchange', () => setLang(pick())); } catch (e) {}

  // ── Timing: everything waits on the clock, which stops while the frame is off screen ──
  let paused = false, epoch = 0;
  window.setDemoActive = on => { paused = !on; };
  const raf = () => new Promise(r => requestAnimationFrame(r));
  window.wait = async ms => {
    const my = epoch; let left = ms, last = performance.now();
    while (left > 0) { await raf(); if (my !== epoch) throw 'reset'; const now = performance.now(); if (!paused) left -= now - last; last = now; }
  };
  /** Calls f(k) with k from 0 to 1 over ms, eased */
  window.tween = async (ms, f, ease = easeInOut) => {
    const my = epoch; let t = 0, last = performance.now();
    f(0);
    while (t < ms) { await raf(); if (my !== epoch) throw 'reset'; const now = performance.now(); if (!paused) t += now - last; last = now; f(ease(Math.min(1, t / ms))); }
  };
  window.easeInOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  window.easeOut = t => 1 - Math.pow(1 - t, 3);
  window.linear = t => t;
  window.lerp = (a, b, k) => a + (b - a) * k;

  // ── Cursor: a plain arrow that glides to its target and presses ──
  const cur = document.createElement('div');
  cur.className = 'demo-cursor';
  cur.innerHTML = '<svg width="26" height="26" viewBox="0 0 26 26"><path d="M5 3l14.5 10.2-6.3 1 3.6 7.4-2.9 1.4-3.6-7.5L5 20z" fill="#fff" stroke="#100E16" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  const pos = { x: 1100, y: 760 };
  const place = () => { cur.style.transform = `translate(${pos.x}px, ${pos.y}px)`; };
  /** Centre of an element, in page coordinates (the cursor scrolls with the page) */
  window.centerOf = (el, dx = 0, dy = 0) => { const b = el.getBoundingClientRect(); return { x: b.left + b.width / 2 + dx + scrollX, y: b.top + b.height / 2 + dy + scrollY }; };
  window.moveTo = async (p, ms = 700) => { const a = { ...pos }; await tween(ms, k => { pos.x = lerp(a.x, p.x, k); pos.y = lerp(a.y, p.y, k); place(); }); };
  window.cursorAt = p => { pos.x = p.x; pos.y = p.y; place(); };
  window.cursorPos = () => ({ ...pos });
  /** Press: the cursor dips, and the target gives like Sklip's .rd-press buttons */
  window.press = async el => {
    cur.classList.add('down'); el?.classList.add('demo-pressed');
    await wait(110);
    cur.classList.remove('down'); el?.classList.remove('demo-pressed');
  };
  window.hover = (el, on) => el?.classList.toggle('demo-hover', on);

  // ── Loop ──
  const start = async () => {
    for (;;) {
      try { await window.DEMO.run(); } catch (e) { if (e !== 'reset') { console.error(e); return; } }
    }
  };
  addEventListener('DOMContentLoaded', () => {
    document.body.appendChild(cur); place();
    lang = pick(); translate();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { window.DEMO.still?.(); cur.remove(); return; }
    start();
  });
})();
