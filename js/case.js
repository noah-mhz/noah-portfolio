/* Case studies: the screens gallery (showcase arrangements + backstage index and detail).
   Each page lists its screens in <script type="application/json" id="screens">. */
addEventListener('DOMContentLoaded', () => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && window.Lenis) { const l = new Lenis({ lerp: .09 }); window.lenis = l; const raf = (t) => { l.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }

  /* Dimension line (Industmarine): drawn to the title's width, like a measured drawing; plotted with GSAP DrawSVG */
  const dim = $('[data-dim]');
  if (dim) {
    const h1 = dim.previousElementSibling;
    const NS = 'http://www.w3.org/2000/svg';
    let drawn = false;
    const build = () => {
      const r = document.createRange(); r.selectNodeContents(h1.firstChild);
      const W = Math.round(r.getBoundingClientRect().width), H = 30, y = 14, cx = W / 2, gap = 52, a = 6;
      dim.innerHTML = `<svg xmlns="${NS}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
        <line class="d-ext" x1=".5" y1="0" x2=".5" y2="${H - 4}"/><line class="d-ext" x1="${W - .5}" y1="0" x2="${W - .5}" y2="${H - 4}"/>
        <line class="d-run" x1="${cx - gap}" y1="${y}" x2="1" y2="${y}"/><line class="d-run" x1="${cx + gap}" y1="${y}" x2="${W - 1}" y2="${y}"/>
        <path class="d-arr" d="M${1 + a * 1.6} ${y - a / 2}L1 ${y}L${1 + a * 1.6} ${y + a / 2}"/><path class="d-arr" d="M${W - 1 - a * 1.6} ${y - a / 2}L${W - 1} ${y}L${W - 1 - a * 1.6} ${y + a / 2}"/>
        <text x="${cx}" y="${y + 4}" text-anchor="middle">${dim.dataset.dim}</text></svg>`;
    };
    const plot = () => {
      if (reduce || !window.gsap || !window.DrawSVGPlugin) return;
      gsap.registerPlugin(DrawSVGPlugin);
      const s = $('svg', dim);
      gsap.timeline({ delay: .3 })
        .from($$('.d-ext', s), { drawSVG: 0, duration: .5, ease: 'power2.inOut', stagger: .08 })
        .from($$('.d-run', s), { drawSVG: 0, duration: .9, ease: 'expo.inOut' }, '-=.15')
        .from($$('.d-arr', s), { drawSVG: '50% 50%', duration: .35, ease: 'power2.out' }, '-=.3')
        .from($('text', s), { opacity: 0, y: 4, duration: .5, ease: 'power3.out' }, '-=.6');
    };
    const go = () => { build(); if (!drawn) { drawn = true; plot(); } };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(go);
    let t = 0; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(build, 150); });
  }

  /* Blueprint: each exhibit can trace its build over the real screen (data in data-bp, in image pixels).
     Labels are HTML (crisp at any size); one switch state for every case study, remembered on this device. */
  const BP_KEY = 'noah-blueprint';
  let bpOn = false; try { bpOn = localStorage.getItem(BP_KEY) === '1'; } catch (e) {}
  const pct = (v, of) => (v / of * 100).toFixed(3) + '%';
  const figs = $$('[data-bp]').map((fig) => {
    const d = JSON.parse(fig.dataset.bp), plate = $('.ex__plate', fig), layer = document.createElement('div');
    layer.className = 'bp'; layer.setAttribute('aria-hidden', 'true');
    const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    layer.innerHTML = (d.x || []).map((x) => `<i class="bp__v" style="left:${pct(x, d.w)}"></i>`).join('')
      + (d.y || []).map((y) => `<i class="bp__h" style="top:${pct(y, d.h)}"></i>`).join('')
      + (d.boxes || []).map(([x, y, w, h, label, at], i) => `<b class="bp__box" data-at="${at === 'b' ? 'b' : 't'}" style="left:${pct(x, d.w)};top:${pct(y, d.h)};width:${pct(w, d.w)};height:${pct(h, d.h)};transition-delay:${(0.15 + i * .12).toFixed(2)}s"><span>${esc(label)}</span></b>`).join('');
    plate.append(layer);
    const notes = $('[data-bp-notes]', fig);
    notes.innerHTML = (d.boxes || []).map((b) => `<li>${esc(b[4])}</li>`).concat((d.notes || []).map((n) => `<li>${esc(n)}</li>`)).join('');
    return fig;
  });
  const setBp = (on) => {
    bpOn = on; try { localStorage.setItem(BP_KEY, on ? '1' : '0'); } catch (e) {}
    figs.forEach((fig) => { fig.classList.toggle('is-bp', on || fig.classList.contains('is-peek')); $('[data-bp-toggle]', fig).setAttribute('aria-pressed', String(on)); $('[data-bp-notes]', fig).hidden = !on; });
  };
  figs.forEach((fig) => $('[data-bp-toggle]', fig).addEventListener('click', () => setBp(!bpOn)));
  // Desktop and laptop: hovering the screen shows the blueprint for as long as the pointer stays (the switch keeps it on)
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) figs.forEach((fig) => {
    const plate = $('.ex__plate', fig);
    plate.addEventListener('pointerenter', () => { if (!bpOn) fig.classList.add('is-bp', 'is-peek'); });
    plate.addEventListener('pointerleave', () => { if (!bpOn) fig.classList.remove('is-bp'); fig.classList.remove('is-peek'); });
  });
  if (figs.length) setBp(bpOn);

  /* Tabs (Voyagaer): the sections inside [data-tabs] become tab panels, like its product pages. Without JS they read in order. */
  const tabsEl = $('[data-tabs]');
  if (tabsEl) {
    const panels = $$(':scope > section', tabsEl), list = document.createElement('div');
    list.className = 'tabs__list mono'; list.setAttribute('role', 'tablist'); list.setAttribute('aria-label', tabsEl.dataset.tabs);
    const tabs = panels.map((p, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.id = `tab-${i}`; b.setAttribute('role', 'tab'); b.textContent = p.dataset.tab;
      p.id = p.id || `panel-${i}`; b.setAttribute('aria-controls', p.id); p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', b.id); p.tabIndex = 0;
      list.append(b); return b;
    });
    const pick = (i, focus) => {
      tabs.forEach((b, k) => { const on = k === i; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; panels[k].hidden = !on; });
      if (focus) tabs[i].focus();
      const t = tabs[i]; list.scrollTo({ left: t.offsetLeft - (list.clientWidth - t.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
      if (!reduce && window.gsap) gsap.fromTo(panels[i], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out', clearProps: 'opacity,transform' });
    };
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => {
        pick(i);
        const off = list.getBoundingClientRect().bottom, top = panels[i].getBoundingClientRect().top;
        if (top < off) { const y = scrollY + top - off; window.lenis ? lenis.scrollTo(y, { duration: .8 }) : scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); }
      });
      b.addEventListener('keydown', (e) => {
        const n = tabs.length, k = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
        if (k >= 0) { e.preventDefault(); pick(k, true); }
      });
    });
    tabsEl.prepend(list); tabsEl.classList.add('is-on'); pick(0);
    const hd = $('.top'), dock = () => { if (hd) list.style.top = hd.offsetHeight - 1 + 'px'; }; dock(); addEventListener('resize', dock);
  }

  const data = JSON.parse($('#screens').textContent);
  const S = data.screens;
  const thumbs = S.map(([f]) => data.base + f);
  const items = S.map(([f, title, sub, text], i) => ({
    src: data.base + f, title, sub, text,
    rows: [['Screen', `${String(i + 1).padStart(2, '0')} / ${String(S.length).padStart(2, '0')}`], ...(data.rows || [])],
    href: data.href, cta: data.cta,
    thumbs: [thumbs[i], ...thumbs.filter((_, k) => k !== i)],
  }));

  const idx = $('[data-idx]'), cap = $('[data-caption]'), count = $('[data-count]');
  idx.innerHTML = items.map((it, i) => `<li><button type="button" data-go="${i}"><span>${String(i + 1).padStart(2, '0')}</span><span class="nm">${it.title}</span><span>${it.sub}</span></button></li>`).join('');
  const onActive = (i) => {
    $$('[data-go]', idx).forEach((b, k) => { b.classList.toggle('is-current', k === i); b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    cap.innerHTML = `<p class="mono" style="color:var(--teal);margin:0 0 .5rem">${items[i].sub}</p><h3>${items[i].title}</h3><p>${items[i].text}</p>`;
    count.textContent = `${i + 1} / ${items.length}`;
    if (!reduce && window.gsap) gsap.fromTo(cap.children, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .04, ease: 'power3.out' });
  };
  const g = Gallery($('[data-stage]'), { items, arrange: 'coverflow', onActive });
  $$('[data-go]', idx).forEach((b) => b.addEventListener('click', () => { g.go(+b.dataset.go); if (g.mode === 'grid') g.open(+b.dataset.go); }));
  $$('[data-seg] button').forEach((b) => b.addEventListener('click', () => {
    $$('[data-seg] button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    g.arrange(b.dataset.arr);
  }));

  // Page intro: title rises, the rest follows.
  if (!reduce && window.gsap) {
    gsap.from('.head h1', { yPercent: 40, opacity: 0, duration: 1.1, ease: 'expo.out' });
    gsap.from('.head > :not(h1)', { y: 24, opacity: 0, duration: .9, stagger: .06, ease: 'power3.out', delay: .15 });
  }
});
