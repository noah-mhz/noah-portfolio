/*
 * NGÂN NAILS — page behaviour.
 * Language (Vietnamese by default, English on request), settings, demo links, menu,
 * current-section links, service accordion, lookbook viewer, smooth scroll, touch feedback.
 * Page motion lives in main.js and uses window.NG.
 */
(() => {
  const cfg = window.NGAN || {};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!window.gsap;
  const root = document.documentElement;
  root.classList.add('js');
  if (hasGsap && !reduced) root.classList.add('motion');

  /* ---------- Language ----------
     The markup is Vietnamese. Elements with data-en carry their English text (data-en-alt and data-en-label
     for alt text and aria-label). Elements marked data-swap show the other language as a subtitle. */
  const LANG_KEY = 'ngan-lang';
  let lang = 'vi';
  try { if (localStorage.getItem(LANG_KEY) === 'en') lang = 'en'; } catch (e) { /* storage blocked */ }
  const tr = (pair) => (pair && typeof pair === 'object' ? pair[lang] || pair.vi : pair);
  const T = {
    book: { vi: 'Trang mẫu — đường dẫn đặt lịch được cài trong js/config.js', en: 'Sample homepage — the booking link is set in js/config.js' },
    social: { vi: (n) => `Trang mẫu — thêm đường dẫn ${n} trong js/config.js`, en: (n) => `Sample homepage — add the ${n} link in js/config.js` },
    call: { vi: 'Trang mẫu — thêm số điện thoại của salon trong js/config.js', en: 'Sample homepage — add the salon’s phone number in js/config.js' },
    map: { vi: 'Trang mẫu — thêm đường dẫn Google Maps của salon trong js/config.js', en: 'Sample homepage — add the salon’s Google Maps link in js/config.js' },
  };
  const textEls = [...document.querySelectorAll('[data-en]')];
  textEls.forEach((el) => { el.dataset.vi = el.textContent; });
  const altEls = [...document.querySelectorAll('[data-en-alt]')];
  altEls.forEach((el) => { el.dataset.viAlt = el.alt; });
  const labelEls = [...document.querySelectorAll('[data-en-label]')];
  labelEls.forEach((el) => { el.dataset.viLabel = el.getAttribute('aria-label'); });

  const fillCfg = () => {
    document.querySelectorAll('[data-cfg]').forEach((el) => {
      const v = tr(cfg[el.dataset.cfg]);
      if (typeof v === 'string' && v) el.textContent = v;
    });
    document.querySelectorAll('[data-cfg-hours]').forEach((list) => {
      if (!Array.isArray(cfg.hours)) return;
      list.replaceChildren(...cfg.hours.map(([days, time]) => {
        const row = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = tr(days);
        dd.textContent = tr(time);
        row.append(dt, dd);
        return row;
      }));
    });
  };

  const applyLang = (next, initial) => {
    lang = next;
    root.lang = lang;
    textEls.forEach((el) => { el.textContent = lang === 'en' ? el.dataset.en : el.dataset.vi; });
    altEls.forEach((el) => { el.alt = lang === 'en' ? el.dataset.enAlt : el.dataset.viAlt; });
    labelEls.forEach((el) => el.setAttribute('aria-label', lang === 'en' ? el.dataset.enLabel : el.dataset.viLabel));
    document.querySelectorAll('[data-swap]').forEach((el) => { el.lang = lang === 'en' ? 'vi' : 'en'; });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    fillCfg();
    if (!initial) document.dispatchEvent(new CustomEvent('ng:lang', { detail: lang }));
  };
  applyLang(lang, true);
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.lang === lang) return;
      try { localStorage.setItem(LANG_KEY, btn.dataset.lang); } catch (e) { /* storage blocked */ }
      applyLang(btn.dataset.lang, false);
    });
  });

  /* ---------- Demo note ---------- */
  const note = document.createElement('p');
  note.className = 'demo-note';
  note.setAttribute('role', 'status');
  document.body.append(note);
  let noteTimer;
  const say = (text) => {
    note.textContent = text;
    note.classList.add('is-on');
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => note.classList.remove('is-on'), 3200);
  };

  /* ---------- Links from the settings ---------- */
  const external = (a, url) => { a.href = url; a.target = '_blank'; a.rel = 'noopener'; };
  document.querySelectorAll('[data-book-final]').forEach((a) => {
    if (cfg.bookingUrl) external(a, cfg.bookingUrl);
    else a.addEventListener('click', (e) => { e.preventDefault(); say(T.book[lang]); });
  });
  document.querySelectorAll('[data-social]').forEach((a) => {
    const url = cfg.social && cfg.social[a.dataset.social];
    if (url) external(a, url);
    else a.addEventListener('click', (e) => { e.preventDefault(); say(T.social[lang](a.dataset.social)); });
  });
  // Tap to call / tap for directions (shown on phones and tablets)
  document.querySelectorAll('[data-call]').forEach((a) => {
    if (cfg.phoneTel) a.href = `tel:${cfg.phoneTel.replace(/[^\d+]/g, '')}`;
    else a.addEventListener('click', (e) => { e.preventDefault(); say(T.call[lang]); });
  });
  document.querySelectorAll('[data-map]').forEach((a) => {
    if (cfg.mapsUrl) external(a, cfg.mapsUrl);
    else a.addEventListener('click', (e) => { e.preventDefault(); say(T.map[lang]); });
  });

  /* ---------- Touch: pressed things give a little under the finger ---------- */
  if (matchMedia('(hover: none)').matches) {
    const PRESS = '.btn, .act, .look, .nav__links a, .foot__col a, .lang button, .viewer__bar button';
    let pressed = null;
    const release = () => { if (pressed) pressed.classList.remove('is-pressed'); pressed = null; };
    addEventListener('pointerdown', (e) => {
      const el = e.target.closest && e.target.closest(PRESS);
      if (!el) return;
      release();
      pressed = el;
      el.classList.add('is-pressed');
    }, { passive: true });
    ['pointerup', 'pointercancel', 'scroll'].forEach((t) => addEventListener(t, release, { passive: true }));
  }

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduced) {
    lenis = new Lenis({ duration: 1.25, easing: (t) => 1 - Math.pow(1 - t, 4), touchMultiplier: 1.4 });
    if (hasGsap && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const header = document.querySelector('.nav');
  const offset = () => -((header && header.offsetHeight) || 0);
  const go = (target) => {
    if (lenis) lenis.scrollTo(target === 0 ? 0 : target.getBoundingClientRect().top + scrollY + offset());
    else if (target === 0) scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  /* ---------- Menu (below the desktop breakpoint) ---------- */
  const menuBtn = document.querySelector('.nav__menu');
  const menu = document.getElementById('nav-links');
  const setMenu = (open) => {
    if (!menuBtn) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    root.classList.toggle('menu-open', open);
    if (lenis) open ? lenis.stop() : lenis.start();
  };
  if (menuBtn) {
    menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
    addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  }

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = id === 'top' ? 0 : document.getElementById(id);
      if (target === null) return;
      e.preventDefault();
      setMenu(false);
      go(target);
      if (id && id !== 'top') history.replaceState(null, '', `#${id}`);
    });
  });

  // Current section in the navigation
  const navLinks = [...document.querySelectorAll('.nav__links a')];
  const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    navLinks.forEach((l) => l.setAttribute('aria-current', String(l.getAttribute('href') === `#${en.target.id}`)));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main > section[id], footer[id]').forEach((s) => spy.observe(s));

  /* ---------- Service accordion ---------- */
  const touchMenu = matchMedia('(max-width: 1024px), (hover: none)').matches;
  const setSvc = (item, open) => {
    if (open === item.open && !item.classList.contains('is-closing')) return;
    const body = item.querySelector('.svc__body');
    item.classList.toggle('is-open', open);
    if (!hasGsap || reduced) { item.open = open; return; }
    gsap.killTweensOf(body);
    if (open) {
      item.classList.remove('is-closing');
      item.open = true;
      gsap.fromTo(body, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: touchMenu ? 1.3 : 0.7, ease: touchMenu ? 'power2.inOut' : 'power3.out', clearProps: 'height,opacity' });
    } else {
      item.classList.add('is-closing');
      gsap.to(body, { height: 0, opacity: 0, duration: touchMenu ? 1.1 : 0.5, ease: touchMenu ? 'power2.inOut' : 'power3.inOut', onComplete: () => { item.open = false; item.classList.remove('is-closing'); gsap.set(body, { clearProps: 'height,opacity' }); } });
    }
  };
  const services = [...document.querySelectorAll('.svc')];
  const list = document.querySelector('.menu__list');

  if (!touchMenu) {
    // Desktop: click to open, one row at a time is not enforced
    services.forEach((item) => {
      item.querySelector('summary').addEventListener('click', (e) => {
        e.preventDefault();
        setSvc(item, !item.classList.contains('is-open'));
      });
    });
  } else if (services.length && list) {
    // Phones and tablets: every row stays open, nothing changes height. A burgundy band glides to the
    // row at the middle of the screen, and that row's photo fades in.
    root.classList.add('menu-band');
    services.forEach((item) => {
      item.open = true;
      item.querySelector('summary').addEventListener('click', (e) => e.preventDefault());
      item.querySelector('summary').tabIndex = -1;
      const thumb = document.createElement('img');
      thumb.className = 'svc__thumb';
      thumb.alt = '';
      thumb.loading = 'lazy';
      thumb.decoding = 'async';
      thumb.src = item.dataset.preview;
      item.querySelector('.svc__body').append(thumb);
    });
    const bar = document.createElement('span');
    bar.className = 'menu__band';
    bar.setAttribute('aria-hidden', 'true');
    list.prepend(bar);
    let here = null;
    const place = () => {
      if (!here) return;
      bar.style.transform = `translateY(${here.offsetTop}px)`;
      bar.style.height = `${here.offsetHeight}px`;
    };
    const setHere = (item) => {
      if (item === here) return;
      if (here) here.classList.remove('is-here');
      here = item;
      if (!here) { list.classList.remove('has-band'); return; }
      here.classList.add('is-here');
      if (!list.classList.contains('has-band')) {
        // First arrival: jump into place, then fade in, so the band doesn't slide in from the top
        bar.classList.add('no-move');
        place();
        bar.getBoundingClientRect();
        bar.classList.remove('no-move');
        list.classList.add('has-band');
      } else place();
    };
    // A line across the middle of the screen decides the row
    const line = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) setHere(en.target); }), { rootMargin: '-50% 0px -50% 0px' });
    services.forEach((item) => line.observe(item));
    new IntersectionObserver(([en]) => { if (!en.isIntersecting) setHere(null); }, { rootMargin: '-50% 0px -50% 0px' }).observe(list);
    if ('ResizeObserver' in window) new ResizeObserver(place).observe(list);
    document.addEventListener('ng:lang', place);
  }

  /* ---------- Lookbook viewer: the photo grows from its place in the grid ---------- */
  const looks = [...document.querySelectorAll('[data-look]')];
  const dlg = document.querySelector('.viewer');
  if (looks.length && dlg && dlg.showModal) {
    const img = dlg.querySelector('img');
    const title = dlg.querySelector('.viewer__title');
    const flip = hasGsap && !reduced;
    let at = 0;
    let busy = false;

    const show = (i, fade) => {
      at = (i + looks.length) % looks.length;
      const a = looks[at];
      const thumb = a.querySelector('img');
      img.src = thumb.currentSrc || thumb.src;
      const big = new Image();
      big.onload = () => { if (looks[at] === a) img.src = a.href; };
      big.src = a.href;
      img.alt = thumb.alt;
      title.textContent = lang === 'en' ? a.dataset.lookEn : a.dataset.look;
      if (fade && flip) gsap.fromTo(img, { opacity: 0, scale: 1.03 }, { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' });
    };

    // Where the photo sits inside the viewer (object-fit: contain inside the padded box)
    const fitted = (thumb) => {
      const r = img.getBoundingClientRect();
      const cs = getComputedStyle(img);
      const box = {
        left: r.left + parseFloat(cs.paddingLeft), top: r.top + parseFloat(cs.paddingTop),
        width: r.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight),
        height: r.height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom),
      };
      const ratio = (thumb.naturalWidth || 4) / (thumb.naturalHeight || 5);
      const width = Math.min(box.width, box.height * ratio);
      const height = width / ratio;
      return { left: box.left + (box.width - width) / 2, top: box.top + (box.height - height) / 2, width, height };
    };
    const ghost = (thumb, from) => {
      const g = thumb.cloneNode();
      g.removeAttribute('srcset');
      g.removeAttribute('style');
      g.src = thumb.currentSrc || thumb.src;
      g.className = 'viewer__ghost';
      Object.assign(g.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
      dlg.append(g);
      return g;
    };
    const rectOf = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, top: r.top, width: r.width, height: r.height }; };
    const visible = (r) => r.top + r.height > 0 && r.top < innerHeight;

    const open = (i) => {
      show(i, false);
      dlg.showModal();
      if (lenis) lenis.stop();
      if (!flip) return;
      busy = true;
      const thumb = looks[at].querySelector('img');
      const g = ghost(thumb, rectOf(thumb.parentElement));
      gsap.set(img, { opacity: 0 });
      gsap.fromTo(dlg, { backgroundColor: 'rgba(36, 9, 20, 0)' }, { backgroundColor: 'rgba(36, 9, 20, .94)', duration: 0.9, ease: 'power2.out', clearProps: 'backgroundColor' });
      gsap.fromTo(dlg.querySelector('.viewer__bar'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.5, ease: 'power3.out' });
      gsap.to(g, {
        ...fitted(thumb), duration: 1.05, ease: 'expo.inOut',
        onComplete: () => { gsap.set(img, { opacity: 1 }); g.remove(); busy = false; },
      });
    };

    const close = () => {
      if (!flip) { dlg.close(); return; }
      if (busy) return;
      busy = true;
      const thumb = looks[at].querySelector('img');
      const target = rectOf(thumb.parentElement);
      const onScreen = visible(target);
      const g = ghost(thumb, fitted(thumb));
      gsap.set(img, { opacity: 0 });
      gsap.to(dlg.querySelector('.viewer__bar'), { opacity: 0, duration: 0.3 });
      gsap.to(dlg, { backgroundColor: 'rgba(36, 9, 20, 0)', duration: 0.8, ease: 'power2.inOut' });
      gsap.to(g, {
        ...(onScreen ? target : { opacity: 0 }), duration: 0.9, ease: 'expo.inOut',
        onComplete: () => {
          dlg.close();
          g.remove();
          gsap.set([dlg, img, dlg.querySelector('.viewer__bar')], { clearProps: 'all' });
          busy = false;
        },
      });
    };

    looks.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); open(i); }));
    dlg.addEventListener('close', () => { if (lenis) lenis.start(); });
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    dlg.querySelector('[data-prev]').addEventListener('click', () => show(at - 1, true));
    dlg.querySelector('[data-next]').addEventListener('click', () => show(at + 1, true));
    dlg.querySelector('[data-close]').addEventListener('click', close);
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target === img) close(); });
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(at - 1, true);
      if (e.key === 'ArrowRight') show(at + 1, true);
    });
  }

  window.NG = { lenis, reduced, motion: hasGsap && !reduced, say, lang: () => lang };
})();
