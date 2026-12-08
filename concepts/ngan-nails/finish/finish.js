/* NGÂN NAILS — finish preview behaviour and the on/off bar. */
(() => {
  const root = document.documentElement;
  const NG = window.NG || {};
  const on = { grade: true, blur: true, shift: true, type: true };

  /* 2 · Blur-up: a tiny blurred copy sits behind each photo until the real one has loaded */
  const tiny = (src) => src.replace(/w=\d+/, 'w=40').replace(/q=\d+/, 'q=40') + '&blur=60';
  const photos = [...document.querySelectorAll('.ph > img')].filter((img) => img.src);
  photos.forEach((img) => {
    img.parentElement.style.backgroundImage = `url("${tiny(img.src)}")`;
    const done = () => img.classList.add('is-in');
    if (img.complete && img.naturalWidth) done();
    else img.addEventListener('load', done, { once: true });
  });

  /* 3 · Colour shift: the page takes on each section's colour as it arrives */
  const ink = { ivory: '#F5EAE3', rose: '#D9B4BA', wine: '#461428' };
  const tone = (sec) => (sec.classList.contains('sanct') ? ink.rose : sec.classList.contains('book') ? ink.wine : ink.ivory);
  const paint = (c) => {
    if (!on.shift) return;
    if (NG.motion) gsap.to(document.body, { backgroundColor: c, duration: 1.1, ease: 'power2.inOut', overwrite: 'auto' });
    else document.body.style.backgroundColor = c;
  };
  if (window.ScrollTrigger) {
    document.querySelectorAll('main section, .foot').forEach((sec) => {
      ScrollTrigger.create({ trigger: sec, start: 'top 55%', end: 'bottom 55%', onToggle: (st) => { if (st.isActive) paint(tone(sec)); } });
    });
  }

  /* Bar */
  const apply = () => Object.keys(on).forEach((k) => root.classList.toggle(`fx-${k}`, on[k]));
  apply();
  document.querySelectorAll('[data-fx]').forEach((btn) => btn.addEventListener('click', () => {
    const k = btn.dataset.fx;
    on[k] = !on[k];
    btn.setAttribute('aria-pressed', String(on[k]));
    apply();
    if (k === 'shift' && !on.shift) { if (window.gsap) gsap.killTweensOf(document.body); document.body.style.backgroundColor = ''; }
    if (k === 'shift' && on.shift) ScrollTrigger.getAll().forEach((st) => { if (st.isActive && st.trigger && st.trigger.matches('main section, .foot')) paint(tone(st.trigger)); });
    if (k === 'type') { if (window.ScrollTrigger) ScrollTrigger.refresh(); }
  }));
})();
