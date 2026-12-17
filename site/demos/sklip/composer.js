/* Sklip composer demo: add four samples from the library, stretch one on the wheel (its
   neighbours slide along), play the loop, then keep it in the collection. The wheel and the
   timeline are drawn with the same geometry and drawing code as sklip.studio
   (lib/vinylGeometry.ts, components/VinylDisk.tsx, lib/drawTimeline.ts). */
(() => {
  const LOOP = 1800, BPM = 400 / 3, CENTER = 300, RADIUS = 250, INNER = 96, MID = (RADIUS + INNER) / 2;
  const WAVE_MAX = (RADIUS - INNER) / 2 - 8, WAVE_STEP_DEG = .9, CORNER = 6, WAVE_INK = 'rgba(16,14,22,.88)';
  const P = window.SKLIP_PEAKS;
  const KEYS = { lets: 'v1-p1-homme-rauque', go: 'v1-w2-homme-clair', laser: 'fx_synth_laser_down', snare: 'drum_synth_snare' };

  // ── Geometry (lib/vinylGeometry.ts) ──
  const polar = (r, a) => { const rad = (a - 90) * Math.PI / 180; return { x: Math.round((CENTER + r * Math.cos(rad)) * 100) / 100, y: Math.round((CENTER + r * Math.sin(rad)) * 100) / 100 }; };
  const msToAngle = ms => (LOOP - ms) / LOOP * 360;
  const arcPath = (s, e, oR, iR) => { const a = polar(oR, s), b = polar(oR, e), c = polar(iR, e), d = polar(iR, s), lg = e - s > 180 ? 1 : 0; return `M ${a.x} ${a.y} A ${oR} ${oR} 0 ${lg} 1 ${b.x} ${b.y} L ${c.x} ${c.y} A ${iR} ${iR} 0 ${lg} 0 ${d.x} ${d.y} Z`; };
  const wedge = (a0, a1, oR, iR, cr) => {
    const RAD = Math.PI / 180, span = a1 - a0, cr2 = Math.min(cr, (oR - iR) / 2 - .5);
    const rO = Math.min(cr2 / oR / RAD, span / 2 - .4), rI = Math.min(cr2 / iR / RAD, span / 2 - .4);
    const p1 = polar(oR, a0 + rO), p2 = polar(oR, a1 - rO), cO1 = polar(oR, a1), p3 = polar(oR - cr2, a1), p4 = polar(iR + cr2, a1), cI1 = polar(iR, a1);
    const p5 = polar(iR, a1 - rI), p6 = polar(iR, a0 + rI), cI0 = polar(iR, a0), p7 = polar(iR + cr2, a0), p8 = polar(oR - cr2, a0), cO0 = polar(oR, a0);
    const lgO = span - 2 * rO > 180 ? 1 : 0, lgI = span - 2 * rI > 180 ? 1 : 0;
    return `M ${p1.x} ${p1.y} A ${oR} ${oR} 0 ${lgO} 1 ${p2.x} ${p2.y} Q ${cO1.x} ${cO1.y} ${p3.x} ${p3.y} L ${p4.x} ${p4.y} Q ${cI1.x} ${cI1.y} ${p5.x} ${p5.y} A ${iR} ${iR} 0 ${lgI} 0 ${p6.x} ${p6.y} Q ${cI0.x} ${cI0.y} ${p7.x} ${p7.y} L ${p8.x} ${p8.y} Q ${cO0.x} ${cO0.y} ${p1.x} ${p1.y} Z`;
  };
  const peakIn = (pk, t0, t1) => { const s = Math.max(0, Math.floor(t0 * pk.length)), e = Math.min(pk.length, Math.max(s + 1, Math.ceil(t1 * pk.length))); let m = 0; for (let i = s; i < e; i++) if (pk[i] > m) m = pk[i]; return m; };

  // ── State ──
  let placed = [], selected = null, playing = false, playMs = 0, rotation = 0, uid = 0;
  const used = () => placed.reduce((m, p) => Math.max(m, p.start + p.dur), 0);
  const reflow = () => { let t = 0; for (const p of placed) { p.start = t; t += p.dur; } };

  // ── Library rows ("All", newest first): the four demo samples among real Words rows ──
  const REAL = [
    ['Jump 1', 390, 23.58, '3.2 5.2 12.8 12 8.8 2 2 2'], ['Dope 8', 194, 17.76, '3.2 10.4 9.2 8.8 8 2'],
    ['Gold 5', 485, 26.39, '8 12.8 12.4 10.4 6.4 4 2 4 2'], ['Now 1', 476, 26.13, '3.2 9.6 13.2 14 13.2 11.2 9.6 2 2'],
    ['Now 7', 463, 25.74, '2 5.6 10.8 14 12 9.6 2.4 2 2'], ['Two 4', 443, 25.15, '2.8 14 10.4 10.8 11.2 6.4 3.2 2'],
    ['Three 5', 544, 28.15, '2.8 10.8 10.4 11.2 10.4 8.4 8.8 9.6 2'], ['Fire 1', 453, 25.45, '12 8 10 11.2 11.6 7.6 2.4 2'],
    ['Heat 7', 452, 25.42, '3.2 12.8 9.2 2 2 2 4.8 2'], ['Mix 4', 461, 25.68, '8 11.2 12.8 14 3.6 4 3.2 3.2 2'],
  ].map(([n, d, w, h]) => ({ name: n, dur: d, w, h: h.split(' ').map(Number), color: '#3DD68C', isNew: true }));
  // Mini waveform of a demo sample (components/MiniWaveform.tsx), from sklip.studio's /samples/peaks.json
  const MINI = {
    [KEYS.lets]: '9fzusxo31134200duwxplrqplkmkid53', [KEYS.go]: '8dptwztqpqnonmmlponkghfefe975321',
    [KEYS.laser]: 'zywutrqonlkjhgfedba9877654332110', [KEYS.snare]: 'zrxspjijfedca9876544332211110000',
  };
  const mini = key => {
    const s = P[key], pk = [...MINI[key]].map(d => parseInt(d, 36) / 35);
    const W = 12 + Math.min(s.durationMs, 1752) / 1752 * 52, n = Math.max(4, Math.round(W / 3));
    const h = Array.from({ length: n }, (_, i) => { const t = n === 1 ? 0 : i / (n - 1); return Math.max(1, pk[Math.floor(t * (pk.length - 1))] * 7) * 2; });
    return { name: s.name, dur: s.durationMs, w: W, h, color: s.color, key, isNew: s.category === 'Words' };
  };
  const ROWS = [mini(KEYS.go), mini(KEYS.lets), REAL[0], mini(KEYS.laser), REAL[1], mini(KEYS.snare), ...REAL.slice(2)];
  const rowsEl = document.getElementById('rows');
  rowsEl.innerHTML = ROWS.map(r => {
    const n = r.h.length, bw = Math.max(1, r.w / n - 1.5);
    const bars = r.h.map((h, i) => `<rect x="${(i * r.w / n).toFixed(2)}" y="${(8 - h / 2).toFixed(2)}" width="${bw.toFixed(2)}" height="${h.toFixed(2)}" rx="${(bw / 2).toFixed(2)}" fill="${r.color}" opacity="0.85"></rect>`).join('');
    return `<div class="lib-row group flex items-center gap-2.5 px-3 py-2 rounded-2xl transition-colors"><div class="relative shrink-0"><span class="w-[30px] h-[30px] rounded-full shrink-0 flex items-center justify-center transition-colors border-[2.5px] border-rd-label"><svg width="9" height="10" viewBox="0 0 10 10" fill="var(--rd-label)"><polygon points="2,0 10,5 2,10"></polygon></svg></span>`
      + (r.isNew ? '<span class="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-1 rounded-full bg-rd-mint text-rd-bg text-[8px] font-bold tracking-[.5px] leading-[11px] ring-2 ring-rd-card">NEW</span>' : '')
      + `</div><div class="relative flex-1 min-w-0"><div class="fit transition-opacity"><div class="text-sm font-medium text-rd-text truncate">${r.name}</div><div class="flex items-center gap-2 mt-0.5"><svg width="${r.w.toFixed(2)}" height="16" class="shrink-0" aria-hidden="true">${bars}</svg><span class="text-[11px] text-rd-label font-outfit">${r.dur}ms</span></div></div></div>`
      + '<span class="add-btn w-[26px] h-[26px] rounded-full shrink-0 flex items-center justify-center text-lg font-semibold leading-none bg-rd-card-2 text-rd-text-2">+</span></div>';
  }).join('');
  const rowEls = [...rowsEl.children];
  const rowOf = key => rowEls[ROWS.findIndex(r => r.key === key)];

  // ── Wheel (components/VinylDisk.tsx) ──
  const disc = document.getElementById('disc');
  const waveLines = (s, e, pk) => {
    const span = e - s; if (span < 2) return '';
    const steps = Math.max(8, Math.floor(span / WAVE_STEP_DEG)); let d = '';
    for (let i = 0; i < steps; i++) {
      const a = s + (i + .5) / steps * span, amp = Math.max(1, peakIn(pk, 1 - (i + 1) / steps, 1 - i / steps) * WAVE_MAX);
      const p = polar(MID - amp, a), q = polar(MID + amp, a); d += `M ${p.x} ${p.y} L ${q.x} ${q.y} `;
    }
    return d;
  };
  const drawDisc = () => {
    let defs = '', body = `<circle cx="300" cy="300" r="${RADIUS}" fill="#0C0A12"></circle>`;
    for (const p of placed) {
      const s = P[p.key], a0 = msToAngle(p.start + p.dur), a1 = msToAngle(p.start); if (a1 <= a0) continue;
      const path = wedge(a0, a1, RADIUS, INNER, CORNER), sel = selected === p.id;
      defs += `<clipPath id="c${p.id}"><path d="${path}"></path></clipPath>`;
      body += `<g><path d="${path}" fill="${s.color}" fill-opacity="0.97" stroke="${sel ? '#fff' : 'none'}" stroke-width="${sel ? 4 : 0}" stroke-linejoin="round"></path>`
        + `<path d="${waveLines(a0, a1, s.peaks)}" fill="none" stroke="${WAVE_INK}" stroke-width="1.6" clip-path="url(#c${p.id})"></path></g>`;
    }
    const end = used();
    if (end < LOOP) body += `<path d="${arcPath(0, msToAngle(end), RADIUS, INNER)}" fill="#191622"></path>`;
    body += `<circle cx="300" cy="300" r="${INNER}" fill="#0C0A12"></circle><circle cx="300" cy="300" r="${INNER - 1}" fill="none" stroke="rgba(255,255,255,.06)"></circle><circle cx="300" cy="300" r="6" fill="#000"></circle>`;
    const o = polar(INNER - 8, msToAngle(0)), i0 = polar(24, msToAngle(0));
    body += `<line x1="${o.x}" y1="${o.y}" x2="${i0.x}" y2="${i0.y}" stroke="#fff" stroke-width="4" stroke-linecap="round"></line>`;
    body += [128, 168, 208, 240].map(r => `<circle cx="300" cy="300" r="${r}" fill="none" stroke="rgba(255,255,255,.05)"></circle>`).join('');
    const half = 60000 / BPM / 2, n = Math.round(LOOP / half);
    for (let i = 0; i < n; i++) {
      const a = msToAngle(i * half), beat = i % 2 === 0, p = polar(beat ? INNER - 6 : INNER + 2, a), q = polar(beat ? RADIUS + 8 : RADIUS - 2, a);
      body += `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}" stroke="${beat ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.15)'}" stroke-width="${beat ? 2 : 1}"></line>`;
    }
    const sp = placed.find(p => p.id === selected);
    if (sp) {
      const st = polar(MID, msToAngle(sp.start)), en = polar(MID, msToAngle(sp.start + sp.dur)), c = '#100E16';
      body += `<circle cx="${st.x}" cy="${st.y}" r="12" fill="#fff" stroke="${c}" stroke-width="1.5"></circle><g transform="translate(${st.x}, ${st.y})" stroke="${c}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" fill="none"><line x1="-7" y1="0" x2="7" y2="0"></line><line x1="0" y1="-7" x2="0" y2="7"></line><polyline points="-4,3 -7,0 -4,-3"></polyline><polyline points="4,3 7,0 4,-3"></polyline><polyline points="-3,-4 0,-7 3,-4"></polyline><polyline points="-3,4 0,7 3,4"></polyline></g>`
        + `<circle cx="${en.x}" cy="${en.y}" r="12" fill="${P[sp.key].color}" stroke="#fff" stroke-width="1.5"></circle><text x="${en.x}" y="${en.y + 1}" text-anchor="middle" dominant-baseline="central" fill="#fff" font-size="16" font-weight="bold" font-family="Outfit, sans-serif">+/−</text>`;
    }
    disc.innerHTML = `<defs>${defs}</defs>${body}`;
    disc.style.transform = `rotate(${rotation}deg)`;
  };
  /** A point of the wheel (composition space) in page pixels, through the 22° tilt and the playback turn */
  const discPoint = (r, ms) => {
    const b = disc.getBoundingClientRect(), k = disc.clientWidth / 600, p = polar(r, msToAngle(ms) + 22 + rotation);
    return { x: b.left + b.width / 2 + (p.x - CENTER) * k, y: b.top + b.height / 2 + (p.y - CENTER) * k };
  };

  // ── Timeline (lib/drawTimeline.ts, components/Waveform.tsx) ──
  const tl = document.getElementById('tl');
  const drawTimeline = () => {
    const ctx = tl.getContext('2d'), dpr = window.devicePixelRatio || 1, rect = tl.getBoundingClientRect();
    tl.width = rect.width * dpr; tl.height = rect.height * dpr; ctx.scale(dpr, dpr);
    const w = rect.width, h = rect.height, top = 4, bh = h - 8, mid = top + bh / 2;
    const half = 60000 / BPM / 2;
    for (let i = 0; i <= Math.floor(LOOP / half); i++) {
      const x = i * half / LOOP * w, beat = i % 2 === 0;
      ctx.strokeStyle = beat ? '#3E384F' : '#2A2536'; ctx.lineWidth = beat ? 1.4 : .7;
      ctx.beginPath(); ctx.moveTo(x, beat ? 0 : top); ctx.lineTo(x, beat ? h : h - top); ctx.stroke();
    }
    for (const p of placed) {
      const s = P[p.key], x = p.start / LOOP * w, bw = p.dur / LOOP * w, cr = Math.max(0, Math.min(6, bw / 2 - 1));
      ctx.beginPath(); ctx.roundRect(x, top, bw, bh, cr); ctx.fillStyle = s.color; ctx.globalAlpha = .96; ctx.fill(); ctx.globalAlpha = 1;
      const inner = bw - 10, n = Math.max(1, Math.floor(inner / 2)), stepX = inner / n;
      ctx.fillStyle = WAVE_INK;
      for (let k = 0; k < n; k++) { const amp = Math.max(1, peakIn(s.peaks, k / n, (k + 1) / n) * (bh / 2 - 6)); ctx.fillRect(x + 5 + k * stepX, mid - amp, 1.3, amp * 2); }
      if (bw > 30) { ctx.fillStyle = '#fff'; ctx.font = '600 10px Outfit, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(s.name, x + cr * .7 + 6, top + 14); }
      if (p.id === selected) {
        ctx.beginPath(); ctx.roundRect(x + 1.6, top + 1.6, bw - 3.2, bh - 3.2, Math.max(2, cr - 1.6)); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.stroke();
        const lx = x + 1, rx = x + bw - 1, y = h / 2;
        ctx.beginPath(); ctx.arc(lx, y, 8, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = '#100E16'; ctx.lineWidth = .75; ctx.stroke();
        ctx.lineWidth = 1; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
        const as = 4, at = 1.8;
        ctx.moveTo(lx - as, y); ctx.lineTo(lx + as, y); ctx.moveTo(lx, y - as); ctx.lineTo(lx, y + as);
        ctx.moveTo(lx - as + at, y - at); ctx.lineTo(lx - as, y); ctx.lineTo(lx - as + at, y + at);
        ctx.moveTo(lx + as - at, y - at); ctx.lineTo(lx + as, y); ctx.lineTo(lx + as - at, y + at);
        ctx.moveTo(lx - at, y - as + at); ctx.lineTo(lx, y - as); ctx.lineTo(lx + at, y - as + at);
        ctx.moveTo(lx - at, y + as - at); ctx.lineTo(lx, y + as); ctx.lineTo(lx + at, y + as - at); ctx.stroke();
        ctx.beginPath(); ctx.arc(rx, y, 8, 0, Math.PI * 2); ctx.fillStyle = s.color; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = .75; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 9px Outfit, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('+/−', rx, y + .5);
      } else {
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        for (let dy = h * .25; dy < h * .75; dy += 6) ctx.fillRect(x + 2, dy, 2, 2);
      }
    }
    if (playing || playMs > 0) {
      const x = playMs / LOOP * w;
      ctx.strokeStyle = '#FF5470'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x, 2); ctx.lineTo(x, h - 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, 5, 5, 0, Math.PI * 2); ctx.fillStyle = '#FF5470'; ctx.fill();
    }
  };

  // ── Toolbar, library rows and the collection button follow the state ──
  const $ = id => document.getElementById(id);
  const ICON_PLAY = '<svg width="14" height="14" viewBox="0 0 16 16" fill="white"><polygon points="4,2 14,8 4,14"></polygon></svg>';
  const ICON_PAUSE = '<svg width="14" height="14" viewBox="0 0 16 16" fill="white"><rect x="3" y="2" width="3.5" height="12" rx="1"></rect><rect x="9.5" y="2" width="3.5" height="12" rx="1"></rect></svg>';
  const clock = ms => `0:${String(Math.floor(ms / 1000)).padStart(2, '0')}.${String(Math.floor(ms % 1000 / 10)).padStart(2, '0')}`;
  let addState = '';
  const setAdd = st => {
    if (st === addState) return; addState = st;
    const saved = st === 'saved', b = $('add');
    b.className = 'rd-press w-full px-4 flex items-center justify-center gap-2 h-10 rounded-full text-sm font-semibold font-outfit whitespace-nowrap '
      + (saved ? 'bg-rd-card-2 text-rd-pink' : 'bg-rd-pink text-white' + (st === 'empty' ? ' opacity-30' : ''));
    b.innerHTML = `<span class="relative flex shrink-0"><svg${saved ? ' class="rd-heart-pop"' : ''} width="15" height="15" viewBox="0 0 16 16" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M8 13.5S2 10 2 5.75A3.25 3.25 0 0 1 8 4a3.25 3.25 0 0 1 6 1.75C14 10 8 13.5 8 13.5Z"></path></svg>${saved ? '<span class="rd-heart-burst"></span>' : ''}</span><span class="truncate">${t(saved ? 'In your collection' : 'Add to collection')}</span>`;
  };
  const sync = () => {
    const empty = placed.length === 0, free = LOOP - used();
    $('play').style.opacity = empty ? .3 : 1;
    $('play').innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
    $('stop').style.opacity = playing || playMs > 0 ? 1 : .3;
    $('export').style.opacity = empty ? .3 : 1;
    $('fill').style.opacity = free < 60 ? .3 : 1;
    $('time').textContent = clock(playMs);
    ROWS.forEach((r, i) => {
      const fits = r.dur <= free, el = rowEls[i];
      el.querySelector('.fit').classList.toggle('opacity-40', !fits);
      el.querySelector('.add-btn').classList.toggle('opacity-30', !fits);
    });
    if (addState !== 'saved') setAdd(empty ? 'empty' : 'ready');
    drawDisc(); drawTimeline();
  };

  // ── The skip once kept: a card at the top of the collection, its wheel drawn like the others ──
  const card = () => {
    const wedges = placed.map(p => `<path d="${wedge(msToAngle(p.start + p.dur), msToAngle(p.start), RADIUS, INNER, 7)}" fill="${P[p.key].color}" fill-opacity="0.97"></path>`).join('');
    const li = document.createElement('li');
    li.className = 'relative pb-1.5 select-none';
    li.innerHTML = `<div class="group relative flex items-center gap-3 px-3 py-2 rounded-2xl transition-colors bg-rd-card-2 ring-1 ring-inset ring-rd-pink/60"><div class="relative w-11 h-11 shrink-0"><div class="relative w-full h-full" style="transform: rotate(22deg);"><svg viewBox="0 0 600 600" class="w-full h-full"><circle cx="300" cy="300" r="250" fill="#0C0A12"></circle>${wedges}`
      + [128, 168, 208, 240].map(r => `<circle cx="300" cy="300" r="${r}" fill="none" stroke="rgba(255,255,255,.05)"></circle>`).join('')
      + `<circle cx="300" cy="300" r="96" fill="#0C0A12"></circle><circle cx="300" cy="300" r="95" fill="none" stroke="rgba(255,255,255,.06)"></circle><circle cx="300" cy="300" r="6" fill="#000"></circle></svg></div></div><div class="flex-1 min-w-0"><h3 class="text-[13px] font-semibold text-rd-text truncate">Loop1</h3><p class="text-[11px] text-rd-label truncate">4 slices · 133 BPM · ${placed.length} samples</p></div></div>`;
    li.dataset.demo = '1';
    return li;
  };
  const keep = async animate => {
    setAdd('saved');
    const li = card(), list = $('clist');
    if (animate) { li.style.opacity = '0'; li.style.transform = 'translateY(-10px) scale(.97)'; }
    list.prepend(li);
    $('ccount').textContent = '2';
    if (animate) { li.getBoundingClientRect(); li.style.opacity = '1'; li.style.transform = 'none'; }
  };

  // "Add" feedback (components/SampleFlight.tsx): a dot flies from the button to its slice, swells and fades
  const flight = (from, p) => {
    const to = discPoint(MID, p.start + p.dur / 2), o = centerOf(from), dot = document.createElement('div');
    dot.className = 'flight'; dot.style.background = P[p.key].color; document.body.appendChild(dot);
    dot.animate([
      { transform: `translate(${o.x}px, ${o.y}px) scale(1)`, opacity: 1, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
      { transform: `translate(${to.x}px, ${to.y}px) scale(1)`, opacity: 1, offset: .6, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      { transform: `translate(${to.x}px, ${to.y}px) scale(3.5)`, opacity: 0 },
    ], { duration: 800, fill: 'forwards' }).finished.then(() => dot.remove());
  };
  const add = key => { const p = { id: 'p' + (++uid), key, start: used(), dur: P[key].durationMs }; placed.push(p); sync(); return p; };

  const reset = () => {
    placed = []; selected = null; playing = false; playMs = 0; rotation = 0; addState = '';
    document.querySelectorAll('#clist [data-demo], .flight').forEach(e => e.remove());
    $('ccount').textContent = '1';
    rowEls.forEach(r => { hover(r, false); hover(r.querySelector('.add-btn'), false); });
    sync();
  };

  async function run() {
    reset();
    document.body.style.transition = 'opacity .35s'; document.body.style.opacity = 1;
    cursorAt({ x: 1180, y: 720 });
    await wait(900);
    // 1. Four samples from the library, each landing on the wheel
    for (const key of [KEYS.lets, KEYS.go, KEYS.laser, KEYS.snare]) {
      const row = rowOf(key), btn = row.querySelector('.add-btn');
      await moveTo(centerOf(btn), 720);
      hover(row, true); hover(btn, true);
      await wait(160);
      await press(btn);
      flight(btn, add(key));
      await wait(520);
      hover(row, false); hover(btn, false);
    }
    await wait(400);
    // 2. Select "Go 4" on the wheel, then stretch it from its +/− handle: the next samples slide along
    const go = placed.find(p => p.key === KEYS.go);
    await moveTo(discPoint(MID + 40, go.start + go.dur / 2), 800);
    await press(null);
    selected = go.id; sync();
    await wait(450);
    await moveTo(discPoint(MID, go.start + go.dur), 650);
    document.querySelector('.demo-cursor').classList.add('down');
    await wait(120);
    await tween(1300, k => { go.dur = lerp(390, 511, k); reflow(); sync(); cursorAt(discPoint(MID, go.start + go.dur)); });
    document.querySelector('.demo-cursor').classList.remove('down');
    await wait(500);
    // 3. Deselect, play two turns: the record spins under the needle, the playhead runs
    await moveTo(discPoint(40, 900), 600); await press(null); selected = null; sync();
    await wait(250);
    await moveTo(centerOf($('play')), 750); await press($('play'));
    playing = true; disc.style.transition = 'none';
    await tween(LOOP * 2, k => { const el = k * LOOP * 2; playMs = el % LOOP; rotation = el / LOOP * 360; sync(); }, linear);
    await moveTo(centerOf($('stop')), 350); await press($('stop'));
    // Two whole turns: back at 0° without the spin-back
    playing = false; playMs = 0; rotation = 0; sync();
    await wait(450);
    disc.style.transition = 'transform 0.3s';
    // 4. Keep it: the heart beats, the skip tops the collection
    await moveTo(centerOf($('add')), 900); await press($('add'));
    await keep(true);
    await wait(2600);
    await moveTo({ x: 1180, y: 720 }, 700);
    document.body.style.opacity = 0;
    await wait(400);
  }

  // Reduced motion: the finished skip, kept
  function still() {
    reset();
    for (const key of [KEYS.lets, KEYS.go, KEYS.laser, KEYS.snare]) add(key);
    placed[1].dur = 511; reflow(); sync(); keep(false);
  }
  addEventListener('resize', () => sync());
  window.DEMO = { run, still };
})();
