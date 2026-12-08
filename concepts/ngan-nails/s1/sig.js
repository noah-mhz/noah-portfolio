/* S1 · Before / after spotlight: a circle follows the pointer over the main hero photo and shows the
   bare nails underneath. Touch screens get a split to drag. Set data-before on .hero__main to the
   salon's matched "before" photo; without it the demo shows the same photo bare and colourless. */
(() => {
  const main = document.querySelector('.hero__main');
  const base = main.querySelector('img');
  const NG = window.NG || {};

  const ba = document.createElement('div');
  ba.className = 'ba';
  const before = document.createElement('img');
  before.alt = '';
  before.decoding = 'async';
  if (main.dataset.before) before.src = main.dataset.before;
  else { before.src = base.currentSrc || base.src; ba.classList.add('ba--demo'); }
  ba.append(before);
  base.after(ba);

  const tag = document.createElement('span');
  tag.className = 'ba__tag';
  tag.textContent = 'Before';
  const hint = document.createElement('span');
  hint.className = 'ba__hint';
  main.append(tag, hint);

  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (fine) {
    hint.textContent = 'Hover · before and after';
    const s = { x: 0, y: 0, r: 0 };
    const paint = () => {
      ba.style.clipPath = `circle(${s.r}px at ${s.x}px ${s.y}px)`;
      tag.style.transform = `translate(${s.x + s.r * 0.72}px, ${s.y + s.r * 0.72}px)`;
    };
    const tween = (vars) => (NG.motion ? gsap.to(s, { ...vars, duration: 0.9, ease: 'power3.out', overwrite: 'auto', onUpdate: paint }) : (Object.assign(s, vars), paint()));
    main.addEventListener('pointerenter', (e) => {
      const r = main.getBoundingClientRect();
      s.x = e.clientX - r.left; s.y = e.clientY - r.top;
      main.classList.add('is-on');
      tween({ r: r.width * 0.26 });
      if (NG.motion) gsap.to(tag, { opacity: 1, duration: 0.5 }); else tag.style.opacity = 1;
    });
    main.addEventListener('pointermove', (e) => {
      const r = main.getBoundingClientRect();
      tween({ x: e.clientX - r.left, y: e.clientY - r.top });
    });
    main.addEventListener('pointerleave', () => {
      main.classList.remove('is-on');
      tween({ r: 0 });
      if (NG.motion) gsap.to(tag, { opacity: 0, duration: 0.4 }); else tag.style.opacity = 0;
    });
    return;
  }

  // Touch: drag the split
  hint.textContent = 'Drag · before and after';
  ba.classList.add('ba--split');
  tag.remove();
  const handle = document.createElement('span');
  handle.className = 'ba__handle';
  handle.setAttribute('role', 'slider');
  handle.setAttribute('aria-label', 'Before and after');
  handle.tabIndex = 0;
  main.append(handle);
  main.style.cursor = 'auto';
  let pct = 50;
  const set = (p) => {
    pct = Math.min(100, Math.max(0, p));
    ba.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    handle.style.left = `${pct}%`;
    handle.setAttribute('aria-valuenow', String(Math.round(pct)));
  };
  set(50);
  const move = (e) => { const r = main.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
  handle.addEventListener('pointerdown', (e) => {
    handle.setPointerCapture(e.pointerId);
    main.classList.add('is-on');
    handle.addEventListener('pointermove', move);
  });
  handle.addEventListener('pointerup', () => handle.removeEventListener('pointermove', move));
  handle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') set(pct - 5);
    if (e.key === 'ArrowRight') set(pct + 5);
  });
})();
