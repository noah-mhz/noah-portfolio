/* NGÂN NAILS — page motion: headline fit, hero intro, menu photo preview, scroll reveals. */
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
  document.fonts.ready.then(() => { fit(); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
  oneLine.addEventListener('change', fit);

  if (!NG.motion) { root.classList.remove('pre'); return; }

  const S = 'power3.out';

  /* ---------- Hero intro ---------- */
  if (root.classList.contains('pre')) {
    const lines = gsap.utils.toArray('.hero__line');
    const main = document.querySelector('.hero__main');
    const rest = gsap.utils.toArray('.hero__vn, .hero__intro, .hero__scroll');
    gsap.set(main, { clipPath: 'inset(0% 100% 0% 0%)' });
    gsap.set(main.querySelector('img'), { scale: 1.25, xPercent: -6 });
    gsap.set(lines, { clipPath: 'inset(0% 0% 100% 0%)', yPercent: 18 });
    gsap.set('.hero__side, .hero__detail', { autoAlpha: 0, y: 40 });
    gsap.set(rest, { autoAlpha: 0, y: 18 });
    root.classList.remove('pre');

    gsap.timeline({ delay: 0.15 })
      .to(lines, { clipPath: 'inset(0% 0% 0% 0%)', yPercent: 0, duration: 1.9, ease: 'expo.out' }, 0)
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
  gsap.utils.toArray('.craft .ph, .gallery .ph, .sanct .ph').forEach((ph) => {
    const st = { trigger: ph, start: 'top 88%', once: true };
    gsap.from(ph, { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.7, ease: 'expo.inOut', scrollTrigger: st });
    gsap.from(ph.querySelector('img'), { scale: 1.2, duration: 2.3, ease: 'power2.out', scrollTrigger: st });
  });
  reveal('.kicker, .h2, .craft__vn, .craft__body, .menu__note, .gallery__note, .sanct__text, .book__en, .book__row');
  gsap.utils.toArray('.sanct__title span, .book__title span').forEach((el) => {
    gsap.from(el, { yPercent: 60, autoAlpha: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  gsap.from('.craft__facts > div', { autoAlpha: 0, y: 24, duration: 1.1, ease: S, stagger: 0.12, scrollTrigger: { trigger: '.craft__facts', start: 'top 90%', once: true } });
  gsap.from('.look__cap', { autoAlpha: 0, y: 14, duration: 1, ease: S, stagger: 0.1, scrollTrigger: { trigger: '.gallery__grid', start: 'top 75%', once: true } });
  gsap.from('.svc', { autoAlpha: 0, y: 24, duration: 1.1, ease: S, stagger: 0.08, scrollTrigger: { trigger: '.menu__list', start: 'top 85%', once: true } });
  gsap.to('.sanct__hand', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.sanct', start: 'top bottom', end: 'bottom top', scrub: true } });
})();
