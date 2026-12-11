/* Section dots (homepage, case studies, concepts page; computers with a mouse only). Replaces the scrollbar with one dot per
   section down the right edge, built from every [data-dot="Name"] on the page. The section you're in stretches into an accent
   pill and shows its name while you scroll; hovering the column shows all the names; clicking a dot goes to that section
   (a hidden tab panel, as on Voyagaer, is opened through its tab first). Touch screens keep their normal scrolling. */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const start = () => {
    const items = [...document.querySelectorAll('[data-dot]')];
    if (items.length < 3) return;
    const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nav = document.createElement('nav'); nav.className = 'sdots'; nav.setAttribute('aria-label', 'Page sections');
    nav.innerHTML = items.map((el, i) => `<button type="button" data-i="${i}"><span>${el.dataset.dot}</span><i aria-hidden="true"></i></button>`).join('');
    document.body.append(nav); root.classList.add('sdots-on');
    const dots = [...nav.children];

    /* where each section starts (re-measured on resize, load, fonts and ScrollTrigger refreshes; pins move things) */
    /* a closed tab panel has no position, so it never counts as the section you're in; the open one does */
    let tops = [];
    const measure = () => { tops = items.map((el) => (el.getClientRects().length ? el.getBoundingClientRect().top + scrollY : Infinity)); sync(); };
    let cur = -1;
    const sync = () => { const y = scrollY + innerHeight * .4; let k = 0; tops.forEach((t, i) => { if (y >= t - 1) k = i; });
      if (k !== cur) { cur = k; dots.forEach((d, i) => { const on = i === k; d.classList.toggle('is-cur', on); if (on) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); }); } };

    let q = 0, hideT = 0;
    addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; sync(); });
      nav.classList.add('is-moving'); clearTimeout(hideT); hideT = setTimeout(() => nav.classList.remove('is-moving'), 1200); }, { passive: true });
    addEventListener('resize', measure); addEventListener('load', measure);
    document.fonts && document.fonts.ready.then(measure);
    if (window.ScrollTrigger) ScrollTrigger.addEventListener('refresh', measure);
    addEventListener('tabs:change', () => setTimeout(measure, 60));
    setTimeout(measure, 1500);

    const go = (i) => { let el = items[i];
      if (!el.getClientRects().length && el.id) { const tab = document.querySelector(`[aria-controls="${el.id}"]`); if (tab) { tab.click(); el = el.closest('[data-tabs]') || el; } }
      const L = window.lenis;
      if (L && L.scrollTo) L.scrollTo(el, { offset: i === 0 ? -9999 : -80, duration: calm ? 0 : 1.3, easing: (x) => 1 - Math.pow(1 - x, 4) });
      else el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
      setTimeout(measure, calm ? 50 : 1400); };
    dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
    measure();
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
})();
