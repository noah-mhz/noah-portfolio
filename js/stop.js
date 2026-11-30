/* Case studies: the travelling full stop (as on the homepage). One square travels to the full stop of the section
   you're reading; every other section title keeps an outline where its stop would be. When no title is on screen
   it waits on the wordmark's dot. Press it for a list of the sections. Reduced motion: it jumps instead of travelling. */
(() => {
  const heads = [...document.querySelectorAll('main .sec h2, main .sec__head h2')].filter((h, i, a) => a.indexOf(h) === i);
  if (!heads.length) return;
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const head = document.querySelector('.head h1');
  const txt = (el) => { const c = el.cloneNode(true); c.querySelectorAll('br').forEach((b) => b.replaceWith(' ')); return c.textContent.replace(/\s+/g, ' ').trim(); };
  const items = [{ name: head ? txt(head) : 'Top', slot: head && head.querySelector('i'), el: document.querySelector('.head') || document.body }]
    .concat(heads.map((h) => { const s = document.createElement('span'); s.className = 'cs-slot'; s.setAttribute('aria-hidden', 'true'); h.append(s);
      return { name: txt(h), slot: s, el: h.closest('section') || h }; }));
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'cs-stop'; btn.setAttribute('aria-haspopup', 'true'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'cs-index');
  const idx = document.createElement('nav'); idx.className = 'cs-index'; idx.id = 'cs-index'; idx.hidden = true; idx.setAttribute('aria-label', 'Jump to a section');
  idx.innerHTML = items.map((it, i) => `<a href="#" data-k="${i}">${it.name.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))}</a>`).join('');
  document.body.append(btn, idx);
  const links = [...idx.querySelectorAll('a')], dot = document.querySelector('.logo i');
  let cur = 0, x = -40, y = -40, s = 12, first = true, label = '';
  const current = () => { const mid = innerHeight * .42; let k = 0; items.forEach((it, i) => { if (it.el.getBoundingClientRect().top < mid) k = i; }); return k; };
  const tick = () => {
    requestAnimationFrame(tick);
    cur = current();
    items.forEach((it, i) => it.slot && it.slot.classList && it.slot.classList.toggle('is-here', i === cur));
    let t; const r = items[cur].slot && items[cur].slot.getBoundingClientRect();
    if (r && r.width > 2 && r.top > 70 && r.bottom < innerHeight - 4) t = [r.left, r.top, r.width];
    else { const d = dot.getBoundingClientRect(); t = [d.left, d.top, d.width]; }
    const k = REDUCE || first ? 1 : .2; first = false;
    const nx = x + (t[0] - x) * k, v = nx - x; x = nx; y += (t[1] - y) * k; s += (t[2] - s) * k;
    const st = REDUCE ? 1 : 1 + Math.min(Math.abs(v) / 28, .8);
    btn.style.width = btn.style.height = s.toFixed(2) + 'px';
    btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${st.toFixed(3)}, ${(1 / Math.sqrt(st)).toFixed(3)})`;
    if (items[cur].name !== label) { label = items[cur].name; btn.setAttribute('aria-label', `Sections. You're at ${label}`); }
  };
  requestAnimationFrame(tick);
  const place = () => { const r = btn.getBoundingClientRect(), w = idx.offsetWidth, h = idx.offsetHeight;
    idx.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + 'px';
    idx.style.top = (r.bottom + 12 + h < innerHeight ? r.bottom + 12 : Math.max(12, r.top - h - 12)) + 'px'; };
  const open = () => { links.forEach((a, i) => a.toggleAttribute('aria-current', i === cur)); idx.hidden = false; btn.setAttribute('aria-expanded', 'true'); place(); (links[cur] || links[0]).focus({ preventScroll: true }); };
  const close = (f) => { if (idx.hidden) return; idx.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (f) btn.focus({ preventScroll: true }); };
  btn.addEventListener('click', () => (idx.hidden ? open() : close()));
  idx.addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const it = items[+a.dataset.k]; close(true);
    const yy = it.el.getBoundingClientRect().top + scrollY - 80; window.lenis ? lenis.scrollTo(yy, { duration: 1.2 }) : scrollTo({ top: yy, behavior: REDUCE ? 'auto' : 'smooth' }); });
  idx.addEventListener('keydown', (e) => { const i = links.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); links[(i + 1) % links.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); links[(i - 1 + links.length) % links.length].focus(); }
    else if (e.key === 'Escape') close(true); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') close(true); });
  addEventListener('click', (e) => { if (!idx.hidden && !idx.contains(e.target) && e.target !== btn) close(); });
})();
