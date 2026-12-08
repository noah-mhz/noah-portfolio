/* NGÂN NAILS — signature effects: before/after spotlight (hero), pinned sanctuary scene, halftone lookbook. */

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

/* S2 · Pinned sanctuary scene: the section holds still while you scroll. The two photographs start
   stacked in the centre and part to either side, the hand comes into focus, and the headline
   gathers between them. Desktop with motion only; tablets, phones and reduced motion keep the
   normal layout. */
(() => {
  const NG = window.NG || {};
  if (!NG.motion || !matchMedia('(min-width: 1025px) and (hover: hover)').matches) return;

  const sec = document.querySelector('.sanct');
  sec.classList.add('sanct--stage');
  const veil = document.createElement('span');
  veil.className = 'sanct__veil';
  sec.prepend(veil);

  // main.js already reveals these on scroll; the scene takes them over
  const parts = sec.querySelectorAll('.sanct__title span, .sanct__room, .sanct__hand, .sanct__text, .sanct__room img, .sanct__hand img');
  ScrollTrigger.getAll().forEach((st) => { if (st.trigger && sec.contains(st.trigger)) st.kill(true); });
  gsap.set(parts, { clearProps: 'all' });

  const [line1, line2] = sec.querySelectorAll('.sanct__title span');
  const room = sec.querySelector('.sanct__room');
  const hand = sec.querySelector('.sanct__hand');
  const text = sec.querySelector('.sanct__text');

  gsap.set(line1, { xPercent: -38, opacity: 0.15 });
  gsap.set(line2, { xPercent: 38, opacity: 0.15 });
  gsap.set(room, { scale: 0.86 });
  gsap.set(hand, { scale: 1.06, filter: 'blur(6px)' });
  gsap.set(text, { opacity: 0, y: 24 });

  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: sec, start: 'top top', end: '+=170%', pin: true, scrub: 0.8 },
  })
    .to(room, { xPercent: 52, scale: 1, duration: 1 }, 0)
    .to(room.querySelector('img'), { scale: 1.08, duration: 1 }, 0)
    .to(hand, { xPercent: -205, yPercent: 14, scale: 1, filter: 'blur(0px)', duration: 1 }, 0)
    .to([line1, line2], { xPercent: 0, opacity: 1, duration: 0.8 }, 0.1)
    .to(veil, { opacity: 0.06, duration: 1 }, 0)
    .to(text, { opacity: 1, y: 0, duration: 0.3 }, 0.7);

  ScrollTrigger.refresh();
})();

/* S3 · Halftone lookbook: every lookbook photo is first drawn as a halftone of burgundy dots on ivory
   (dot size follows the photo's darkness). Scrolling it into view grows the dots and then dissolves
   them into the photograph. Pixels are read once per image; drawing happens only while scrolling. */
(() => {
  const NG = window.NG || {};
  if (!NG.motion) return;
  const CELL = 9;
  const INK = '70, 20, 40';
  const PAPER = '245, 234, 227';
  const dpr = Math.min(2, devicePixelRatio || 1);
  const ease = (a, b, t) => Math.min(1, Math.max(0, (t - a) / (b - a)));

  const setup = (img) => {
    const ph = img.closest('.ph');
    const canvas = document.createElement('canvas');
    canvas.className = 'ht';
    canvas.setAttribute('aria-hidden', 'true');
    ph.append(canvas);
    const ctx = canvas.getContext('2d');
    let cells = [];
    let w = 0;
    let h = 0;
    let progress = 0;

    const sample = () => {
      w = ph.clientWidth;
      h = ph.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const cols = Math.ceil(w / CELL);
      const rows = Math.ceil(h / CELL);
      const s = document.createElement('canvas');
      s.width = cols;
      s.height = rows;
      const sc = s.getContext('2d', { willReadFrequently: true });
      // object-fit: cover crop
      const ir = img.naturalWidth / img.naturalHeight;
      const br = w / h;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      if (ir > br) sw = sh * br; else sh = sw / br;
      sc.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, 0, 0, cols, rows);
      const d = sc.getImageData(0, 0, cols, rows).data; // throws if the image has no CORS
      cells = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const light = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
          cells.push(x * CELL + CELL / 2, y * CELL + CELL / 2, 1 - light);
        }
      }
    };

    const draw = () => {
      const grow = 0.35 + 0.65 * ease(0, 0.45, progress);
      const fade = 1 - ease(0.5, 0.95, progress);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (fade <= 0) return;
      ctx.fillStyle = `rgba(${PAPER}, ${fade})`;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = `rgba(${INK}, ${fade})`;
      ctx.beginPath();
      const max = (CELL / 2) * 1.15 * grow;
      for (let i = 0; i < cells.length; i += 3) {
        const r = Math.max(0.6, cells[i + 2] * max);
        ctx.moveTo(cells[i] + r, cells[i + 1]);
        ctx.arc(cells[i], cells[i + 1], r, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    try {
      sample();
    } catch (e) {
      canvas.remove(); // no CORS on this image: show the plain photo
      return;
    }
    draw();
    ScrollTrigger.create({
      trigger: ph, start: 'top 92%', end: 'top 30%', scrub: 0.6,
      onUpdate: (st) => { progress = st.progress; draw(); },
      onRefresh: (st) => { try { sample(); } catch (e) { /* keep last sample */ } progress = st.progress; draw(); },
    });
  };

  document.querySelectorAll('.gallery .look img').forEach((img) => {
    if (img.complete && img.naturalWidth) setup(img);
    else img.addEventListener('load', () => { setup(img); ScrollTrigger.refresh(); }, { once: true });
  });

  // The halftone replaces the plain wipe-in that main.js gives these photos
  ScrollTrigger.getAll().forEach((st) => {
    if (st.vars.id === 'parallax') return;
    if (st.trigger && st.trigger.closest && st.trigger.closest('.gallery__grid') && st.animation) { st.animation.progress(1); st.kill(); }
  });
})();
