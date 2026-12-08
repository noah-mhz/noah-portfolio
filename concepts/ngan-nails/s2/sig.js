/* S2 · Pinned sanctuary scene: the section holds still while you scroll. The two photographs start
   stacked in the centre and part to either side, the hand comes into focus, and the headline
   gathers between them. Desktop with motion only; tablets, phones and reduced motion keep the
   normal layout. */
(() => {
  const NG = window.NG || {};
  if (!NG.motion || !matchMedia('(min-width: 1025px)').matches) return;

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
