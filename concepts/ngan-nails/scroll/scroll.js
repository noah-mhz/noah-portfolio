/* NGÂN NAILS — scrollbar preview. One rail element is rebuilt for each direction (A–J).
   Section positions are measured on refresh, never per frame; each frame only writes transforms. */
(() => {
  const NG = window.NG || {};
  const root = document.documentElement;
  const desktop = matchMedia('(min-width: 1025px) and (hover: hover)');
  const lenis = NG.lenis;

  const SECTIONS = [
    ['top', 'Beauty in Bloom', '#E3C3B6'], ['story', 'The Craft of Touch', '#DDB2B0'], ['ritual', 'The Ritual', '#D3A1A6'],
    ['services', 'The Menu', '#C4A1A8'], ['gallery', 'The Lookbook', '#B98593'], ['sanctuary', 'A Sanctuary', '#D9B4BA'],
    ['book', 'Book', '#7A3049'], ['contact', 'Contact', '#461428'],
  ];
  const NAIL = '<svg viewBox="0 0 15 34" aria-hidden="true"><path d="M7.5 0C12 0 15 5 15 13V30c0 2.2-1.8 4-4 4H4c-2.2 0-4-1.8-4-4V13C0 5 3 0 7.5 0Z" fill="currentColor"/><path d="M4.5 6.5c.8-2 1.8-3 3-3.4" fill="none" stroke="#F5EAE3" stroke-width="1.3" stroke-linecap="round" opacity=".55"/></svg>';
  const BOTTLE = '<svg viewBox="0 0 30 56" aria-hidden="true"><rect x="9" y="0" width="12" height="16" rx="2" fill="currentColor"/><rect x="7" y="15" width="16" height="3" fill="currentColor"/><defs><clipPath id="bt"><rect x="1" y="19" width="28" height="36" rx="5"/></clipPath></defs><rect x="1" y="19" width="28" height="36" rx="5" fill="none" stroke="currentColor"/><rect class="fill" x="0" y="19" width="30" height="37" fill="currentColor" clip-path="url(#bt)" style="transform-origin:15px 55px"/><path d="M6 25v14" stroke="#F5EAE3" stroke-width="1.4" stroke-linecap="round" opacity=".5"/></svg>';
  // An uneven polish stroke: wider at the top, tapering, with a slight wobble
  const STROKE = '<svg viewBox="0 0 11 1000" preserveAspectRatio="none" aria-hidden="true"><defs><clipPath id="sk"><rect class="reveal" x="-2" y="0" width="15" height="0"/></clipPath></defs><path clip-path="url(#sk)" fill="#461428" d="M2 0C4 0 8 1 9 3c1 60-1 140 .5 240s-1.5 200 0 300-1 200 0 300 .5 120-2 157c-1 1-4 1-5 0C1 860 2.6 760 1.6 660s1.8-190 .4-300S3.2 140 1.8 40C1.6 20 1 2 2 0Z"/></svg>';

  const rail = document.createElement('div');
  rail.className = 'sb';
  rail.setAttribute('aria-hidden', 'true');
  const bottle = document.createElement('div');
  bottle.className = 'sb-bottle';
  bottle.setAttribute('aria-hidden', 'true');
  bottle.innerHTML = `${BOTTLE}<span class="sb-bottle__pct"></span>`;
  const line = document.createElement('div');
  line.className = 'sb-line';
  document.body.append(rail, bottle, line);

  let mode = '';
  let pos = []; // [fraction, scrollY] per section
  let H = 0;
  let max = 1;
  let parts = {};

  const scrollY_ = () => (lenis ? lenis.scroll : scrollY);
  const goTo = (y, immediate) => (lenis ? lenis.scrollTo(y, { immediate }) : scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' }));

  const measure = () => {
    max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    H = rail.clientHeight || 1;
    pos = SECTIONS.map(([id]) => {
      const el = id === 'top' ? null : document.getElementById(id);
      const y = el ? Math.min(max, el.getBoundingClientRect().top + scrollY_() - 72) : 0;
      return [y / max, y];
    });
    if (parts.thumb) parts.th = parts.thumb.offsetHeight;
    if (parts.ticks) parts.ticks.forEach((t, i) => { t.style.top = `${pos[i][0] * 100}%`; });
    if (parts.labels) parts.labels.forEach((t, i) => { t.style.top = `${pos[i][0] * 100}%`; });
    if (parts.rests) parts.rests.forEach((t, i) => { t.style.top = `${pos[i][0] * 100}%`; });
  };

  const current = (p) => { let i = 0; pos.forEach(([f], k) => { if (p >= f - 0.002) i = k; }); return i; };

  const build = () => {
    rail.innerHTML = '';
    parts = {};
    const add = (cls, html = '') => { const el = document.createElement('div'); el.className = cls; el.innerHTML = html; rail.append(el); return el; };
    const withSections = (cls, fn) => SECTIONS.map(([id, name, colour], i) => {
      const el = add(cls);
      if (fn) fn(el, id, name, colour, i);
      el.addEventListener('click', () => goTo(pos[i][1]));
      return el;
    });
    const labels = () => { parts.labels = SECTIONS.map(([, name]) => add('sb__label', name)); };

    if (mode === 'a' || mode === 'g') { add('sb__line'); parts.thumb = add('sb__nail', NAIL); labels(); }
    if (mode === 'b') { add('sb__line'); parts.ticks = withSections('sb__tick'); parts.thumb = add('sb__dot'); labels(); }
    if (mode === 'e') { parts.stroke = add('sb__stroke', STROKE); parts.rests = SECTIONS.map(() => add('sb__rest')); labels(); }
    if (mode === 'f') { add('sb__line'); parts.ticks = withSections('sb__swatch', (el, id, name, colour) => { el.style.background = colour; }); labels(); }
    if (mode === 'h') { parts.word = add('sb__word', '<span class="o">NGÂN NAILS</span><span class="f">NGÂN NAILS</span>'); }
    if (mode === 'i') { add('sb__rule'); parts.thumb = add('sb__mark'); labels(); }
    measure();
  };

  let lastHere = -1;
  const frame = () => {
    if (!mode) return;
    const y = scrollY_();
    const p = Math.min(1, Math.max(0, y / max));
    const here = current(p);
    if (parts.thumb) {
      parts.thumb.style.transform = `translateY(${(p * (H - (parts.th || 0))).toFixed(1)}px)`;
    }
    if (mode === 'e') parts.stroke.querySelector('.reveal').setAttribute('height', (p * 1000).toFixed(1));
    if (mode === 'h') parts.word.style.setProperty('--p', p.toFixed(4));
    if (mode === 'c') {
      bottle.querySelector('.fill').style.transform = `scaleY(${p.toFixed(4)})`;
      bottle.querySelector('.sb-bottle__pct').textContent = `${Math.round(p * 100)}%`;
    }
    if (mode === 'j') line.style.setProperty('--p', p.toFixed(4));
    if (here !== lastHere) {
      lastHere = here;
      if (mode === 'g') parts.thumb.style.color = SECTIONS[here][2];
      if (parts.ticks) parts.ticks.forEach((t, i) => t.classList.toggle('is-here', i === here));
      if (parts.labels) parts.labels.forEach((t, i) => t.classList.toggle('is-show', i === here));
    }
  };

  // Drag anywhere on the rail to scroll; ticks and swatches jump to their section
  let dragging = false;
  const fromPointer = (e) => {
    const r = rail.getBoundingClientRect();
    goTo(Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) * max, true);
  };
  rail.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.sb__tick, .sb__swatch')) return;
    dragging = true;
    rail.classList.add('is-drag');
    rail.setPointerCapture(e.pointerId);
    fromPointer(e);
  });
  rail.addEventListener('pointermove', (e) => { if (dragging) fromPointer(e); });
  const stop = () => { dragging = false; rail.classList.remove('is-drag'); };
  rail.addEventListener('pointerup', stop);
  rail.addEventListener('pointercancel', stop);
  bottle.addEventListener('click', () => goTo(0));

  const set = (m) => {
    mode = m;
    lastHere = -1;
    root.classList.remove(...[...root.classList].filter((c) => c.startsWith('sb-')));
    const custom = desktop.matches && m !== 'd';
    root.classList.toggle('sb-on', custom);
    if (m === 'd') root.classList.add('sb-d');
    rail.classList.toggle('is-on', custom && 'abefghi'.includes(m));
    bottle.classList.toggle('is-on', custom && m === 'c');
    line.classList.toggle('is-on', custom && m === 'j');
    document.querySelectorAll('[data-sb]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sb === m)));
    build();
    frame();
  };

  document.querySelectorAll('[data-sb]').forEach((b) => b.addEventListener('click', () => set(b.dataset.sb)));
  if (lenis) lenis.on('scroll', frame); else addEventListener('scroll', frame, { passive: true });
  if (window.ScrollTrigger) ScrollTrigger.addEventListener('refresh', () => { measure(); frame(); });
  addEventListener('resize', () => { measure(); frame(); });
  document.fonts.ready.then(() => { measure(); frame(); });
  set('g');
})();
