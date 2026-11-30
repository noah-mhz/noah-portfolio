/* Homepage hero: headline fit, the shared cube state (window.__cube), scroll handoff of the full stop,
   project selection, live lines, cursor field, drag with momentum. The WebGL cube (js/cube.js) loads after the page,
   only where it can run well; otherwise the still of the cube (hx-poster) stays. */
(() => {
  if (!document.querySelector('.hx')) return;
  const hxEl = document.querySelector('.hx');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = (s) => document.querySelector(s);
  const fly = $('#hx-fly'), gl = $('#hx-gl'), poster = $('.hx-poster');
  const sheet = $('#sheet'), anchor = $('#anchor'), slot = $('#slot'), flat = $('#flat'), lines = [...document.querySelectorAll('.hxw')];
  // Fit: cap height = 12% of the sheet (measured), then the width axis so EXPERIENCES spans 51.6% of it; lines sit on measured baselines.
  const fit = () => {
    const mob = innerWidth <= 900;
    lines.forEach((l) => { l.style.fontSize = ''; l.style.top = ''; });
    const W = sheet.clientWidth, H = sheet.clientHeight, ex = $('#fitme');
    const fs = mob ? innerWidth * .15 : H * .12 / .66;   // Newsreader caps are ~.66 em: cap height = 12% of the sheet, as measured
    lines.forEach((l) => l.style.fontSize = fs + 'px');
    sheet.style.setProperty('--sx', 1);
    const target = mob ? (W - 6 * innerWidth / 100) * .98 : W * .516;
    sheet.style.setProperty('--sx', Math.min(1, target / ex.getBoundingClientRect().width).toFixed(4));   // never stretch the serif wider than drawn
    if (!mob) lines.forEach((l) => { const off = l.querySelector('.hxbl').getBoundingClientRect().top - l.getBoundingClientRect().top; l.style.top = (H * l.dataset.base / 100 - off) + 'px'; });
  };
  fit(); document.fonts.ready.then(fit); addEventListener('resize', fit);
  // Shared state for the cube: k = 0 in the hero, 1 landed on the full stop of INTENTION.
  const S = window.__cube = { k: 0, x: 0, y: 0, size: 100, rx: -24, ry: 44 };
  const ease = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  let spin = 40, last = performance.now();
  const tick = (now) => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const p = Math.min(1, Math.max(0, scrollY / (innerHeight * .55))), kT = reduce ? (p > .5 ? 1 : 0) : ease(p);
    S.kS = reduce ? kT : (S.kS ?? kT) + (kT - (S.kS ?? kT)) * (1 - Math.exp(-dt * 9));   // eased toward the scroll position
    if (Math.abs(S.kS - kT) < .0005) S.kS = kT;
    const k = S.kS;
    const A = anchor.getBoundingClientRect(), Z = slot.getBoundingClientRect();
    S.k = k; S.size = A.width * (1 - .22 * k);
    S.x = A.left + A.width / 2; S.y = A.top + A.height / 2;
    // the full stop inside the cube flies out and lands as the full stop of INTENTION.
    { const ax = S.x, ay = S.y, zx = Z.left + Z.width / 2, zy = Z.top + Z.height / 2, s0 = A.width * .13, s1 = Z.width;
      const fk = Math.min(1, k * 1.15), e2 = 1 - Math.pow(1 - fk, 3);
      const x = ax + (zx - ax) * e2, y = ay + (zy - ay) * fk - Math.sin(fk * Math.PI) * A.width * .12, sz = s0 + (s1 - s0) * e2;
      fly.style.transform = `translate(${x - 50}px, ${y - 50}px) rotate(${(1 - e2) * 38}deg) scale(${sz / 100})`;
      fly.style.opacity = k > .025 && fk < .999 ? 1 : 0; flat.style.opacity = fk >= .999 ? 1 : 0;
      const go = 1 - Math.min(1, Math.max(0, (k - .3) / .6)); gl.style.opacity = go; poster.style.opacity = hxEl.classList.contains('is-3d') ? 0 : go; }
    if (!reduce) spin += dt * 2 * (1 - k);   // a slow drift, not a spin
    const on = spin % 360, snap = Math.round(on / 90) * 90;
    S.ry = on + (snap - on) * k; S.rx = (reduce ? -24 : -24 + Math.sin(now / 2600) * 3) * (1 - k);
    
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  /* ---------- interactive system ---------- */
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const P = {
    luumens: { n: '02 / 04', name: 'Luumens', meta: 'In-house · 2026', fy: .22, pitch: -4 },
    ganko: { n: '01 / 04', name: 'Ganko.sg', meta: 'Freelance · Live since 2025', fy: .45, pitch: 0 },
    voyagaer: { n: '03 / 04', name: 'Voyagaer', meta: 'In-house · In progress', fy: .72, pitch: 4 },
  };
  const wires = $('#wires'), wlabs = $('#wlabs'), scrs = [...document.querySelectorAll('.scr[data-p]')];
  const stripLinks = [...document.querySelectorAll('.hx__strip a[data-p]')];
  S.sel = null; S.mx = 0; S.my = 0; S.cYaw = 0; S.cPitch = 0; S.dYaw = 0; S.dPitch = 0; S.vYaw = 0; S.vPitch = 0; S.stir = 0; S.phase = 0;
  // one selection state, reflected everywhere
  const setSel = (p) => {
    if (S.sel === p) return; S.sel = p;
    if (p) hxEl.dataset.sel = p; else delete hxEl.dataset.sel;
    scrs.forEach((e) => e.classList.toggle('is-sel', e.dataset.p === p));
    stripLinks.forEach((e) => e.classList.toggle('is-sel', e.dataset.p === p));
    wires.querySelectorAll('[data-p]').forEach((e) => e.classList.toggle('on', e.dataset.p === p));
    wlabs.querySelectorAll('[data-p]').forEach((e) => e.classList.toggle('on', e.dataset.p === p));
  };
  [...scrs, ...stripLinks].forEach((e) => {
    e.addEventListener('pointerenter', (ev) => { if (ev.pointerType !== 'touch') setSel(e.dataset.p); });
    e.addEventListener('pointerleave', (ev) => { if (ev.pointerType !== 'touch' && document.activeElement !== e) setSel(null); });
    e.addEventListener('focus', () => setSel(e.dataset.p));
    e.addEventListener('blur', () => setSel(null));
  });
  // wires: measured from the live layout (cube centre -> each window's visible left edge), redrawn on resize only
  const drawWires = () => {
    if (getComputedStyle(wires).display === 'none') return;
    const B = sheet.getBoundingClientRect(), A = anchor.getBoundingClientRect();
    const cx = A.left + A.width / 2 - B.left, cy = A.top + A.height / 2 - B.top, rad = A.width * .62;
    wires.setAttribute('viewBox', `0 0 ${B.width} ${B.height}`);
    let svg = '', labs = '';
    scrs.forEach((e) => {
      const p = e.dataset.p, R0 = e.getBoundingClientRect(), d = P[p];
      const tx = R0.left - B.left - 7, ty = R0.top - B.top + R0.height * d.fy;
      const ang = Math.atan2(ty - cy, tx - cx), sx = cx + Math.cos(ang) * rad, sy = cy + Math.sin(ang) * rad * .8;
      const dx = tx - sx, c1x = sx + dx * .45, c2x = tx - dx * .4;
      svg += `<path class="wr" data-p="${p}" d="M${sx.toFixed(1)} ${sy.toFixed(1)} C ${c1x.toFixed(1)} ${sy.toFixed(1)}, ${c2x.toFixed(1)} ${ty.toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}"/>`
        + `<path class="ar" data-p="${p}" d="M${tx} ${ty} l-7 -3.5 M${tx} ${ty} l-7 3.5"/>`
        + `<circle class="nd" data-p="${p}" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="3.5"/>`;
      // label at about a third of the way along the curve
      const t = .18, u = 1 - t, lx = u*u*u*sx + 3*u*u*t*c1x + 3*u*t*t*c2x + t*t*t*tx, ly = u*u*u*sy + 3*u*u*t*sy + 3*u*t*t*ty + t*t*t*ty;
      labs += `<span class="wl" data-p="${p}" style="left:${lx.toFixed(1)}px;top:${(ly - 16).toFixed(1)}px">${d.n} · ${d.name}<em>${d.meta}</em></span>`;
    });
    wires.innerHTML = svg; wlabs.innerHTML = labs;
    const keep = S.sel; S.sel = null; setSel(keep);
  };
  new ResizeObserver(() => requestAnimationFrame(drawWires)).observe(sheet);
  document.fonts.ready.then(() => requestAnimationFrame(drawWires));
  // cursor field: subtle near the cube, stronger toward the edges (power curve), smoothed in the frame loop
  const curve = (v) => Math.sign(v) * Math.pow(Math.min(1, Math.abs(v)), 1.5);
  const hx = $('.hx');
  hx.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const A = anchor.getBoundingClientRect(), B = sheet.getBoundingClientRect();
    S.mx = curve((e.clientX - (A.left + A.width / 2)) / (B.width * .5));
    S.my = curve((e.clientY - (A.top + A.height / 2)) / (B.height * .5));
  });
  hx.addEventListener('pointerleave', () => { S.mx = 0; S.my = 0; });
  // drag to rotate, with momentum that decays and a slow settle back to the render's pose
  let drag = null, released = 0;
  anchor.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: false, touch: e.pointerType === 'touch' };
    if (!drag.touch) { anchor.setPointerCapture(e.pointerId); hxEl.classList.add('is-drag'); }
  });
  anchor.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y, now = performance.now(), dt = Math.max(8, now - drag.t);
    if (drag.touch && !drag.moved) { if (Math.abs(dx) < 6) return; if (Math.abs(dy) > Math.abs(dx)) { drag = null; return; } anchor.setPointerCapture(e.pointerId); hxEl.classList.add('is-drag'); }
    drag.moved = true; drag.x = e.clientX; drag.y = e.clientY; drag.t = now;
    S.dYaw += dx * .3; S.dPitch = Math.max(-32, Math.min(32, S.dPitch + dy * .2));
    S.vYaw = Math.max(-6, Math.min(6, dx * .32 * 16 / dt)); S.vPitch = Math.max(-4, Math.min(4, dy * .22 * 16 / dt));
  });
  const end = (e) => { if (!drag || (e && e.pointerId !== drag.id)) return; drag = null; released = performance.now(); hxEl.classList.remove('is-drag'); };
  anchor.addEventListener('pointerup', end); anchor.addEventListener('pointercancel', end); anchor.addEventListener('lostpointercapture', end);
  // contextual cursor chip
  const cur = $('#hx-cur'), curT = cur.querySelector('span');
  if (fine) addEventListener('pointermove', (e) => {
    const onCube = e.target === anchor, onWin = e.target.closest && e.target.closest('.scr');
    const txt = hxEl.classList.contains('is-drag') ? 'Rotate' : onCube && S.k < .2 ? 'Drag to rotate' : onWin ? 'View project' : '';
    cur.classList.toggle('on', !!txt); if (txt) curT.textContent = txt;
    cur.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 12}px)`;
  }, { passive: true });
  // hero visibility: the WebGL loop skips work when the hero is off screen and the cube has landed
  S.vis = true; new IntersectionObserver(([en]) => { S.vis = en.isIntersecting; }).observe(hx);
  // physics step, shared with the renderer
  let lastI = performance.now();
  const interact = (now) => {
    const dts = Math.min(.05, (now - lastI) / 1000), f = dts * 60; lastI = now;
    const damp = (rate) => 1 - Math.exp(-dts * rate);
    const sel = S.sel ? P[S.sel] : null;
    const tYaw = (reduce ? 0 : S.mx * 11) + (sel ? 8 : 0), tPitch = (reduce ? 0 : S.my * 7) + (sel ? sel.pitch : 0);
    S.cYaw += (tYaw - S.cYaw) * damp(2.6); S.cPitch += (tPitch - S.cPitch) * damp(2.6);   // soft, weighty follow
    if (!reduce && !drag) S.spin = (S.spin || 0) + dts * 7 * (1 - S.k) / (1 + S.stir * 3);   // slow continuous turn, paused while you handle it
    if (!drag) {
      S.dYaw += S.vYaw * f; S.dPitch = Math.max(-32, Math.min(32, S.dPitch + S.vPitch * f));
      const dec = Math.exp(-dts * 2.4); S.vYaw *= dec; S.vPitch *= dec;   // long, gentle glide
      if (now - released > 1400 && Math.abs(S.vYaw) < .05) {   // settle toward the nearest render pose
        S.dPitch += -S.dPitch * damp(1.4);   // tilt returns level; the spin carries on from where you left it
      }
    }
    S.stir += ((Math.abs(S.vYaw) + Math.abs(S.vPitch)) * .5 + Math.abs(tYaw - S.cYaw) * .02 - S.stir) * damp(5);
    S.phase += S.stir * .016 * f;
    sheet.style.setProperty('--k', S.k.toFixed(3));
    requestAnimationFrame(interact);
  };
  requestAnimationFrame(interact);
  // Load the 3D cube once the page has loaded and the browser is idle, only on capable devices.
  const capable = () => {
    if (navigator.connection && navigator.connection.saveData) return false;
    if ((navigator.deviceMemory || 8) < 4 || (navigator.hardwareConcurrency || 8) < 4) return false;
    try { const c = document.createElement('canvas'); return !!c.getContext('webgl2'); } catch (e) { return false; }
  };
  const go = () => import('/js/cube.js').then(() => hxEl.classList.add('is-3d')).catch(() => {});
  addEventListener('load', () => { if (!capable() && !/[?&]cube=1/.test(location.search)) return; (window.requestIdleCallback || ((f) => setTimeout(f, 200)))(go, { timeout: 2500 }); });
  /* First visit per session: the full stop arrives first, then drops into the cube (the text is never hidden). */
  const intro = () => {
    const q = document.createElement('i'), A = anchor.getBoundingClientRect(); if (A.bottom < 0 || A.width < 10) return;
    const sz = Math.round(Math.min(innerWidth, innerHeight) * .07), cx = innerWidth / 2 - sz / 2, cy = innerHeight / 2 - sz / 2, tx = A.left + A.width / 2 - sz / 2, ty = A.top + A.height / 2 - sz / 2;
    q.className = 'hx-fly'; q.setAttribute('aria-hidden', 'true'); q.style.cssText = `width:${sz}px;height:${sz}px;opacity:1;z-index:60`; document.body.append(q);
    q.animate([{ transform: `translate(${cx}px,${cy}px) scale(0) rotate(-90deg)` }, { transform: `translate(${cx}px,${cy}px) scale(1) rotate(0deg)`, offset: .3 }, { transform: `translate(${cx}px,${cy}px) scale(1)`, offset: .45 },
      { transform: `translate(${tx}px,${ty}px) scale(.3)`, opacity: 1, offset: .85 }, { transform: `translate(${tx}px,${ty}px) scale(.15)`, opacity: 0 }], { duration: 1600, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'both' }).finished.then(() => q.remove(), () => q.remove());
    anchor.animate([{ opacity: 0, scale: .8 }, { opacity: 0, scale: .8, offset: .62 }, { opacity: 1, scale: 1 }], { duration: 1900, easing: 'cubic-bezier(.2,.8,.2,1)' });
  };
  try { if (!reduce && !document.documentElement.classList.contains('stop-arrive') && !sessionStorage.getItem('hx-intro') && scrollY < 40) { sessionStorage.setItem('hx-intro', '1'); intro(); } } catch (e) {}
})();
