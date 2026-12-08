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
  document.querySelectorAll('.svc').forEach((item) => {
    const summary = item.querySelector('summary');
    const body = item.querySelector('.svc__body');
    summary.addEventListener('click', (e) => {
      if (!hasGsap || reduced) return;
      e.preventDefault();
      const opening = !item.open;
      if (opening) {
        item.open = true;
        gsap.fromTo(body, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.7, ease: 'power3.out', clearProps: 'height,opacity' });
      } else {
        gsap.to(body, { height: 0, opacity: 0, duration: 0.5, ease: 'power3.inOut', onComplete: () => { item.open = false; gsap.set(body, { clearProps: 'height,opacity' }); } });
      }
      item.classList.toggle('is-open', opening);
    });
    item.addEventListener('toggle', () => item.classList.toggle('is-open', item.open));
  });

  /* ---------- Lookbook viewer ---------- */
  const looks = [...document.querySelectorAll('[data-look]')];
  const dlg = document.querySelector('.viewer');
  if (looks.length && dlg && dlg.showModal) {
    const img = dlg.querySelector('img');
    const title = dlg.querySelector('.viewer__title');
    const count = dlg.querySelector('.viewer__count');
    let at = 0;
    const show = (i) => {
      at = (i + looks.length) % looks.length;
      const a = looks[at];
      img.src = a.href;
      img.alt = a.querySelector('img').alt;
      title.textContent = a.dataset.look;
      count.textContent = `${String(at + 1).padStart(2, '0')} / ${String(looks.length).padStart(2, '0')}`;
      if (hasGsap && !reduced) gsap.fromTo(img, { opacity: 0, scale: 1.03 }, { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' });
    };
    looks.forEach((a, i) => a.addEventListener('click', (e) => {
      e.preventDefault();
      show(i);
      dlg.showModal();
      if (lenis) lenis.stop();
    }));
    dlg.addEventListener('close', () => { if (lenis) lenis.start(); });
    dlg.querySelector('[data-prev]').addEventListener('click', () => show(at - 1));
    dlg.querySelector('[data-next]').addEventListener('click', () => show(at + 1));
    dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
  }

  window.NG = { lenis, reduced, motion: hasGsap && !reduced, say };
})();
