/* Page transitions (every page): the full stop carries you between pages.
   Leaving: an apricot square grows from where you clicked until it fills the screen, then the page changes.
   Arriving: the page opens under a full-screen square, which shrinks into this page's own full stop
   (case-study title, the hero's full stop, or the wordmark dot). Reduced motion, new tabs, modified clicks: plain links. */
(() => {
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches, KEY = 'stop-go', root = document.documentElement;
  const sq = (r) => { const el = document.createElement('div'); el.className = 'pt-sq'; el.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.w}px`; document.body.append(el); return el; };
  const cover = () => { const d = Math.hypot(innerWidth, innerHeight) * 1.05; return { x: innerWidth / 2 - d / 2, y: innerHeight / 2 - d / 2, w: d }; };
  // Arriving
  const arrive = () => {
    let go = null; try { go = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch (e) {}
    root.classList.remove('stop-arrive');
    if (!go || REDUCE) return;
    const target = [...document.querySelectorAll('[data-stop-target], .head h1 i, #slot, .case__title .dotp__sq, .logo__dot, .logo i')].map((e) => e.getBoundingClientRect()).find((r) => r.width > 2 && r.top > 0 && r.bottom < innerHeight);
    const c = cover(), el = sq(c);
    const t = target ? { x: target.left, y: target.top, w: target.width } : { x: innerWidth / 2 - 8, y: innerHeight / 2 - 8, w: 16 };
    el.animate([{ left: c.x + 'px', top: c.y + 'px', width: c.w + 'px', height: c.w + 'px', rotate: '0deg' },
      { left: t.x + 'px', top: t.y + 'px', width: t.w + 'px', height: t.w + 'px', rotate: '0deg', offset: .92 },
      { left: t.x + 'px', top: t.y + 'px', width: t.w + 'px', height: t.w + 'px', opacity: 0 }], { duration: 760, easing: 'cubic-bezier(.7, 0, .2, 1)', fill: 'forwards' })
      .finished.then(() => el.remove(), () => el.remove());
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', arrive); else arrive();
  addEventListener('pageshow', (e) => { if (e.persisted) document.querySelectorAll('.pt-sq').forEach((x) => x.remove()); });
  // Leaving
  addEventListener('click', (e) => {
    if (REDUCE || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]'); if (!a || a.target === '_blank' || a.hasAttribute('download') || a.hasAttribute('data-pf-open')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || /\.(pdf|png|jpe?g|webp|zip)$/i.test(u.pathname)) return;
    if (u.pathname === location.pathname) return;   // same page (anchors): normal behaviour
    e.preventDefault();
    try { sessionStorage.setItem(KEY, '1'); } catch (err) {}
    const s = 14, el = sq({ x: e.clientX - s / 2, y: e.clientY - s / 2, w: s }), c = cover();
    el.animate([{ left: e.clientX - s / 2 + 'px', top: e.clientY - s / 2 + 'px', width: s + 'px', height: s + 'px' },
      { left: c.x + 'px', top: c.y + 'px', width: c.w + 'px', height: c.w + 'px' }], { duration: 440, easing: 'cubic-bezier(.7, 0, .84, 0)', fill: 'forwards' })
      .finished.then(() => { location.href = u.href; });
    setTimeout(() => { location.href = u.href; }, 700);   // never trap the click
  });
})();
