/*
 * NGÂN NAILS — page behaviour.
 * Settings, demo links, menu, current-section links, language switch, service accordion,
 * lookbook viewer, smooth scroll. Page motion lives in main.js and uses window.NG.
 */
(() => {
  const cfg = window.NGAN || {};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!window.gsap;
  const root = document.documentElement;
  root.classList.add('js');
  if (hasGsap && !reduced) root.classList.add('motion');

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

  /* ---------- Settings into the page ---------- */
  document.querySelectorAll('[data-cfg]').forEach((el) => {
    const v = cfg[el.dataset.cfg];
    if (typeof v === 'string' && v) el.textContent = v;
  });
  document.querySelectorAll('[data-cfg-hours]').forEach((list) => {
    if (!Array.isArray(cfg.hours)) return;
    list.replaceChildren(...cfg.hours.map(([days, time]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = days;
      dd.textContent = time;
      row.append(dt, dd);
      return row;
    }));
  });

  document.querySelectorAll('[data-book-final]').forEach((a) => {
    if (cfg.bookingUrl) {
      a.href = cfg.bookingUrl;
      a.target = '_blank';
      a.rel = 'noopener';
    } else {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        say('Sample homepage — the booking link is set in js/config.js');
      });
    }
  });
  document.querySelectorAll('[data-social]').forEach((a) => {
    const url = cfg.social && cfg.social[a.dataset.social];
    if (url) {
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
    } else {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        say(`Sample homepage — add the ${a.dataset.social} link in js/config.js`);
      });
    }
  });

  /* ---------- Language switch (visual only) ---------- */
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.lang').querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      if (btn.dataset.lang === 'vi') say('Sample homepage — the Vietnamese version would follow');
    });
  });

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
  services.forEach((item) => {
    item.querySelector('summary').addEventListener('click', (e) => {
      e.preventDefault();
      item.dataset.user = '1'; // a tap takes over from the scroll behaviour for this row
      setSvc(item, !item.classList.contains('is-open'));
    });
  });

  // Phones and tablets: a row opens as it reaches the middle of the screen and closes as it leaves,
  // until that row has been tapped
  if (services.length && 'IntersectionObserver' in window && touchMenu) {
    const band = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.target.dataset.user) return;
      if (en.isIntersecting) services.forEach((s) => { if (s !== en.target && !s.dataset.user) setSvc(s, false); });
      setSvc(en.target, en.isIntersecting);
    }), { rootMargin: '-42% 0px -48% 0px' });
    services.forEach((item) => band.observe(item));
  }

  /* ---------- Lookbook viewer: the photo grows from its place in the grid ---------- */
  const looks = [...document.querySelectorAll('[data-look]')];
  const dlg = document.querySelector('.viewer');
  if (looks.length && dlg && dlg.showModal) {
    const img = dlg.querySelector('img');
    const title = dlg.querySelector('.viewer__title');
    const count = dlg.querySelector('.viewer__count');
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
      title.textContent = a.dataset.look;
      count.textContent = `${String(at + 1).padStart(2, '0')} / ${String(looks.length).padStart(2, '0')}`;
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

  window.NG = { lenis, reduced, motion: hasGsap && !reduced, say };
})();
