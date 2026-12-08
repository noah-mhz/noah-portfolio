/* NGÂN NAILS — the nail scrollbar (desktop with a mouse).
   A drawn almond nail travels down a hairline rail with a tick for each section. Its manicure changes
   with the section you're in, using the lookbook's own finishes. Drag the nail or the rail to scroll;
   click a tick to jump. The native bar hides only once this is running; phones keep their own. */
(() => {
  const NG = window.NG || {};
  const lenis = NG.lenis;
  if (!matchMedia('(min-width: 1025px) and (hover: hover) and (pointer: fine)').matches) return;

  const SECTIONS = [
    ['top', 'Beauty in Bloom', 'Glossy nude', 'nude'],
    ['story', 'The Craft of Touch', 'Soft French', 'french'],
    ['ritual', 'The Ritual', 'Pearlescent jelly', 'pearl'],
    ['services', 'The Menu', 'Blush aura', 'aura'],
    ['gallery', 'The Lookbook', 'Chrome accent', 'chrome'],
    ['sanctuary', 'A Sanctuary', 'Hand-painted botanical', 'botanical'],
    ['book', 'Book', 'Burgundy and gold', 'wine'],
    ['contact', 'Contact', 'Burgundy half moon', 'moon'],
  ];

  // Almond nail, tip up, 24 × 54 units
  const NAIL = 'M12 0C19.2 0 24 8.6 24 20.5V47c0 3.9-3.1 7-7 7H7c-3.9 0-7-3.1-7-7V20.5C0 8.6 4.8 0 12 0Z';
  const svg = `<svg viewBox="-3 -3 30 60" aria-hidden="true">
  <defs>
   <clipPath id="sbn-clip"><path d="${NAIL}"/></clipPath>
   <linearGradient id="sbn-side" x1="0" x2="1"><stop offset="0" stop-color="#2a0a17" stop-opacity=".28"/><stop offset=".22" stop-color="#2a0a17" stop-opacity="0"/><stop offset=".78" stop-color="#2a0a17" stop-opacity="0"/><stop offset="1" stop-color="#2a0a17" stop-opacity=".32"/></linearGradient>
   <linearGradient id="sbn-base" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a0a17" stop-opacity=".16"/></linearGradient>
   <linearGradient id="sbn-pearl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7E6EC"/><stop offset=".35" stop-color="#EAD9F0"/><stop offset=".6" stop-color="#F6E3D9"/><stop offset="1" stop-color="#E9D4DE"/></linearGradient>
   <radialGradient id="sbn-aura" cx=".5" cy=".55" r=".62"><stop offset="0" stop-color="#C9607A"/><stop offset=".45" stop-color="#DE9AA9"/><stop offset="1" stop-color="#F0D5CF"/></radialGradient>
   <linearGradient id="sbn-chrome" x1="0" x2="1"><stop offset="0" stop-color="#8E8A92"/><stop offset=".3" stop-color="#F4F2F6"/><stop offset=".55" stop-color="#A9A4AE"/><stop offset=".8" stop-color="#EDEAF0"/><stop offset="1" stop-color="#7F7A84"/></linearGradient>
   <linearGradient id="sbn-gold" x1="0" x2="1"><stop offset="0" stop-color="#B58B4C"/><stop offset=".5" stop-color="#EBD39A"/><stop offset="1" stop-color="#A97B3E"/></linearGradient>
  </defs>
  <path d="${NAIL}" fill="none" stroke="#461428" stroke-opacity=".22" stroke-width="2.2" transform="translate(0 .6)"/>
  <g clip-path="url(#sbn-clip)">
   <g class="sbn" data-d="nude"><rect width="24" height="54" fill="#DDB3A4"/></g>
   <g class="sbn" data-d="french"><rect width="24" height="54" fill="#EFD3C9"/><path d="M-1 17C5 10.5 19 10.5 25 17V-1H-1Z" fill="#FBF7F3"/></g>
   <g class="sbn" data-d="pearl"><rect width="24" height="54" fill="url(#sbn-pearl)"/><circle cx="7" cy="16" r=".6" fill="#fff" opacity=".9"/><circle cx="15" cy="23" r=".5" fill="#fff" opacity=".8"/><circle cx="10" cy="33" r=".55" fill="#fff" opacity=".85"/><circle cx="17" cy="40" r=".45" fill="#fff" opacity=".8"/><circle cx="6" cy="44" r=".5" fill="#fff" opacity=".7"/></g>
   <g class="sbn" data-d="aura"><rect width="24" height="54" fill="url(#sbn-aura)"/></g>
   <g class="sbn" data-d="chrome"><rect width="24" height="54" fill="#E7C7BC"/><path d="M-1 15C5 8.5 19 8.5 25 15V-1H-1Z" fill="url(#sbn-chrome)"/><path d="M-1 15C5 8.5 19 8.5 25 15" fill="none" stroke="#fff" stroke-width=".7" opacity=".8"/></g>
   <g class="sbn" data-d="botanical"><rect width="24" height="54" fill="#E9C3C6"/>
    <path d="M7 41c3-6 6-12 10-19" stroke="#7E8B6E" stroke-width=".8" fill="none" stroke-linecap="round"/>
    <path d="M10.6 33.2c-2.4-.3-3.6-1.9-3.4-3.6 2 .2 3.4 1.6 3.4 3.6Z" fill="#8E9A7E"/><path d="M13 29c2.3-.9 3.8 0 4.1 1.6-2 .6-3.4.1-4.1-1.6Z" fill="#8E9A7E"/>
    <g transform="translate(16.6 20.4)" fill="#FBF6F2"><circle cx="0" cy="-2" r="1.5"/><circle cx="1.9" cy="-.6" r="1.5"/><circle cx="1.2" cy="1.6" r="1.5"/><circle cx="-1.2" cy="1.6" r="1.5"/><circle cx="-1.9" cy="-.6" r="1.5"/><circle r=".9" fill="#D9A646"/></g>
    <g transform="translate(6.4 44.5) scale(.6)" fill="#FBF6F2"><circle cx="0" cy="-2" r="1.5"/><circle cx="1.9" cy="-.6" r="1.5"/><circle cx="1.2" cy="1.6" r="1.5"/><circle cx="-1.2" cy="1.6" r="1.5"/><circle cx="-1.9" cy="-.6" r="1.5"/><circle r=".9" fill="#D9A646"/></g></g>
   <g class="sbn" data-d="wine"><rect width="24" height="54" fill="#5A1832"/><circle cx="12" cy="44.5" r="1.6" fill="url(#sbn-gold)"/></g>
   <g class="sbn" data-d="moon"><rect width="24" height="54" fill="#4A1529"/><path d="M3.2 54C3.2 46 7 41.2 12 41.2S20.8 46 20.8 54Z" fill="url(#sbn-gold)"/><path d="M3.2 54C3.2 46 7 41.2 12 41.2S20.8 46 20.8 54" fill="none" stroke="#F3E2B8" stroke-width=".5" opacity=".7"/></g>
   <rect width="24" height="54" fill="url(#sbn-base)"/>
   <rect width="24" height="54" fill="url(#sbn-side)"/>
   <path d="M5.2 37C4.4 27 5 16.5 8.6 8.6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>
   <path d="M5.4 41.5v-1.6" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>
   <ellipse cx="16.8" cy="12" rx="1.1" ry="2.2" fill="#fff" opacity=".35" transform="rotate(22 16.8 12)"/>
   <path d="M2 53.2c2.6-2.4 5.9-3.4 10-3.4s7.4 1 10 3.4" fill="none" stroke="#2a0a17" stroke-opacity=".18" stroke-width="1.1"/>
  </g>
  <path d="${NAIL}" fill="none" stroke="#F5EAE3" stroke-opacity=".7" stroke-width=".8"/>
 </svg>`;

  const rail = document.createElement('div');
  rail.className = 'nsb';
  rail.setAttribute('aria-hidden', 'true');
  rail.innerHTML = `<span class="nsb__line"></span>${SECTIONS.map(() => '<span class="nsb__tick"></span>').join('')}
   <span class="nsb__nail">${svg}</span><span class="nsb__label"><span class="nsb__sec"></span><span class="nsb__fin"></span></span>`;
  document.body.append(rail);
  document.documentElement.classList.add('nsb-on');

  const nail = rail.querySelector('.nsb__nail');
  const label = rail.querySelector('.nsb__label');
  const ticks = [...rail.querySelectorAll('.nsb__tick')];
  const designs = Object.fromEntries([...rail.querySelectorAll('.sbn')].map((g) => [g.dataset.d, g]));

  const scrollTop = () => (lenis ? lenis.scroll : scrollY);
  const goTo = (y, immediate) => (lenis ? lenis.scrollTo(y, { immediate }) : scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' }));

  let max = 1;
  let travel = 1;
  let marks = [];
  let nailH = 0;
  const measure = () => {
    max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    nailH = nail.offsetHeight;
    travel = rail.clientHeight - nailH;
    const nav = (document.querySelector('.nav') || {}).offsetHeight || 0;
    marks = SECTIONS.map(([id]) => {
      const el = id === 'top' ? null : document.getElementById(id);
      const y = el ? Math.min(max, Math.max(0, el.getBoundingClientRect().top + scrollTop() - nav)) : 0;
      return y;
    });
    ticks.forEach((t, i) => { t.style.transform = `translateY(${((marks[i] / max) * travel + nailH / 2).toFixed(1)}px)`; });
  };

  let here = -1;
  let tilt = 0;
  const show = (i) => {
    here = i;
    Object.values(designs).forEach((g) => g.classList.toggle('is-on', g.dataset.d === SECTIONS[i][3]));
    ticks.forEach((t, k) => t.classList.toggle('is-here', k === i));
    label.querySelector('.nsb__sec').textContent = SECTIONS[i][1];
    label.querySelector('.nsb__fin').textContent = SECTIONS[i][2];
    nail.classList.remove('is-swap');
    void nail.offsetWidth; // restart the little swap motion
    nail.classList.add('is-swap');
  };

  const frame = () => {
    const y = scrollTop();
    const p = Math.min(1, Math.max(0, y / max));
    let i = 0;
    marks.forEach((m, k) => { if (y >= m - 4) i = k; });
    if (i !== here) show(i);
    const v = lenis && !NG.reduced ? lenis.velocity : 0;
    tilt += (Math.max(-9, Math.min(9, v * 0.35)) - tilt) * 0.18;
    const top = p * travel;
    nail.style.transform = `translateY(${top.toFixed(1)}px) rotate(${tilt.toFixed(2)}deg)`;
    label.style.transform = `translateY(${(top + nailH / 2).toFixed(1)}px)`;
  };

  // Drag the nail (or press anywhere on the rail) to scroll; ticks jump to their section
  let drag = null;
  const toScroll = (clientY) => {
    const r = rail.getBoundingClientRect();
    const t = Math.min(1, Math.max(0, (clientY - r.top - drag) / travel));
    goTo(t * max, true);
  };
  rail.addEventListener('pointerdown', (e) => {
    const tick = ticks.indexOf(e.target);
    if (tick > -1) { goTo(marks[tick]); return; }
    const nr = nail.getBoundingClientRect();
    drag = e.target.closest('.nsb__nail') ? e.clientY - nr.top : nailH / 2;
    rail.classList.add('is-drag');
    rail.setPointerCapture(e.pointerId);
    toScroll(e.clientY);
  });
  rail.addEventListener('pointermove', (e) => { if (drag !== null) toScroll(e.clientY); });
  const end = () => { drag = null; rail.classList.remove('is-drag'); };
  rail.addEventListener('pointerup', end);
  rail.addEventListener('pointercancel', end);

  measure();
  show(0);
  if (window.gsap) gsap.ticker.add(frame); else { const loop = () => { frame(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  if (window.ScrollTrigger) ScrollTrigger.addEventListener('refresh', measure);
  addEventListener('resize', measure);
  document.fonts.ready.then(measure);
})();
