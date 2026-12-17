/* Sklip Library demo: preview a sample, star it (it joins Favorites), scroll down the page,
   then page through the Words carousel. Rows, names, durations and mini waveforms are the
   ones sklip.studio shows (components/SampleRow.tsx, Carousel.tsx, app/library/page.tsx). */
(() => {
  const W = [['Again 2',646,31.17,'11.6 6.8 2 11.2 11.2 14 13.6 2 2 2',1],['Blast 6',516,27.32,'11.6 6.8 11.2 11.6 11.2 4.4 6 3.2 2',1],['Dance 5',449,25.33,'14 10.4 12 7.6 2 2 2 2',1],['Deep 6',362,22.74,'8.8 11.6 12.4 8.8 2 2 4.4 2',1],['Dope 8',194,17.76,'3.2 10.4 9.2 8.8 8 2',1],['Fire 1',453,25.45,'12 8 10 11.2 11.6 7.6 2.4 2',1],['Go 4',390,23.58,'3.2 12.8 10 8.8 9.6 6 3.6 2',1],['Gold 5',485,26.39,'8 12.8 12.4 10.4 6.4 4 2 4 2',1],['Hard 4',539,28,'4.4 13.2 11.6 13.6 12 11.6 12.8 2 2',1],['Heat 7',452,25.42,'3.2 12.8 9.2 2 2 2 4.8 2',1],['Jump 1',390,23.58,'3.2 5.2 12.8 12 8.8 2 2 2',1],['Jump 5',244,19.24,'2 13.2 8.8 8.8 2 2',1],['Mix 4',461,25.68,'8 11.2 12.8 14 3.6 4 3.2 3.2 2',1],['Now 1',476,26.13,'3.2 9.6 13.2 14 13.2 11.2 9.6 2 2',1],['Now 7',463,25.74,'2 5.6 10.8 14 12 9.6 2.4 2 2',1],['Stab 5',424,24.58,'2.8 2.4 2 11.2 14 12.8 11.2 2',1],['Three 5',544,28.15,'2.8 10.8 10.4 11.2 10.4 8.4 8.8 9.6 2',1],['Two 4',443,25.15,'2.8 14 10.4 10.8 11.2 6.4 3.2 2',1],['Again 1',485,26.39,'5.6 2.8 2 12.8 14 12.8 2 2 2',0],['Again 3',540,28.03,'11.2 2 2 10.4 13.2 12.8 10 2 2',0],['Again 4',521,27.46,'4.8 8.8 11.2 10.4 14 12 7.2 2 2',0],['Again 5',680,32.18,'6 2 2 2.4 9.6 11.6 12 4.4 2.4 2.4 2',0],['Again 6',541,28.06,'14 6.8 2.4 10.8 12 11.6 4.4 2 2',0],['Again 7',587,29.42,'14 8 2 10.4 12 13.2 10 2 3.6 2',0],['Again 8',712,33.13,'14 10.4 2 2 7.6 8.8 9.6 9.2 5.6 2 2',0],['Baby 1',511,27.17,'7.6 13.2 11.6 14 2.4 12 10.8 6.8 2',0],['Baby 2',736,33.84,'7.2 13.2 12 11.2 2 13.2 11.6 12 12 10.8 2',0],['Baby 3',440,25.06,'7.2 10.4 8.8 8.4 6.4 8 4 2',0],['Baby 4',515,27.29,'13.2 12.4 9.6 9.6 8.4 6.4 4 4 2',0],['Baby 5',434,24.88,'6 9.6 12.8 2 12 9.2 3.6 2',0],['Baby 6',474,26.07,'11.2 13.6 11.2 9.6 2 9.2 4 2.4 2',0],['Back 1',459,25.62,'7.6 12.8 12 10 6.4 2 2 2 2',0],['Back 2',426,24.64,'3.6 9.6 12.4 14 5.2 2 2.8 2',0],['Back 3',524,27.55,'9.6 12.8 13.2 12 10.8 3.2 2 2.8 2',0],['Back 4',475,26.1,'12.8 11.6 11.6 11.6 12 2 2 2 2',0],['Back 5',351,22.42,'13.6 12.4 12.8 10 2 2 2',0],['Back 6',374,23.1,'10 14 11.2 2 2 2 3.2 2',0],['Back 7',385,23.43,'12.8 13.2 13.2 4.8 2 5.2 3.2 2',0],['Back 8',517,27.34,'6 10.8 12.8 12.8 11.6 11.2 5.2 2 2',0],['Bad 1',493,26.63,'7.6 12.4 11.2 13.6 14 12.8 2 2 2',0],['Bad 2',677,32.09,'7.2 9.2 11.6 10.8 14 13.2 10.8 5.2 2 2 2',0],['Bad 3',464,25.77,'5.2 12 14 3.2 4.4 2.8 2.4 2 2',0],['Bad 4',387,23.49,'6 11.6 10.4 13.6 12 10.8 4.4 2',0],['Bad 5',446,25.24,'8 12.8 8.4 12.4 14 12.8 9.6 2',0],['Bad 6',359,22.66,'13.6 11.6 12.4 12.8 13.2 8.8 6.4 2',0],['Bad 7',375,23.13,'4.4 8 12.4 11.2 6.8 7.6 4.4 2',0],['Bad 8',451,25.39,'6.8 11.6 13.2 8.8 9.2 5.2 4 2',0],['Bang 1',458,25.59,'2.4 11.6 11.6 11.2 12 12 12 7.2 2',0]];
  const S = [['Clap your hands 8',1254,49.22,'4.8 12.4 13.2 9.2 2.4 14 12 4.8 10.4 10.8 11.2 13.2 12.8 14 2 2',1],['Cut it up 2',526,27.61,'4.8 14 10.4 8.4 10.8 10.4 10.8 2 2',1],['Feel the bass 2',1201,47.65,'10.8 9.2 10.4 10.4 4.4 9.2 2 13.6 11.6 10.4 9.6 8.8 2 2.4 2 2',1],['For real 7',620,30.4,'9.6 10 6 11.2 9.6 11.2 12.4 10.8 6.4 2',1],['Get funky 3',792,35.51,'10.4 10.8 2 2 2 12 10.8 7.2 3.2 13.2 9.2 2',1],['Here we go 8',880,38.12,'2 7.6 8.8 7.2 8.8 3.6 2 14 12.8 12.8 10.4 8 2',1],['Like that 1',818,36.28,'3.2 12 9.6 2 2 14 10 12 12.4 12 2 2',1],['Make some noise 4',1024,42.39,'2 10 2.4 2.8 10 2 14 8.4 9.6 12.4 11.2 7.2 2 2.4',1],['No doubt 8',844,37.05,'2 3.2 10.8 7.2 12 12.4 12.8 9.6 8 2 3.2 2',1],['Oh my god 2',1125,45.39,'8.8 9.6 8.4 2 10.8 13.2 2 3.6 12 10.8 11.6 11.6 13.6 12.8 2',1],['Straight from the vinyl 2',1338,51.71,'3.6 4 2.8 11.6 11.6 2 2 12.4 4.4 12.8 2 14 12.8 12.4 12.4 9.6 2.4',1],['This beat is hot 6',1387,53.17,'9.6 9.2 6.8 4 2 2 8.8 10.4 4 3.2 4.8 4 4 14 10.8 4.4 4.8 2.4',1],["Won't stop 1",787,35.36,'6.8 12.4 9.6 2 2 2 2 14 11.2 10.4 2 2',1],['Are you ready 1',923,39.39,'7.6 10.4 8.8 4 8.8 5.2 14 13.2 12 11.6 11.6 9.2 2',0],['Are you ready 2',872,37.88,'6.4 10.4 8.8 5.6 5.6 5.6 7.6 13.2 11.2 8 12 10.8 2',0],['Are you ready 3',884,38.24,'3.2 9.2 6.4 2 9.2 5.6 2.4 14 11.2 10.8 12 11.2 2',0],['Are you ready 4',917,39.22,'9.6 10.4 10.4 12.4 6.8 8.4 8.8 12.4 12.4 12.8 10.8 8.4 2',0],['Are you ready 5',807,35.95,'14 9.2 2 4.8 6.8 2 10 9.6 8.4 10 3.6 2',0]];
  const GREEN = '#3DD68C', BLUE = '#4D7CFF';
  const STAR = f => `<svg width="15" height="15" viewBox="0 0 16 16" fill="${f ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M8 1.5l1.9 4.2 4.6.5-3.4 3.1 1 4.5L8 11.5l-4.1 2.3 1-4.5L1.5 6.2l4.6-.5z"></path></svg>`;
  const THUMB = d => `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"${d ? ' style="transform: scale(1, -1);"' : ''}><path d="M1.5 7h2.5v7.5H1.5zM4 7l3-5.5c1.2 0 2 .8 2 2V6h4.2c.9 0 1.5.8 1.3 1.7l-1.2 5.6c-.2.7-.8 1.2-1.5 1.2H4"></path></svg>`;
  const PLAY = '<svg width="9" height="10" viewBox="0 0 10 10" fill="var(--rd-label)"><polygon points="2,0 10,5 2,10"></polygon></svg>';
  const PAUSE = '<svg width="9" height="10" viewBox="0 0 10 10" fill="var(--rd-bg)"><rect x="1" y="1" width="3" height="8" rx="0.5"></rect><rect x="6" y="1" width="3" height="8" rx="0.5"></rect></svg>';

  const row = ([name, dur, w, h, isNew], color) => {
    const hs = h.split(' ').map(Number), n = hs.length, bw = Math.max(1, w / n - 1.5);
    const bars = hs.map((v, i) => `<rect x="${(i * w / n).toFixed(2)}" y="${(8 - v / 2).toFixed(2)}" width="${bw.toFixed(2)}" height="${v}" rx="${(bw / 2).toFixed(2)}" fill="${color}" opacity="0.85"></rect>`).join('');
    return `<li class="lib-row group min-w-0 flex items-center gap-2.5 px-3 py-2.5 rounded-2xl bg-rd-card transition-colors"><div class="relative shrink-0"><span class="play-btn w-[30px] h-[30px] rounded-full shrink-0 flex items-center justify-center transition-colors border-[2.5px] border-rd-label">${PLAY}</span>`
      + (isNew ? '<span class="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-1 rounded-full bg-rd-mint text-rd-bg text-[8px] font-bold tracking-[.5px] leading-[11px] ring-2 ring-rd-card">NEW</span>' : '')
      + `</div><div class="flex-1 min-w-0"><div class="text-sm font-medium text-rd-text truncate">${name}</div><div class="flex items-center gap-2 mt-0.5"><svg width="${w}" height="16" class="shrink-0" aria-hidden="true">${bars}</svg><span class="text-[11px] text-rd-label">${dur}ms</span></div></div>`
      + `<div class="flex items-center gap-0.5 shrink-0"><span class="star-btn w-7 h-7 rounded-full flex items-center justify-center text-rd-label">${STAR(false)}</span><span class="w-7 h-7 rounded-full flex items-center justify-center text-rd-label">${THUMB(0)}</span><span class="w-7 h-7 rounded-full flex items-center justify-center text-rd-label">${THUMB(1)}</span></div></li>`;
  };
  const arrows = '<div class="hidden sm:flex items-center gap-1.5"><span class="arrow prev w-8 h-8 rounded-full flex items-center justify-center bg-rd-card text-rd-text-2 transition-[opacity,background-color,color]"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 2l-4 4 4 4"></path></svg></span><span class="arrow next w-8 h-8 rounded-full flex items-center justify-center bg-rd-card text-rd-text-2 transition-[opacity,background-color,color]"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 2l4 4-4 4"></path></svg></span></div>';
  const section = (id, label, color, count, rows, items, withArrows) => `<section id="lib-${id}" class="scroll-mt-24"><div class="flex items-center justify-between gap-3 mb-2.5 px-1"><div class="flex items-baseline gap-2.5 min-w-0"><div class="flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5 min-w-0"><div class="flex items-center gap-2.5 min-w-0"><span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${color};"></span><h2 class="text-lg font-bold text-rd-text truncate">${label}</h2></div><span class="count pl-5 sm:pl-0 text-[11px] tracking-[2px] text-rd-label shrink-0">${count}</span></div></div><div class="flex items-center gap-1.5 shrink-0">${withArrows ? arrows : ''}</div></div>`
    + `<ul class="rd-carousel grid grid-flow-col gap-1.5 overflow-x-auto -mx-4 px-4 scroll-px-4 sm:-mx-6 sm:px-6 sm:scroll-px-6 auto-cols-[86%] sm:auto-cols-[calc((100%-0.375rem)/2)] lg:auto-cols-[calc((100%+0.375rem)/3.25)]" style="grid-template-rows: repeat(${rows}, auto); scroll-behavior: smooth;">${items}</ul></section>`;
  const chip = (label, color, n) => `<span class="shrink-0 whitespace-nowrap flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-semibold bg-rd-card text-rd-text-3"><span class="w-2 h-2 rounded-full" style="background: ${color};"></span>${label}<span class="text-rd-label font-medium">${n}</span></span>`;

  const $ = id => document.getElementById(id);
  const build = () => {
    $('chips').innerHTML = chip('Favorites', 'var(--rd-amber)', 0) + chip('Words', GREEN, 591) + chip('Sentences', BLUE, 447) + chip('Interjections', '#B66BFF', 63) + chip('Sound FX', '#B66BFF', 22) + chip('Drumming', '#FFB02E', 28);
    $('sections').innerHTML =
      section('Favorites', 'Favorites', 'var(--rd-amber)', '0 SAMPLE', 1, '<li class="text-sm text-rd-text-3 px-1 py-4">Star a sample to find it here and in the composer.</li>', false)
      + section('Words', 'Words', GREEN, '591 SAMPLES', 6, W.map(r => row(r, GREEN)).join(''), true)
      + section('Sentences', 'Sentences', BLUE, '447 SAMPLES', 6, S.map(r => row(r, BLUE)).join(''), true);
    translateDemo($('chips')); translateDemo($('sections'));
    document.querySelectorAll('section ul').forEach(u => { u.addEventListener('scroll', () => edges(u)); edges(u); });
  };
  // Arrow states follow the scroll position, like Carousel.tsx
  const edges = u => {
    const s = u.closest('section'), start = u.scrollLeft <= 4, end = u.scrollLeft + u.clientWidth >= u.scrollWidth - 4;
    const p = s.querySelector('.prev'), n = s.querySelector('.next');
    if (p) p.style.opacity = start ? .3 : 1; if (n) n.style.opacity = end ? .3 : 1;
  };
  const rowNamed = name => [...document.querySelectorAll('#lib-Words li')].find(li => li.querySelector('.truncate')?.textContent === name);
  const setPlaying = (li, on) => {
    const b = li.querySelector('.play-btn');
    b.className = 'play-btn w-[30px] h-[30px] rounded-full shrink-0 flex items-center justify-center transition-colors ' + (on ? 'bg-rd-mint' : 'border-[2.5px] border-rd-label');
    b.innerHTML = on ? PAUSE : PLAY;
  };
  const setStar = (li, on) => {
    const b = li.querySelector('.star-btn');
    b.className = 'star-btn w-7 h-7 rounded-full flex items-center justify-center ' + (on ? 'text-rd-amber' : 'text-rd-label');
    b.innerHTML = STAR(on);
  };
  const favorite = li => {
    setStar(li, true);
    const fav = $('lib-Favorites'), copy = li.cloneNode(true);
    copy.classList.remove('demo-hover'); copy.querySelector('.play-btn').classList.remove('demo-hover'); copy.querySelector('.star-btn').classList.remove('demo-hover');
    setPlaying(copy, false);
    fav.querySelector('ul').innerHTML = ''; fav.querySelector('ul').appendChild(copy);
    fav.querySelector('.count').textContent = '1 SAMPLE';
    $('chips').firstElementChild.lastElementChild.textContent = '1';
  };
  /** One page of a carousel, landing on a column (Carousel.tsx page()) */
  const page = u => {
    const step = u.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(u).columnGap || 0);
    const cols = Math.max(1, Math.round(u.clientWidth / step));
    u.scrollTo({ left: (Math.round(u.scrollLeft / step) + cols) * step, behavior: 'smooth' });
  };

  async function run() {
    build(); scrollTo(0, 0);
    document.body.style.transition = 'opacity .35s'; document.body.style.opacity = 1;
    cursorAt({ x: 1180, y: 300 });
    await wait(1000);
    // 1. Preview "Fire 1", then star it: it shows up in Favorites
    const fire = rowNamed('Fire 1'), play = fire.querySelector('.play-btn'), star = fire.querySelector('.star-btn');
    await moveTo(centerOf(play), 850);
    hover(fire, true); hover(play, true);
    await wait(150); await press(play); setPlaying(fire, true);
    await wait(1500);
    setPlaying(fire, false); hover(play, false);
    await wait(200);
    await moveTo(centerOf(star), 600); hover(star, true);
    await wait(150); await press(star); favorite(fire);
    await wait(900);
    hover(fire, false); hover(star, false);
    // 2. Scroll down the page, the cursor riding along
    const words = $('lib-Words'), next = words.querySelector('.next');
    await moveTo({ x: cursorPos().x - 260, y: cursorPos().y + 120 }, 600);
    const target = Math.min(document.documentElement.scrollHeight - innerHeight, words.getBoundingClientRect().top + scrollY - 90);
    const c0 = cursorPos(), s0 = scrollY;
    await tween(1100, k => { const y = lerp(s0, target, k); scrollTo(0, y); cursorAt({ x: c0.x, y: c0.y + (y - s0) }); });
    await wait(400);
    // 3. Next page of Words
    await moveTo(centerOf(next), 800); hover(next, true);
    await wait(150); await press(next); page(words.querySelector('ul'));
    await wait(1100); hover(next, false);
    // 4. Preview a sample of the new page
    const shown = [...words.querySelectorAll('li')].find(li => li.getBoundingClientRect().left > 420 && li.getBoundingClientRect().top > 300);
    if (shown) {
      const pb = shown.querySelector('.play-btn');
      await moveTo(centerOf(pb), 800); hover(shown, true); hover(pb, true);
      await wait(150); await press(pb); setPlaying(shown, true);
      await wait(1400); setPlaying(shown, false); hover(pb, false); hover(shown, false);
    }
    await wait(900);
    document.body.style.opacity = 0;
    await wait(400);
  }
  function still() { build(); favorite(rowNamed('Fire 1')); }
  window.DEMO = { run, still };
})();
