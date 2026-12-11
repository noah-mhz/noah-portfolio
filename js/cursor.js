/* Shutter cursor: the logo's O replaces the native cursor (fine pointers, motion allowed; pages call NoahCursor.init()).
   - Moving: the gap tilts to the direction of travel and the blades part with speed; both settle when you stop.
   - Click: the blades snap shut and reopen, a thin ring expands and fades (a shutter capture).
   - Labels: the O grows into a viewfinder and the label sits in the gap between the blades.
   - Colour by what is under it: ultramarine on light, lime on dark, inverted (difference) over images.
   - Middle-button scroll: press the middle button and drag (or click it once and move); the page scrolls faster the further you
     go from where you pressed, a small ring marks that point, and the O's split opens up or down to show the direction and speed.
     Click again, release after a drag, or press Esc to stop. Middle-clicks on links keep the browser's own behaviour (new tab).
   Pages toggle is-link / is-text on the element and call label(t) / clear(). */
(() => {
  const TOP = 'M2.05 14.8A14 14 0 0 1 29.95 14.8H26.43A10.5 10.5 0 0 0 5.57 14.8Z';
  const BOT = 'M2.05 17.2A14 14 0 0 0 29.95 17.2H26.43A10.5 10.5 0 0 1 5.57 17.2Z';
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
    el.innerHTML = '<div class="vcur__b"></div><div class="vcur__o"><div class="vcur__tilt"><svg class="vcur__t" viewBox="0 0 32 32"><path d="' + TOP + '"/></svg><svg class="vcur__m" viewBox="0 0 32 32"><path d="' + BOT + '"/></svg></div><span class="vcur__l"></span><i class="vcur__r"></i></div>';
    document.body.append(el);
    const tilt = el.querySelector('.vcur__tilt'), lab = el.querySelector('.vcur__l'), ring = el.querySelector('.vcur__r');

    /* motion: one rAF loop that stops itself once everything has settled */
    let tx = -100, ty = -100, x = -100, y = -100, vx = 0, vy = 0, ang = 0, sp = 0, raf = 0, last = 0, seen = false;
    const auto = { on: false, ax: 0, ay: 0, t0: 0, moved: false, sv: 0 }, anchor = document.createElement('i');
    anchor.className = 'vcur-a'; anchor.setAttribute('aria-hidden', 'true'); document.body.append(anchor);
    const tick = (t) => {
      const dt = Math.min(.05, last ? (t - last) / 1000 : .016) || .016; last = t;
      const nx = x + (tx - x) * (1 - Math.exp(-dt / .04)), ny = y + (ty - y) * (1 - Math.exp(-dt / .04));
      const kv = 1 - Math.exp(-dt / .07); vx += ((nx - x) / dt - vx) * kv; vy += ((ny - y) / dt - vy) * kv; x = nx; y = ny;
      const s = Math.hypot(vx, vy), still = el.classList.contains('is-label') || calm || auto.on;
      if (auto.on) { const d = ty - auto.ay, m = Math.max(0, Math.abs(d) - 10), v = Math.sign(d) * Math.min(4200, Math.pow(m, 1.5) * 1.5);
        if (v) scrollBy(0, v * dt);
        const want = Math.sign(d) * Math.min(7, m / 12); auto.sv += (want - auto.sv) * (1 - Math.exp(-dt / .06)); }
      else auto.sv += (0 - auto.sv) * (1 - Math.exp(-dt / .08));
      tilt.style.setProperty('--su', Math.min(0, auto.sv).toFixed(2) + 'px'); tilt.style.setProperty('--sd', Math.max(0, auto.sv).toFixed(2) + 'px');
      let target = 0; if (s > 80 && !still) { target = Math.atan2(vy, vx) * 57.2958; target = ((target + 90) % 180 + 180) % 180 - 90; }
      let d = target - ang; d = ((d + 90) % 180 + 180) % 180 - 90; ang += d * (1 - Math.exp(-dt / (target ? .08 : .22)));
      const open = still ? 0 : Math.min(4, s / 500); sp += (open - sp) * (1 - Math.exp(-dt / .07));
      el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      tilt.style.rotate = ang.toFixed(2) + 'deg'; tilt.style.setProperty('--sp', sp.toFixed(2) + 'px');
      if (!auto.on && Math.abs(auto.sv) < .02 && Math.abs(tx - x) < .2 && Math.abs(ty - y) < .2 && s < 2 && Math.abs(ang) < .05 && sp < .02) {
        el.style.transform = `translate3d(${tx}px,${ty}px,0)`; tilt.style.rotate = '0deg'; tilt.style.setProperty('--sp', '0px');
        ang = sp = vx = vy = 0; raf = 0; last = 0; return; }
      raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

    /* colour from what is under the pointer */
    let mode = '';
    const tone = (t) => { if (!t || !t.closest) return; const m = t.closest(MEDIA) ? 'media' : bgLum(t) > .55 ? 'light' : 'dark';
      if (m === mode) return; mode = m; el.classList.toggle('is-media', m === 'media'); el.style.setProperty('--cc', m === 'light' ? LIGHT : m === 'dark' ? DARK : '#fff'); };
    let st = 0; const retone = () => { clearTimeout(st); st = setTimeout(() => { if (seen) tone(document.elementFromPoint(tx, ty)); }, 140); };

    addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; if (!seen) { seen = true; x = tx; y = ty; } el.classList.add('is-in'); wake(); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => el.classList.remove('is-in'));
    document.addEventListener('pointerover', (e) => tone(e.target), { passive: true });
    addEventListener('scroll', retone, { passive: true });
    addEventListener('click', retone);
    new MutationObserver(retone).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });

    /* middle-button scroll */
    const stopAuto = () => { if (!auto.on) return; auto.on = false; el.classList.remove('is-auto'); anchor.classList.remove('is-on'); wake(); };
    const startAuto = (e) => { auto.on = true; auto.ax = e.clientX; auto.ay = e.clientY; auto.t0 = performance.now(); auto.moved = false;
      anchor.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`; anchor.style.setProperty('--cc', bgLum(document.elementFromPoint(e.clientX, e.clientY) || document.body) > .55 ? LIGHT : DARK);
      anchor.classList.add('is-on'); el.classList.add('is-auto'); wake(); };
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

    const api = window.NoahCursor;
    api.el = el;
    api.label = (t) => { lab.textContent = t; el.style.setProperty('--vw', Math.round(Math.min(150, Math.max(78, t.length * 6.6 + 30))) + 'px'); el.classList.add('is-label'); wake(); };
    api.clear = () => { el.classList.remove('is-label'); wake(); };
    return api;
  };
  window.NoahCursor = { init };
})();
