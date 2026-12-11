/* Case studies (v3): shared behaviour (theme, header, smooth scroll, reveals, drawn numbers, before/after).
   Page-specific motion listens for the 'case:ready' event, which carries { gsap, lenis, fine }. */
(() => {
  const root = document.documentElement, $$ = (q, c = document) => [...c.querySelectorAll(q)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* theme: the new mode opens from the toggle as a square */
  const opts = $$('.pal button'); let themT;
  const setTheme = (k, from) => {
    const apply = () => { root.dataset.theme = k; opts.forEach((o) => { const on = o.dataset.p === k; o.setAttribute('aria-checked', String(on)); o.tabIndex = on ? 0 : -1; }); };
    try { localStorage.setItem('noah-theme', k); } catch (e) {}
    if (!from || rm || root.dataset.theme === k) return apply();
    if (document.startViewTransition) { const r = from.getBoundingClientRect(), W = innerWidth, H = innerHeight;
      const t = document.startViewTransition(apply);
      t.ready.then(() => root.animate({ clipPath: [`inset(${r.top}px ${W - r.right}px ${H - r.bottom}px ${r.left}px)`, 'inset(0px 0px 0px 0px)'] }, { duration: 950, easing: 'cubic-bezier(.77,0,.18,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
      return; }
    root.classList.add('theming'); clearTimeout(themT); themT = setTimeout(() => root.classList.remove('theming'), 500); apply();
  };
  opts.forEach((o, i) => { o.addEventListener('click', () => setTheme(o.dataset.p, o));
    o.addEventListener('keydown', (e) => { if (/^Arrow/.test(e.key)) { e.preventDefault(); const n = opts[1 - i]; n.focus(); setTheme(n.dataset.p, n); } }); });
  opts.forEach((o) => { const on = o.dataset.p === root.dataset.theme; o.setAttribute('aria-checked', String(on)); o.tabIndex = on ? 0 : -1; });

  /* header slims once you scroll */
  const mast = document.querySelector('.masthead');
  let mastOn = null; /* Lenis' value when it exists: reading scrollY after style writes forces a layout */
  const onMast = () => { const on = (window.lenis ? window.lenis.scroll : scrollY) > 16; if (on !== mastOn) { mastOn = on; mast.classList.toggle('masthead--scrolled', on); } };
  addEventListener('scroll', onMast, { passive: true }); onMast();

  /* before / after: a range input drives the seam (drag, click or arrow keys) */
  $$('.ba').forEach((ba) => { const inp = ba.querySelector('input'); const set = () => ba.style.setProperty('--p', inp.value + '%'); inp.addEventListener('input', set); set(); });

  /* tabs (Voyagaer): each [data-tab] section becomes a tab; without JS the sections read in order */
  $$('[data-tabs]').forEach((box, bi) => {
    const panels = $$(':scope > [data-tab]', box); if (panels.length < 2) return;
    const bar = document.createElement('div'); bar.className = 'tabs__bar'; bar.setAttribute('role', 'tablist'); bar.setAttribute('aria-label', box.dataset.tabs || 'Sections');
    const btns = panels.map((p, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'tabs__btn'; b.setAttribute('role', 'tab'); b.id = `tab-${bi}-${i}`; b.textContent = p.dataset.tab;
      p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', b.id); p.id = p.id || `panel-${bi}-${i}`; b.setAttribute('aria-controls', p.id); bar.append(b); return b; });
    const ind = document.createElement('span'); ind.className = 'tabs__ind'; ind.setAttribute('aria-hidden', 'true'); bar.append(ind);
    const wrap = document.createElement('div'); wrap.className = 'tabs__wrap'; wrap.append(bar); box.prepend(wrap); box.classList.add('is-tabbed');
    let cur = -1;
    const show = (k, focus, scroll) => { if (k === cur) return; cur = k;
      btns.forEach((b, i) => { const on = i === k; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; panels[i].hidden = !on; });
      ind.style.width = btns[k].offsetWidth + 'px'; ind.style.transform = `translateX(${btns[k].offsetLeft}px)`;
      if (focus) btns[k].focus();
      const bb = btns[k], bar0 = bb.parentElement; if (bar0.scrollWidth > bar0.clientWidth) bar0.scrollTo({ left: bb.offsetLeft - 16, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      if (scroll) { const y = box.getBoundingClientRect().top + scrollY - 60; if (scrollY > y) (window.lenis ? window.lenis.scrollTo(y, { duration: 1 }) : scrollTo(0, y)); }
      window.ScrollTrigger && window.ScrollTrigger.refresh();
      dispatchEvent(new CustomEvent('tabs:change', { detail: { panel: panels[k] } })); };
    btns.forEach((b, i) => { b.addEventListener('click', () => show(i, false, true));
      b.addEventListener('keydown', (e) => { let n = null; if (e.key === 'ArrowRight') n = (i + 1) % btns.length; if (e.key === 'ArrowLeft') n = (i - 1 + btns.length) % btns.length; if (e.key === 'Home') n = 0; if (e.key === 'End') n = btns.length - 1; if (n !== null) { e.preventDefault(); show(n, true, false); } }); });
    show(0); addEventListener('resize', () => { const b = btns[cur]; ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`; });
    document.fonts && document.fonts.ready.then(() => { const b = btns[cur]; ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`; });
  });

  /* screens open large; Esc or Close returns focus to the screen */
  const lb = document.querySelector('.lb');
  if (lb) { const lbImg = lb.querySelector('img'), lbCap = lb.querySelector('[data-lb-cap]'), lbClose = lb.querySelector('.lb__close'); let from = null;
    const close = () => { lb.hidden = true; root.style.overflow = ''; window.lenis && window.lenis.start(); from && from.focus(); };
    $$('.shot').forEach((b) => b.addEventListener('click', () => { from = b; const i = b.querySelector('img'); lbImg.src = i.currentSrc || i.src; lbImg.alt = i.alt; lbCap.textContent = b.dataset.cap || '';
      lb.hidden = false; root.style.overflow = 'hidden'; window.lenis && window.lenis.stop(); lb.querySelector('.lb__img').scrollTop = 0; lbClose.focus(); }));
    lbClose.addEventListener('click', close); lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    addEventListener('keydown', (e) => { if (!lb.hidden && (e.key === 'Escape')) close(); if (!lb.hidden && e.key === 'Tab') { e.preventDefault(); lbClose.focus(); } }); }

  const fallback = () => {
    root.classList.remove('gsw');
    const els = $$('.rv');
    if (rm || !('IntersectionObserver' in window)) return els.forEach((e) => e.classList.add('in'));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    els.forEach((e) => io.observe(e));
  };

  addEventListener('DOMContentLoaded', () => {
    if (!root.classList.contains('gsw') || !window.gsap || !window.ScrollTrigger) return fallback();
    const hasSplit = !!window.SplitText;
    gsap.registerPlugin(ScrollTrigger, ...(hasSplit ? [SplitText] : []));
    root.classList.add('gs'); root.classList.remove('gsw');
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const SX = (el, o) => { const r = SplitText.create(el, o); (r.masks || []).forEach((m) => m.classList.add('sxm')); return r; };

    let lenis = null;
    if (window.Lenis) {
      lenis = new Lenis({ lerp: .085, smoothWheel: true, wheelMultiplier: .9 }); window.lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
      document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (!a || a.hasAttribute('data-pf-open')) return; const id = a.getAttribute('href');
        const t = id === '#top' ? 0 : document.querySelector(id); if (t === null) return; e.preventDefault(); lenis.scrollTo(t, { offset: id === '#top' ? 0 : -72, duration: 1.4 }); });
    }

    /* wordmark: the lockup folds to the shutter mark once you scroll; hover opens it */
    { const logo = document.querySelector('.brand'), parts = [...logo.querySelectorAll('.logo__rest')].map((r) => [r, r.querySelector('.logo__restin')]); let folded = false, held = false;
      const set = (fold) => { const d = fold ? .8 : .9; logo.classList.toggle('is-folded', fold);
        parts.forEach(([rest, inner]) => { const w = inner.getBoundingClientRect().width;
          gsap.to(rest, { width: fold ? 0 : w, duration: d, ease: 'expo.inOut', overwrite: true, onComplete: () => { if (!fold) gsap.set(rest, { clearProps: 'width' }); } });
          gsap.to(inner, { x: fold ? -w : 0, duration: d, ease: 'expo.inOut', overwrite: true }); }); };
      const sync = () => { const n = (lenis ? lenis.scroll : scrollY) > 120 && !held; if (n !== folded) { folded = n; set(n); } };
      addEventListener('scroll', sync, { passive: true }); sync();
      if (fine) { logo.addEventListener('pointerenter', () => { held = true; sync(); }); logo.addEventListener('pointerleave', () => { held = false; sync(); }); } }

    const prog = document.createElement('span'); prog.className = 'prog'; mast.append(prog);
    gsap.to(prog, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });

    /* headings rise letter by letter */
    $$('[data-split]').forEach((el) => {
      const lines = el.dataset.split === 'lines';
      const c = hasSplit ? SX(el, { type: lines ? 'lines' : 'words,chars', mask: lines ? 'lines' : 'words', aria: 'auto' })[lines ? 'lines' : 'chars'] : [el];
      gsap.from(c, { yPercent: 115, duration: 1.2, ease: 'expo.out', stagger: lines ? .08 : .016, delay: el.closest('.hero') ? .15 : 0, scrollTrigger: el.closest('.hero') ? null : { trigger: el, start: 'top 90%', once: true } });
    });
    /* plates wipe open as they come up; the photo settles */
    $$('[data-plate]').forEach((p) => { const f = p.querySelector('.plate__f') || p, img = f.querySelector('img');
      /* time-based: clip-path repaints, so it runs once per entry rather than on every scroll frame */
      const tl = gsap.timeline({ scrollTrigger: { trigger: p, start: 'top 92%', toggleActions: 'play none none reverse' } })
        .fromTo(f, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' });
      if (img) tl.fromTo(img, { scale: 1.22 }, { scale: 1.02, duration: 2, ease: 'expo.out' }, .15); });
    $$('.rv').forEach((el) => gsap.from(el, { autoAlpha: 0, y: 28, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));

    /* outline numbers draw on entry and erase on exit */
    const NS = 'http://www.w3.org/2000/svg';
    $$('[data-draw]').forEach((el) => {
      const svg = document.createElementNS(NS, 'svg'), t = document.createElementNS(NS, 'text'); svg.setAttribute('class', 'numsvg'); svg.setAttribute('aria-hidden', 'true'); t.textContent = el.textContent.trim(); svg.append(t);
      const place = () => { const m = document.createElement('i'); m.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; el.append(m); const y = m.getBoundingClientRect().top - el.getBoundingClientRect().top; m.remove(); t.setAttribute('x', 0); t.setAttribute('y', y.toFixed(1)); };
      el.classList.add('is-drawn-num'); el.append(svg); document.fonts.ready.then(place); addEventListener('resize', place);
      const L = parseFloat(getComputedStyle(el).fontSize) * 26; gsap.set(t, { strokeDasharray: L, strokeDashoffset: L });
      const draw = () => gsap.to(t, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', overwrite: true }), erase = () => gsap.to(t, { strokeDashoffset: L, duration: 1, ease: 'power2.in', overwrite: true });
      ScrollTrigger.create({ trigger: el, start: 'top 88%', end: 'bottom 8%', onEnter: draw, onEnterBack: draw, onLeave: erase, onLeaveBack: erase });
    });
    /* footer rises from under the page */
    gsap.fromTo('.next > .container', { yPercent: -22 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.next', start: 'top bottom', end: () => document.querySelector('.next').offsetHeight > innerHeight ? 'top top' : 'bottom bottom', scrub: true } });

    addEventListener('tabs:change', (e) => { $$('[data-plate] .plate__f, [data-plate].plate__f, .rv', e.detail.panel).forEach((el) => gsap.set(el, { clearProps: 'clipPath,opacity,visibility,transform' })); $$('[data-plate] img', e.detail.panel).forEach((i) => gsap.set(i, { scale: 1.02 })); });
    /* square cursor replaces the native one; labels over screens; states by delegation (form, lightbox, tabs included) */
    if (fine) {
      root.classList.add('vc');
      const cur = document.createElement('div'); cur.className = 'vcur'; cur.setAttribute('aria-hidden', 'true'); cur.innerHTML = '<div class="vcur__b"><span></span></div>'; document.body.append(cur);
      const lab = cur.querySelector('span');
      const cx = gsap.quickTo(cur, 'x', { duration: .12, ease: 'power3.out' }), cy = gsap.quickTo(cur, 'y', { duration: .12, ease: 'power3.out' });
      addEventListener('pointermove', (e) => { cx(e.clientX); cy(e.clientY); cur.classList.add('is-in'); }, { passive: true });
      document.documentElement.addEventListener('pointerleave', () => cur.classList.remove('is-in'));
      document.addEventListener('pointerover', (e) => { const t = e.target; if (!t.closest) return;
        const shot = t.closest('.shot'), next = t.closest('.next__big');
        const txt = t.closest('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=submit]), textarea, [contenteditable=true]');
        const lnk = !txt && !shot && !next && t.closest('a, button, select, label, summary, [role=tab], [role=radio], [tabindex="0"], input[type=checkbox], input[type=radio], input[type=range]');
        const ba = t.closest('.ba');
        const lbl = shot ? 'Open ↗' : next ? 'Next ↗' : ba ? '← Drag →' : '';
        if (lbl) { lab.textContent = lbl; cur.style.setProperty('--lw', (lbl.length * 7.4 + 30) + 'px'); }
        cur.classList.toggle('is-label', !!lbl); cur.classList.toggle('is-text', !!txt); cur.classList.toggle('is-link', !!lnk && !lbl); });
      addEventListener('pointerdown', () => cur.classList.add('is-down')); addEventListener('pointerup', () => cur.classList.remove('is-down'));
    }
    dispatchEvent(new CustomEvent('case:ready', { detail: { gsap, lenis, fine, SX: hasSplit ? SX : null } }));
    document.fonts.ready.then(() => ScrollTrigger.refresh()); addEventListener('load', () => ScrollTrigger.refresh());
  });
})();
