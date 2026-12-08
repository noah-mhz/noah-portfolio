/* NGÂN NAILS — page motion: headline and wordmark fit, service name roll, hero intro,
   menu photo preview, scroll-read paragraph, photo parallax, scroll reveals.
   Phones and tablets also get: Ritual steps as cards that stack while you scroll, a burgundy
   panel that lifts off the Craft photo, and Sanctuary photos that drift apart. */
(() => {
  const NG = window.NG || {};
  const root = document.documentElement;
  const stage = document.querySelector('.hero__stage');
  const line = document.querySelector('.hero__title .hero__line');

  // Fit the one-line headline (desktop and tablet) to its width, after the fonts load.
  const oneLine = matchMedia('(min-width: 761px)');
  const fit = () => {
    stage.style.removeProperty('--fs');
    if (!oneLine.matches) return;
    const cqw = stage.clientWidth / 100;
    const fs = parseFloat(getComputedStyle(line).fontSize) / cqw;
    const tw = parseFloat(getComputedStyle(stage).getPropertyValue('--tw'));
    stage.style.setProperty('--fs', `${((fs * tw) / (line.getBoundingClientRect().width / cqw)).toFixed(3)}cqw`);
  };
  // Fit the footer wordmark edge to edge
  const foot = document.querySelector('.foot');
  const giant = document.querySelector('.foot__giant');
  const giantText = giant.querySelector('span');
  const fitGiant = () => {
    giant.style.removeProperty('font-size');
    const inner = foot.clientWidth - parseFloat(getComputedStyle(foot).paddingLeft) * 2;
    const fs = parseFloat(getComputedStyle(giant).fontSize);
    giant.style.fontSize = `${((fs * inner) / giantText.offsetWidth).toFixed(2)}px`;
  };
  document.fonts.ready.then(() => { fit(); fitGiant(); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
  oneLine.addEventListener('change', fit);
  addEventListener('resize', () => { clearTimeout(fitGiant.t); fitGiant.t = setTimeout(fitGiant, 150); });

  // Split text into spans. Graphemes keep Vietnamese letters and their marks together.
  const seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter('vi', { granularity: 'grapheme' }) : null;
  const chars = (str) => (seg ? [...seg.segment(str)].map((s) => s.segment) : [...str]);
  const splitChars = (el, cls = 'c', start = 0) => {
    let i = start;
    el.innerHTML = el.textContent.split(' ').map((word) => `<span class="wd">${chars(word).map((ch) => `<span class="${cls}" style="--i:${i++}">${ch}</span>`).join('')}</span>`).join(' ');
    return i;
  };

  // Service names: Vietnamese rolls to English on hover, letter by letter
  document.querySelectorAll('.roll').forEach((roll) => {
    roll.querySelectorAll(':scope > span').forEach((part) => splitChars(part));
    roll.classList.add('is-split');
  });

  // Phones and tablets
  const touch = matchMedia('(max-width: 1024px), (hover: none)').matches;
  const cards = matchMedia('(max-width: 1024px) and (min-height: 540px), (hover: none) and (min-height: 540px)').matches;
  if (cards) root.classList.add('ritual-cards');

  if (!NG.motion) {
    root.classList.remove('pre');
    document.addEventListener('ng:lang', () => { if (window.ScrollTrigger) ScrollTrigger.refresh(); });
    return;
  }

  const S = 'power3.out';

  /* ---------- Hero intro ---------- */
  if (root.classList.contains('pre')) {
    const lines = gsap.utils.toArray('.hero__line');
    lines.forEach((l) => splitChars(l, 'ch'));
    const letters = lines.map((l) => l.querySelectorAll('.ch'));
    const main = document.querySelector('.hero__main');
    const rest = gsap.utils.toArray('.hero__vn, .hero__intro, .hero__scroll');
    gsap.set(main, { clipPath: 'inset(0% 100% 0% 0%)' });
    gsap.set(main.querySelector('img'), { scale: 1.25, xPercent: -6 });
    gsap.set(lines, { clipPath: 'inset(-25% -4% 0% -4%)' });
    letters.forEach((set) => gsap.set(set, { yPercent: 105 }));
    gsap.set('.hero__side, .hero__detail', { autoAlpha: 0, y: 40 });
    gsap.set(rest, { autoAlpha: 0, y: 18 });
    root.classList.remove('pre');

    gsap.timeline({ delay: 0.15 })
      // Title and its ivory echo rise letter by letter, in step
      .to(letters[0], { yPercent: 0, duration: 1.5, ease: 'expo.out', stagger: 0.045 }, 0)
      .to(letters[1], { yPercent: 0, duration: 1.5, ease: 'expo.out', stagger: 0.045 }, 0)
      .set(lines, { clearProps: 'clipPath' })
      .to(main, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.9, ease: 'expo.inOut' }, 0.5)
      .to(main.querySelector('img'), { scale: 1, xPercent: 0, duration: 2.6, ease: 'power2.out' }, 0.6)
      .to('.hero__side, .hero__detail', { autoAlpha: 1, y: 0, duration: 1.5, ease: S, stagger: 0.18 }, 1.2)
      .to(rest, { autoAlpha: 1, y: 0, duration: 1.2, ease: S, stagger: 0.1 }, 1.5);
  }

  /* ---------- Menu: photo that follows the pointer ---------- */
  const peek = document.querySelector('.menu__peek');
  if (peek && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const img = peek.querySelector('img');
    const x = gsap.quickTo(peek, 'x', { duration: 0.9, ease: 'power3.out' });
    const y = gsap.quickTo(peek, 'y', { duration: 0.9, ease: 'power3.out' });
    document.querySelectorAll('.svc').forEach((svc) => {
      const sum = svc.querySelector('summary');
      sum.addEventListener('pointerenter', (e) => {
        img.src = svc.dataset.preview;
        gsap.set(peek, { x: e.clientX + 32, y: e.clientY - 140 });
        peek.classList.add('is-on');
        gsap.to(peek, { opacity: 1, scale: 1, duration: 0.6, ease: S, overwrite: 'auto' });
      });
      sum.addEventListener('pointermove', (e) => { x(e.clientX + 32); y(e.clientY - 140); });
      sum.addEventListener('pointerleave', () => gsap.to(peek, { opacity: 0, scale: 0.96, duration: 0.5, ease: S, overwrite: 'auto', onComplete: () => peek.classList.remove('is-on') }));
    });
  }

  /* ---------- Scroll ---------- */
  const reveal = (targets, vars) => gsap.utils.toArray(targets).forEach((el) => {
    gsap.from(el, { autoAlpha: 0, y: 40, duration: 1.3, ease: S, ...vars, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  gsap.utils.toArray(touch ? '.gallery .ph, .sanct .ph' : '.craft .ph, .gallery .ph, .sanct .ph').forEach((ph) => {
    const st = { trigger: ph, start: 'top 88%', once: true };
    gsap.from(ph, { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.7, ease: 'expo.inOut', scrollTrigger: st });
    gsap.from(ph.querySelector('img'), { scale: 1.2, duration: 2.3, ease: 'power2.out', scrollTrigger: st });
  });
  // Touch: a burgundy panel lifts off the Craft photo from the bottom up as it scrolls in
  if (touch) {
    const ph = document.querySelector('.craft__photo');
    const veil = document.createElement('span');
    veil.className = 'ph__veil';
    ph.append(veil);
    const st = { trigger: ph, start: 'top 92%', end: 'top 38%', scrub: 0.6 };
    gsap.fromTo(veil, { scaleY: 1 }, { scaleY: 0, ease: 'none', scrollTrigger: st });
    gsap.fromTo(ph.querySelector('img'), { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: st });
  }

  // The philosophy reads in, word by word, at scroll pace (rebuilt when the language changes)
  const body = document.querySelector('.craft__body');
  let readIn = null;
  const buildReadIn = () => {
    if (readIn) { readIn.scrollTrigger.kill(); readIn.kill(); }
    body.innerHTML = body.textContent.trim().split(/\s+/).map((w) => `<span class="wd">${w}</span>`).join(' ');
    readIn = gsap.fromTo(body.querySelectorAll('.wd'), { opacity: 0.16 }, {
      opacity: 1, ease: 'none', stagger: 0.1,
      scrollTrigger: { trigger: body, start: 'top 82%', end: 'bottom 52%', scrub: 0.6 },
    });
  };
  buildReadIn();
  document.addEventListener('ng:lang', () => { buildReadIn(); fitGiant(); ScrollTrigger.refresh(); });

  // Footer wordmark settles to full size as you arrive
  gsap.fromTo(giant, { scale: 0.88, yPercent: 8 }, { scale: 1, yPercent: 0, ease: 'none', scrollTrigger: { trigger: giant, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 } });

  reveal('.kicker, .h2, .craft__vn, .ritual__vn, .ritual__lede, .menu__note, .gallery__note, .sanct__text, .book__en, .book__row');
  gsap.utils.toArray('.sanct__title span, .book__title span').forEach((el) => {
    gsap.from(el, { yPercent: 60, autoAlpha: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  gsap.from('.craft__facts > div', { autoAlpha: 0, y: 24, duration: 1.1, ease: S, stagger: 0.12, scrollTrigger: { trigger: '.craft__facts', start: 'top 90%', once: true } });
  gsap.from('.look__cap', { autoAlpha: 0, y: 14, duration: 1, ease: S, stagger: 0.1, scrollTrigger: { trigger: '.gallery__grid', start: 'top 75%', once: true } });
  if (cards) {
    // The Ritual as cards: each step slides up over the last, which settles back; the line along the
    // top of each card fills a quarter more, and its photo eases into place
    const steps = gsap.utils.toArray('.step');
    steps.forEach((step, k) => {
      const arrive = { trigger: step, start: 'top bottom', end: 'top 30%', scrub: 0.6 };
      gsap.fromTo(step, { '--p': k }, { '--p': k + 1, ease: 'none', scrollTrigger: arrive });
      gsap.fromTo(step.querySelector('.ph > img'), { scale: 1.16, yPercent: 8 }, { scale: 1, yPercent: 0, ease: 'none', scrollTrigger: arrive });
      const next = steps[k + 1];
      if (next) gsap.to(step, { scale: 0.94, '--fade': 0.45, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 30%', scrub: 0.6 } });
    });
  } else {
    // The Ritual: the line draws across as the steps arrive
    gsap.fromTo('.ritual__steps', { '--draw': 0 }, { '--draw': 1, ease: 'none', scrollTrigger: { trigger: '.ritual__steps', start: 'top 85%', end: 'top 35%', scrub: 0.6 } });
    gsap.from('.step', { autoAlpha: 0, y: 40, duration: 1.3, ease: S, stagger: 0.14, scrollTrigger: { trigger: '.ritual__steps', start: 'top 80%', once: true } });
  }
  gsap.from('.svc', { autoAlpha: 0, y: 24, duration: 1.1, ease: S, stagger: 0.08, scrollTrigger: { trigger: '.menu__list', start: 'top 85%', once: true } });
  // Photos drift slowly inside their frames (the pinned Sanctuary scene on desktop moves on its own)
  const pinnedSanct = matchMedia('(min-width: 1025px) and (hover: hover)').matches;
  gsap.utils.toArray('.craft .ph > img, .ritual .ph > img, .gallery .ph > img, .sanct .ph > img').forEach((img) => {
    if (pinnedSanct && img.closest('.sanct')) return;
    if (cards && img.closest('.ritual')) return;
    img.classList.add('px');
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { id: 'parallax', trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Lookbook hover zoom through GSAP, so it combines with the parallax on the same photo
  document.querySelectorAll('.look').forEach((look) => {
    const img = look.querySelector('.ph > img');
    look.addEventListener('pointerenter', () => gsap.to(img, { scale: 1.05, duration: 1.4, ease: 'power3.out', overwrite: 'auto' }));
    look.addEventListener('pointerleave', () => gsap.to(img, { scale: 1, duration: 1.2, ease: 'power3.out', overwrite: 'auto' }));
  });

  gsap.to('.sanct__hand', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.sanct', start: 'top bottom', end: 'bottom top', scrub: true } });

  // Phones and tablets: a lighter Sanctuary scene without pinning. The two photos start close and
  // drift apart, and the headline lines slide in from either side, as you scroll past.
  if (!pinnedSanct) {
    const st = { trigger: '.sanct', start: 'top 85%', end: 'center 40%', scrub: 0.8 };
    gsap.fromTo('.sanct__room', { xPercent: 7 }, { xPercent: -3, ease: 'none', scrollTrigger: st });
    gsap.fromTo('.sanct__hand', { xPercent: -14 }, { xPercent: 4, ease: 'none', scrollTrigger: st });
    const [l1, l2] = gsap.utils.toArray('.sanct__title span');
    gsap.fromTo(l1, { xPercent: -10 }, { xPercent: 0, ease: 'none', scrollTrigger: st });
    gsap.fromTo(l2, { xPercent: 10 }, { xPercent: 0, ease: 'none', scrollTrigger: st });
  }
})();
