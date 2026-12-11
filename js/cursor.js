/* Shutter cursor: the logo's O replaces the native cursor (fine pointers, motion allowed; pages call NoahCursor.init()).
   - Moving: the gap tilts to the direction of travel and the blades part with speed; both settle when you stop.
   - Click: the blades snap shut and reopen, a thin ring expands and fades (a shutter capture).
   - Labels: the O grows into a viewfinder and the label sits in the gap between the blades.
   - Colour by what is under it: ultramarine on light, lime on dark, inverted (difference) over images.
   - Middle-button scroll: press the middle button and drag (or click it once and move); the page scrolls faster the further you
     go from where you pressed, and the O's split slides up or down with the direction (both blades are the full ring, clipped at --gy).
     Click again, release after a drag, or press Esc to stop. Middle-clicks on links keep the browser's own behaviour (new tab).
   - Ordinary scrolling slides the split the same way (from the scroll velocity).
   - Context: before/after sliders turn the O on its side with ‹ › beside it; [data-cur-halves] areas (the lightbox) show ‹ or › inside
     it for the half you're on; links to other sites tilt it to 135° with ↗ inside; after a link click it spins until the page changes.
   - Leaving the window closes the blades and shrinks it away; idle for 2.5 s the blades part slightly, after 8 s it fades out.
   - Keyboard: Tab shows a split frame (.vfocus) that travels to the focused element; the pointer brings the cursor back.
   - Touch (coarse pointers, motion allowed): a tap flashes a small shutter click where you touched (no cursor).
   Pages toggle is-link / is-text on the element and call label(t) / clear(). */
