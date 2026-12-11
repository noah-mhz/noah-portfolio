/* Navigation bar (homepage, case studies, concepts page). At the top: logo left, links in an outlined capsule in the middle,
   the Singapore clock and "Start a project" on the right. Past 120px on screens 1024px and up it condenses into one floating
   capsule: the logo (folded to its O), the links and the button slide together over a shared background (.hb-bg) and the clock
   fades. The links' text rolls into an accent copy on hover; an accent pill slides to the current section's link (the page
   marks it with .is-active). Positions for the capsule are worked out here and handed to CSS as variables; CSS animates. */
(() => {
  const head = document.querySelector('.masthead.hb'); if (!head) return;
  const inner = head.querySelector('.masthead__inner'), brand = inner.querySelector('.brand'), nav = inner.querySelector('.hb-links'),
    right = inner.querySelector('.hb-right'), cta = inner.querySelector('.hb-cta'), pill = nav.querySelector('.hb-pill'),
    clock = inner.querySelector('.hb-clock time'), links = [...nav.querySelectorAll('a')];
  const wide = matchMedia('(min-width: 1024px)');

  /* hover roll: the label and an accent copy that slides up into its place */
  links.forEach((a) => { const t = a.textContent.trim(); a.innerHTML = `<span class="hb-t">${t}</span><span class="hb-t2" aria-hidden="true">${t}</span>`; });

  /* Singapore time */
  const tick = () => { if (clock) clock.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Singapore', hour: '2-digit', minute: '2-digit' }); };
  tick(); setInterval(tick, 20000);

  /* the capsule: where the logo, links and button go, and the background's extent (offsets ignore transforms) */
  const layout = () => {
    if (!wide.matches) return;
    const pad = 8, gap = 10, o = brand.querySelector('.lg-s'), sc = brand.querySelector('.brand__name') ? .864 : 1, oW = o ? parseFloat(getComputedStyle(o).width) * 1.15 * sc + 2 : 30;
    const nW = nav.offsetWidth, cW = cta.offsetWidth, total = pad + oW + gap + nW + gap + cW + pad;
    const left = (inner.clientWidth - total) / 2;
    const set = (k, v) => inner.style.setProperty(k, v.toFixed(1) + 'px');
    set('--hb-b', left + pad - brand.offsetLeft);
    set('--hb-n', left + pad + oW + gap - nav.offsetLeft);
    set('--hb-r', left + pad + oW + gap + nW + gap - (right.offsetLeft + cta.offsetLeft));
    set('--hb-l', left); set('--hb-w', total);
  };
  const place = () => { const a = links.find((l) => l.classList.contains('is-active'));
    if (!a) { pill.style.opacity = 0; return; }
    pill.style.opacity = 1; pill.style.transform = `translateX(${a.offsetLeft}px)`; pill.style.width = a.offsetWidth + 'px'; };

  let cap = null;
  const sync = () => { const on = wide.matches && (window.lenis ? window.lenis.scroll : scrollY) > 120;
    if (on !== cap) { cap = on; if (on) layout(); head.classList.toggle('hb-cap', on); } };
  let q = 0; addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; sync(); }); }, { passive: true });
  const re = () => { layout(); place(); };
  addEventListener('resize', re); wide.addEventListener('change', () => { cap = null; sync(); re(); });
  document.fonts && document.fonts.ready.then(re); addEventListener('load', re);
  new MutationObserver(place).observe(nav, { subtree: true, attributes: true, attributeFilter: ['class'] });
  re(); sync();
})();
