/* Concepts: live previews on hover (fine pointers) and a viewer for each homepage (desktop / phone). */
(() => {
  const $$ = (q, c = document) => [...c.querySelectorAll(q)];
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches, rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rows = $$('.cx-row');

  /* viewer */
  const view = document.querySelector('.cx-view'), vf = view.querySelector('iframe'), vt = view.querySelector('h2'), vnew = view.querySelector('[data-newtab]');
  const segs = $$('.cx-seg button', view), close = view.querySelector('.cx-view__close'); let from = null;
  const setMode = (m) => { view.classList.toggle('is-phone', m === 'phone'); segs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === m))); };
  segs.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
  const open = (a) => { from = a; vt.textContent = a.dataset.name; vnew.href = a.href; vf.title = `${a.dataset.name}, homepage concept`; vf.src = a.href;
    setMode('desktop'); view.hidden = false; document.documentElement.style.overflow = 'hidden'; window.lenis && window.lenis.stop(); close.focus(); };
  const shut = () => { if (view.hidden) return; view.hidden = true; vf.src = 'about:blank'; document.documentElement.style.overflow = ''; window.lenis && window.lenis.start(); from && from.focus(); };
  close.addEventListener('click', shut);
  addEventListener('keydown', (e) => { if (!view.hidden && e.key === 'Escape') shut();
    if (!view.hidden && e.key === 'Tab') { const f = $$('button:not([hidden]), a[href]', view).filter((x) => x.offsetParent); const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } });
  $$('.cx-a, .cx-alt a').forEach((a) => a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return; e.preventDefault(); open(a); }));

  /* live preview: one iframe per homepage, made on first hover and kept, scaled from 1440 × 900 */
  if (!fine) return;
  const prev = document.querySelector('.cx-prev'), win = prev.querySelector('.cx-prev__win'), url = prev.querySelector('[data-url]'), load = prev.querySelector('.cx-prev__load');
  const frames = new Map(); let cur = null, shown = false, lx = 0, ly = 0;
  const scale = () => { const s = win.clientWidth / 1440; frames.forEach((f) => { f.style.transform = `scale(${s})`; }); };
  addEventListener('resize', scale);
  const frameFor = (href) => { let f = frames.get(href); if (f) return f;
    f = document.createElement('iframe'); f.src = href; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true'); f.setAttribute('inert', ''); f.title = '';
    f.addEventListener('load', () => { try { const d = f.contentDocument, st = d.createElement('style'); st.textContent = 'html,body{scrollbar-width:none}html::-webkit-scrollbar,body::-webkit-scrollbar{display:none}'; d.head.append(st); } catch (e) {} f.classList.add('ready'); if (f.classList.contains('on')) load.hidden = true; });
    win.append(f); frames.set(href, f); scale(); return f; };
  const G = () => window.gsap;
  let qx, qy, qr;
  const place = (x, y) => { const w = prev.offsetWidth, h = prev.offsetHeight; const px = x + 28 + w > innerWidth ? x - w - 28 : x + 28; const py = Math.min(innerHeight - h - 12, Math.max(12, y - h / 2));
    if (G() && !rm) { qx = qx || G().quickTo(prev, 'x', { duration: .6, ease: 'power3.out' }); qy = qy || G().quickTo(prev, 'y', { duration: .6, ease: 'power3.out' }); qr = qr || G().quickTo(prev, 'rotation', { duration: .5, ease: 'power3.out' });
      if (!shown) { G().set(prev, { x: px, y: py }); } qx(px); qy(py); qr(Math.max(-6, Math.min(6, (x - lx) * .5))); }
    else prev.style.transform = `translate(${px}px, ${py}px)`; lx = x; ly = y; };
  const show = (row, e) => { const a = row.querySelector('.cx-a'), href = a.href; cur = row;
    rows.forEach((r) => r.classList.toggle('on', r === row)); row.parentElement.classList.add('is-hover');
    const f = frameFor(href); frames.forEach((x) => x.classList.toggle('on', x === f)); load.hidden = f.classList.contains('ready');
    url.textContent = a.getAttribute('href'); prev.querySelector('[data-pname]').textContent = a.dataset.name;
    place(e.clientX, e.clientY);
    if (!shown) { shown = true; prev.style.visibility = 'visible'; G() && !rm ? G().fromTo(prev, { opacity: 0, scale: .92 }, { opacity: 1, scale: 1, duration: .45, ease: 'expo.out', overwrite: 'auto' }) : (prev.style.opacity = 1); } };
  const hide = (row) => { if (cur !== row) return; cur = null; row.classList.remove('on'); row.parentElement.classList.remove('is-hover');
    setTimeout(() => { if (cur) return; shown = false; G() && !rm ? G().to(prev, { opacity: 0, scale: .94, duration: .3, ease: 'power3.in', overwrite: 'auto', onComplete: () => { if (!shown) prev.style.visibility = 'hidden'; } }) : (prev.style.opacity = 0, prev.style.visibility = 'hidden'); qr && qr(0); }, 60); };
  rows.forEach((r) => { r.addEventListener('pointerenter', (e) => show(r, e)); r.addEventListener('pointermove', (e) => { if (cur === r) place(e.clientX, e.clientY); }); r.addEventListener('pointerleave', () => hide(r)); });
})();
