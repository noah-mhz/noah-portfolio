/* Iris page change (v3 pages, motion allowed): an internal link click grows the shutter's colour from the pointer to cover
   the screen, then navigates; the next page opens out of its logo O (a hole that widens from the header shutter).
   The head script on each page reads sessionStorage `noah-iris` and adds html.iris-in so the cover is there at first paint. */
(() => {
  const KEY = 'noah-iris', root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const accent = () => getComputedStyle(root).getPropertyValue('--copper').trim() || '#3449D8';
  const layer = (bg) => { const d = document.createElement('div'); d.className = 'iris'; d.setAttribute('aria-hidden', 'true');
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483646;pointer-events:none;background:' + bg; document.body.append(d); return d; };
  let going = false;

  const go = (href, e, el) => {
    if (going) return; going = true;
    if (calm) { location.href = href; return; }
    let x = e && e.detail !== 0 ? e.clientX : NaN, y = e && e.detail !== 0 ? e.clientY : NaN;
    if (!(x >= 0) || !(y >= 0)) { const r = (el || document.body).getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
    if (window.NoahCursor && NoahCursor.busy) NoahCursor.busy();
    const c = accent(), R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 2;
    if (/^\/(work\/[^/]+\/|concepts\/)?$/.test(new URL(href, location.href).pathname)) try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), c })); } catch (err) {}
    const d = layer(c), leave = () => { location.href = href; };
    if (!d.animate) return leave();
    const a = d.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }], { duration: 560, easing: 'cubic-bezier(.7,0,.25,1)', fill: 'forwards' });
    a.onfinish = leave; setTimeout(leave, 1200);
  };
  window.NoahIris = { go };

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download') || a.hasAttribute('data-pf-open') || a.hasAttribute('data-no-iris')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || !/^https?:$/.test(u.protocol)) return;
    if (u.pathname === location.pathname && u.search === location.search) return;
    if (/\.[a-z0-9]{2,5}$/i.test(u.pathname) && !/\.html?$/i.test(u.pathname)) return;
    e.preventDefault(); go(u.href, e, a);
  });

  /* arrival: the page opens out of its logo O */
  const arrive = () => {
    if (!root.classList.contains('iris-in')) return;
    const c = getComputedStyle(root).getPropertyValue('--iris').trim() || accent();
    const o = document.querySelector('.brand .lg-s'), r = o && o.getBoundingClientRect();
    const x = r && r.width ? r.left + r.width / 2 : innerWidth / 2, y = r && r.width ? r.top + r.height / 2 : 40;
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 2, r0 = r && r.width ? r.width * .3 : 6;
    const d = layer(c); root.classList.remove('iris-in');
    if (!d.animate) { d.remove(); return; }
    let reg = false; try { CSS.registerProperty({ name: '--ir', syntax: '<length>', inherits: false, initialValue: '0px' }); reg = true; } catch (err) { reg = !!(err && err.name === 'InvalidModificationError'); }
    let an;
    if (reg) { const m = `radial-gradient(circle at ${x}px ${y}px, transparent var(--ir), #000 calc(var(--ir) + .5px))`;
      d.style.maskImage = m; d.style.webkitMaskImage = m;
      an = d.animate([{ '--ir': '0px' }, { '--ir': r0 + 'px', offset: .12 }, { '--ir': R + 'px' }], { duration: 780, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards', delay: 60 }); }
    else an = d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' });
    an.onfinish = () => d.remove(); setTimeout(() => d.remove(), 1500);
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', arrive); else arrive();
  addEventListener('pageshow', (e) => { if (e.persisted) { going = false; root.classList.remove('iris-in'); document.querySelectorAll('.iris').forEach((d) => d.remove()); } });
})();