(() => {
  /* each blade is the whole ring, clipped above / below the split (CSS), so the split can slide */
  const RING = 'M16 2a14 14 0 1 0 0 28a14 14 0 1 0 0-28ZM16 5.5a10.5 10.5 0 1 1 0 21a10.5 10.5 0 1 1 0-21Z';
  const TOP = RING, BOT = RING;
  const MEDIA = 'img, video, iframe, canvas, picture, svg image, .plate, .cfeat__poster, .Dt, .shot, .ba, [data-cur-media]';
  const LIGHT = '#3449D8', DARK = '#C5F36A';

  const parse = (c) => { const n = (c.match(/-?[\d.]+/g) || []).map(Number); if (/^color\(/.test(c)) return [n[0] * 255, n[1] * 255, n[2] * 255, n.length > 3 ? n[3] : 1]; return [n[0], n[1], n[2], n.length > 3 ? n[3] : 1]; };
  const bgLum = (el) => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const [r, g, b, a] = parse(getComputedStyle(e).backgroundColor); if (a > .5) return (.2126 * r + .7152 * g + .0722 * b) / 255; }
    return document.documentElement.dataset.theme === 'light' ? 1 : 0; };

  const init = () => {
    if (window.NoahCursor.el) return window.NoahCursor;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = document.createElement('div'); el.className = 'vcur'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="vcur__b"></div><div class="vcur__o"><div class="vcur__tilt"><svg class="vcur__t" viewBox="0 0 32 32"><path fill-rule="evenodd" d="' + TOP + '"/></svg><svg class="vcur__m" viewBox="0 0 32 32"><path fill-rule="evenodd" d="' + BOT + '"/></svg></div><i class="vcur__r"></i></div><span class="vcur__g"></span><span class="vcur__ar"><i>‹</i><i>›</i></span><div class="vcur__vf"><svg viewBox="0 0 100 100"><path d="M2.6 44A48 48 0 0 1 97.4 44"/><path d="M2.6 56A48 48 0 0 0 97.4 56"/></svg><span class="vcur__l"></span></div>';
    document.body.append(el);
    const tilt = el.querySelector('.vcur__tilt'), lab = el.querySelector('.vcur__l'), ring = el.querySelector('.vcur__r'), glyph = el.querySelector('.vcur__g');

    /* motion: one rAF loop that stops itself once everything has settled */
    let tx = -100, ty = -100, x = -100, y = -100, vx = 0, vy = 0, ang = 0, sp = 0, raf = 0, last = 0, seen = false;
    const auto = { on: false, ax: 0, ay: 0, t0: 0, moved: false, sv: 0 };
    const scrollPos = () => (window.lenis ? window.lenis.animatedScroll : scrollY);
    let lastSy = null, vs = 0, lastScroll = 0;
    const tick = (t) => {
      const dt = Math.min(.05, last ? (t - last) / 1000 : .016) || .016; last = t;
      const nx = x + (tx - x) * (1 - Math.exp(-dt / .04)), ny = y + (ty - y) * (1 - Math.exp(-dt / .04));
      const kv = 1 - Math.exp(-dt / .07); vx += ((nx - x) / dt - vx) * kv; vy += ((ny - y) / dt - vy) * kv; x = nx; y = ny;
      const s = Math.hypot(vx, vy), still = el.classList.contains('is-label') || calm || auto.on;
      if (auto.on) { const d = ty - auto.ay, m = Math.max(0, Math.abs(d) - 10), v = Math.sign(d) * Math.min(4200, Math.pow(m, 1.5) * 1.5);
        if (v) { const L = window.lenis; if (L && L.scrollTo) L.scrollTo(L.animatedScroll + v * dt, { immediate: true, force: true }); else scrollBy(0, v * dt); }
        const want = Math.sign(d) * Math.min(6, 2 + m / 16) * (m > 0); auto.sv += (want - auto.sv) * (1 - Math.exp(-dt / .07)); }
      else { /* ordinary scrolling: the split follows the scroll velocity */
        const sy = scrollPos(); if (lastSy === null) lastSy = sy; vs += ((sy - lastSy) / dt - vs) * (1 - Math.exp(-dt / .08)); lastSy = sy;
        const want = el.classList.contains('is-label') ? 0 : Math.sign(vs) * Math.min(5, Math.abs(vs) / 320);
        auto.sv += (want - auto.sv) * (1 - Math.exp(-dt / (Math.abs(want) > Math.abs(auto.sv) ? .06 : .14))); }
      tilt.style.setProperty('--gy', auto.sv.toFixed(2) + 'px');
      let target = 0; if (s > 80 && !still) { target = Math.atan2(vy, vx) * 57.2958; target = ((target + 90) % 180 + 180) % 180 - 90; }
      let d = target - ang; d = ((d + 90) % 180 + 180) % 180 - 90; ang += d * (1 - Math.exp(-dt / (target ? .08 : .22)));
      const open = still ? 0 : Math.min(4, s / 500); sp += (open - sp) * (1 - Math.exp(-dt / .07));
      el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      tilt.style.rotate = ang.toFixed(2) + 'deg'; tilt.style.setProperty('--sp', sp.toFixed(2) + 'px');
      if (!auto.on && Math.abs(auto.sv) < .02 && Math.abs(vs) < 5 && t - lastScroll > 200 && Math.abs(tx - x) < .2 && Math.abs(ty - y) < .2 && s < 2 && Math.abs(ang) < .05 && sp < .02) {
        el.style.transform = `translate3d(${tx}px,${ty}px,0)`; tilt.style.rotate = '0deg'; tilt.style.setProperty('--sp', '0px');
        ang = sp = vx = vy = vs = 0; lastSy = null; raf = 0; last = 0; return; }
      raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

    /* colour from what is under the pointer */
    let mode = '';
    const ctx = (t) => { if (!t || !t.closest) return;
      const a = t.closest('a[href]'); let ext = false;
      if (a) { try { const u = new URL(a.href, location.href); ext = (u.origin !== location.origin && /^https?:$/.test(u.protocol)) || a.target === '_blank'; } catch (e) {} }
      el.classList.toggle('is-ext', ext); el.classList.toggle('is-ba', !!t.closest('.ba, [data-cur="slide"]'));
      linkEl = t.closest('a[href], button, [role=tab], summary, label'); clash();
      halves = t.closest('[data-cur-halves]'); side(); };
    let halves = null, linkEl = null;
    /* a link drawn in the same colour as the cursor: the cursor takes the page's ink for that ground (dark on light, light on dark) */
    const clash = () => { let on = false;
      if (linkEl && mode !== 'media') { const [r, g, b] = parse(getComputedStyle(linkEl).color), [R, G, B] = parse(mode === 'light' ? 'rgb(52,73,216)' : 'rgb(197,243,106)');
        on = Math.hypot(r - R, g - G, b - B) < 110; }
      el.classList.toggle('is-clash', on); el.style.setProperty('--ic', mode === 'light' ? '#11130F' : '#F4F1E9'); };
    const side = () => { const on = !!halves && !el.classList.contains('is-label'); let k = '';
      if (on) { const r = halves.getBoundingClientRect(); k = tx < r.left + r.width / 2 ? 'prev' : 'next'; }
      el.classList.toggle('is-prev', k === 'prev'); el.classList.toggle('is-next', k === 'next');
      glyph.textContent = k === 'prev' ? '‹' : k === 'next' ? '›' : el.classList.contains('is-ext') ? '↗' : ''; };
    const tone = (t) => { if (!t || !t.closest) return; const m = t.closest(MEDIA) ? 'media' : bgLum(t) > .55 ? 'light' : 'dark';
      if (m === mode) return; mode = m; el.classList.toggle('is-media', m === 'media'); el.style.setProperty('--cc', m === 'light' ? LIGHT : m === 'dark' ? DARK : '#fff');
      el.style.setProperty('--oc', m === 'light' ? '#F4F1E9' : '#11130F'); clash(); };
    let st = 0; const retone = () => { clearTimeout(st); st = setTimeout(() => { if (seen) tone(document.elementFromPoint(tx, ty)); }, 140); };

    /* idle: blades part after 2.5 s, the cursor fades after 8 s; any movement wakes it */
    let lastMove = performance.now();
    setInterval(() => { const idle = performance.now() - lastMove, busy = auto.on || el.classList.contains('is-busy') || document.hidden;
      el.classList.toggle('is-idle', !busy && idle > 2500); el.classList.toggle('is-asleep', !busy && idle > 8000); }, 500);
    addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; tx = e.clientX; ty = e.clientY; lastMove = performance.now();
      if (!seen) { seen = true; x = tx; y = ty; } el.classList.remove('is-idle', 'is-asleep'); el.classList.add('is-in'); if (halves) side(); kbOff(); wake(); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => el.classList.remove('is-in'));
    document.addEventListener('pointerover', (e) => { tone(e.target); ctx(e.target); }, { passive: true });
    addEventListener('scroll', () => { lastScroll = performance.now(); retone(); wake(); }, { passive: true });
    addEventListener('click', retone);
    new MutationObserver(retone).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });

    /* middle-button scroll */
    const stopAuto = () => { if (!auto.on) return; auto.on = false; el.classList.remove('is-auto'); wake(); };
    const startAuto = (e) => { auto.on = true; auto.ax = e.clientX; auto.ay = e.clientY; auto.t0 = performance.now(); auto.moved = false;
      el.classList.add('is-auto'); wake(); };
    addEventListener('mousedown', (e) => {
      if (auto.on) { e.preventDefault(); stopAuto(); return; }
      if (e.button !== 1 || !e.target.closest || e.target.closest('a[href], input, textarea, select, [contenteditable=true], iframe')) return;
      e.preventDefault(); startAuto(e); }, true);
    addEventListener('mouseup', (e) => { if (e.button === 1 && auto.on && (auto.moved || performance.now() - auto.t0 > 350)) stopAuto(); }, true);
    addEventListener('mousemove', (e) => { if (auto.on && Math.hypot(e.clientX - auto.ax, e.clientY - auto.ay) > 8) auto.moved = true; }, { passive: true });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') stopAuto(); });
    addEventListener('blur', stopAuto);
    document.addEventListener('visibilitychange', stopAuto);

    /* capture */
    addEventListener('pointerdown', (e) => { if (e.button === 1) return; el.classList.add('is-down');
      if (!calm && ring.animate) ring.animate([{ scale: 1, opacity: .9 }, { scale: 2.6, opacity: 0 }], { duration: 560, easing: 'cubic-bezier(.2,.7,.3,1)' }); });
    addEventListener('pointerup', () => el.classList.remove('is-down'));

    /* keyboard: a split frame travels to the focused element */
    const fr = document.createElement('div'); fr.className = 'vfocus'; fr.setAttribute('aria-hidden', 'true'); document.body.append(fr);
    let kb = false, focused = null, fq = 0;
    const place = () => { fq = 0; if (!kb || !focused || !focused.isConnected) { fr.classList.remove('is-on'); return; }
      const r = focused.getBoundingClientRect(); if (!r.width && !r.height) { fr.classList.remove('is-on'); return; }
      const p = 5, w = r.width + p * 2, h = r.height + p * 2;
      const first = !fr.classList.contains('is-on'); if (first) fr.style.transition = 'none';
      fr.style.transform = `translate3d(${(r.left - p).toFixed(1)}px,${(r.top - p).toFixed(1)}px,0)`; fr.style.width = w + 'px'; fr.style.height = h + 'px';
      fr.style.setProperty('--fr', Math.min(h / 2, 12) + 'px');
      if (first) { void fr.offsetWidth; fr.style.transition = ''; } fr.classList.add('is-on'); };
    const kbOff = () => { if (!kb) return; kb = false; document.documentElement.classList.remove('kbf'); fr.classList.remove('is-on'); };
    addEventListener('keydown', (e) => { if (e.key === 'Tab' || (kb && /^Arrow|^Home$|^End$/.test(e.key))) { kb = true; document.documentElement.classList.add('kbf'); el.classList.remove('is-in'); } });
    document.addEventListener('focusin', (e) => { focused = e.target; if (kb && focused.matches && focused.matches(':focus-visible')) { if (!fq) fq = requestAnimationFrame(place); } });
    document.addEventListener('focusout', (e) => { if (!e.relatedTarget) { focused = null; fr.classList.remove('is-on'); } });
    addEventListener('scroll', () => { if (kb && focused && !fq) fq = requestAnimationFrame(place); }, { passive: true });
    addEventListener('resize', () => { if (kb && focused && !fq) fq = requestAnimationFrame(place); });

    addEventListener('pageshow', (e) => { if (e.persisted) el.classList.remove('is-busy'); });

    const api = window.NoahCursor;
    api.el = el;
    api.busy = () => { el.classList.add('is-busy'); };
    api.label = (t) => { lab.textContent = t; el.style.setProperty('--vw', Math.round(Math.min(176, Math.max(92, t.length * 6.6 + 64))) + 'px'); el.classList.add('is-label'); wake(); };
    api.clear = () => { el.classList.remove('is-label'); wake(); };
    return api;
  };
  window.NoahCursor = { init };

  /* touch: a tap flashes a small shutter click (no cursor on touch screens) */
  if (matchMedia('(pointer: coarse)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch' || !document.body) return;
      const t = document.createElement('div'); t.className = 'vtap'; t.setAttribute('aria-hidden', 'true');
      t.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
      t.innerHTML = '<svg viewBox="0 0 32 32"><path class="vtap__t" d="M2.05 14.8A14 14 0 0 1 29.95 14.8H26.43A10.5 10.5 0 0 0 5.57 14.8Z"/><path class="vtap__m" d="M2.05 17.2A14 14 0 0 0 29.95 17.2H26.43A10.5 10.5 0 0 1 5.57 17.2Z"/></svg><i></i>';
      document.body.append(t); setTimeout(() => t.remove(), 700);
    }, { passive: true });
  }
})();
