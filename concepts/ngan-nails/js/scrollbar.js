/* NGÂN NAILS — swatch rail scrollbar (desktop with a mouse).
   Each section is a small polish swatch on a hairline rail. The section you're in turns into a nail and
   its manicure is drawn on: outline, base coat, details, gloss. A fill along the rail shows how far you are.
   Click a nail to jump to its section, or drag along the rail to scroll. The native bar hides only once
   this is running; phones and tablets keep their own. */
(() => {
  const NG = window.NG || {};
  const lenis = NG.lenis;
  if (!matchMedia('(min-width: 1025px) and (hover: hover) and (pointer: fine)').matches) return;

  // [section id, title, finish, design, Vietnamese title, Vietnamese finish]
  const SECTIONS = [
    ['top', 'Beauty in Bloom', 'Rose bloom', 'bloom', 'Beauty in Bloom', 'Hoa hồng nở'],
    ['story', 'The Craft of Touch', 'Burgundy micro French', 'micro', 'Nghệ Thuật Chăm Sóc', 'French mảnh đỏ rượu'],
    ['ritual', 'The Ritual', 'Pearlescent jelly', 'pearl', 'Nghi Thức Chăm Sóc', 'Thạch ánh ngọc trai'],
    ['services', 'The Menu', 'Blush aura', 'aura', 'Bảng Dịch Vụ', 'Aura hồng phấn'],
    ['gallery', 'The Lookbook', 'Velvet cat-eye', 'cateye', 'Bộ Sưu Tập', 'Mắt mèo nhung'],
    ['sanctuary', 'A Sanctuary', 'Hand-painted botanical', 'botanical', 'Chốn Bình Yên', 'Hoa lá vẽ tay'],
    ['book', 'Book', 'Burgundy and gold', 'wine', 'Đặt lịch', 'Đỏ rượu và vàng'],
    ['contact', 'Contact', 'Gold half moon', 'moon', 'Liên hệ', 'Bán nguyệt vàng'],
  ];

  // Almond nail, tip up, 24 × 54 units
  const NAIL = 'M12 0C19.2 0 24 8.6 24 20.5V47c0 3.9-3.1 7-7 7H7c-3.9 0-7-3.1-7-7V20.5C0 8.6 4.8 0 12 0Z';
    const flower = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g fill="#FBF6F2"><ellipse cx="0" cy="-2.1" rx="1.2" ry="1.7"/><ellipse cx="0" cy="-2.1" rx="1.2" ry="1.7" transform="rotate(72)"/><ellipse cx="0" cy="-2.1" rx="1.2" ry="1.7" transform="rotate(144)"/><ellipse cx="0" cy="-2.1" rx="1.2" ry="1.7" transform="rotate(216)"/><ellipse cx="0" cy="-2.1" rx="1.2" ry="1.7" transform="rotate(288)"/></g><circle r=".85" fill="#D9A646"/><circle cx="-.25" cy="-.25" r=".3" fill="#F5E2A8"/></g>`;
  const rose = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="0" cy="-2.6" rx="2.3" ry="2.9" fill="#D7768C" transform="rotate(${r})"/>`).join('')}${[36, 108, 180, 252, 324].map((r) => `<ellipse cx="0" cy="-1.5" rx="1.3" ry="1.7" fill="#B94F6A" transform="rotate(${r})"/>`).join('')}<circle r="1" fill="#E0B25C"/><circle cx="-.3" cy="-.3" r=".35" fill="#F7E3A6"/></g>`;
  const gem = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="1.5" fill="#fff"/><circle r="1.5" fill="none" stroke="#C9C2CC" stroke-width=".4"/><path d="M0-3V3M-3 0H3" stroke="#fff" stroke-width=".35" opacity=".9"/><circle cx="-.5" cy="-.5" r=".45" fill="#fff"/></g>`;

  // Each finish: the swatch colour, the base coat (painted on from the cuticle up) and its details
  const DESIGNS = {
    bloom: { dot: '#E7A9B5', base: () => '<rect width="24" height="54" fill="#F3DADB"/>',
      detail: (u) => `<path class="draw" d="M12 31c-.6 4-2.4 7.6-5.6 10.6" stroke="#7E8B6E" stroke-width=".7" fill="none" stroke-linecap="round"/>
      <path d="M8.6 38.6c-2.4-.1-3.6-1.6-3.5-3.3 2 .1 3.4 1.4 3.5 3.3Z" fill="#8E9A7E"/><path d="M10.4 35.8c2.2-.9 3.7-.1 4 1.5-2 .5-3.3.1-4-1.5Z" fill="#9AA68A"/>
      ${rose(12, 24, 1.3)}<circle cx="5.6" cy="15" r=".55" fill="url(#g-gold-${u})"/><circle cx="18.6" cy="33" r=".5" fill="url(#g-gold-${u})"/><circle cx="17.4" cy="12.4" r=".4" fill="url(#g-gold-${u})"/>` },
    micro: { dot: '#7A2440', base: () => '<rect width="24" height="54" fill="#F3DCD6"/>',
      detail: (u) => `<path class="draw" d="M1.1 15C2.6 5.2 6.8 1 12 1s9.4 4.2 10.9 14" fill="none" stroke="#6A1D38" stroke-width="2.6" stroke-linecap="round"/>
      <path class="draw" d="M2.6 17C4 8.6 7.6 4.6 12 4.6S20 8.6 21.4 17" fill="none" stroke="url(#g-gold-${u})" stroke-width=".45" stroke-linecap="round"/>
      <circle cx="12" cy="45" r="1.1" fill="url(#g-gold-${u})"/><circle cx="11.7" cy="44.7" r=".35" fill="#F8EAC4"/>` },
    cateye: { dot: '#6E3A57', base: () => '<rect width="24" height="54" fill="#5E2F4A"/>',
      detail: (u) => `<rect class="bloom" x="-14" y="18" width="52" height="11" fill="url(#g-eye-${u})" transform="rotate(-28 12 24)"/>
      <rect class="bloom" x="-14" y="26" width="52" height="4" fill="url(#g-eye-${u})" opacity=".5" transform="rotate(-28 12 24)"/>
      ${[[7, 30, .35], [14, 22, .3], [17, 18, .35], [10, 27, .25], [5, 35, .3], [19, 14, .25]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F6ECF4"/>`).join('')}` },
    pearl: { dot: '#E4D3EC', base: (u) => `<rect width="24" height="54" fill="url(#g-pearl-${u})"/>`,
      detail: () => `<path d="M-2 30C6 25 16 33 26 26V36C16 42 6 34-2 40Z" fill="#fff" opacity=".22"/>
      ${[[6, 14, .6], [15, 20, .45], [9, 27, .5], [18, 31, .4], [12, 37, .55], [5, 42, .45], [17, 45, .5], [11, 9, .4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".9"/>`).join('')}` },
    aura: { dot: '#DE9AA9', base: () => '<rect width="24" height="54" fill="#F0D5CF"/>',
      detail: (u) => `<rect class="bloom" width="24" height="54" fill="url(#g-aura-${u})"/>${gem(12, 45.5, .85)}` },
    botanical: { dot: '#E3B8BC', base: () => '<rect width="24" height="54" fill="#E9C3C6"/>',
      detail: () => `<path class="draw" d="M6.5 46c3-6.5 6.4-13.6 10.6-21.4" stroke="#7E8B6E" stroke-width=".8" fill="none" stroke-linecap="round"/>
      <path d="M10.6 37.4c-2.6-.2-3.9-2-3.6-3.9 2.2.2 3.6 1.7 3.6 3.9Z" fill="#8E9A7E"/><path d="M13.3 32.4c2.5-1 4.1 0 4.4 1.8-2.2.6-3.7.1-4.4-1.8Z" fill="#8E9A7E"/><path d="M9 41.4c-2 .6-3.3-.2-3.6-1.6 1.8-.5 3 .1 3.6 1.6Z" fill="#9AA68A"/>
      ${flower(17, 21.6, 1)}${flower(6, 47.5, .62)}<circle cx="19.5" cy="31" r=".5" fill="#FBF6F2"/><circle cx="4.5" cy="28" r=".4" fill="#FBF6F2"/>` },
    wine: { dot: '#5A1832', base: () => '<rect width="24" height="54" fill="#5A1832"/>',
      detail: (u) => `<path class="draw" d="M15.5 6V40" stroke="url(#g-gold-${u})" stroke-width=".55" stroke-linecap="round"/>
      <circle cx="15.5" cy="44" r="1.5" fill="url(#g-gold-${u})"/><circle cx="15.1" cy="43.6" r=".45" fill="#F8EAC4"/>` },
    moon: { dot: '#461428', base: () => '<rect width="24" height="54" fill="#4A1529"/>',
      detail: (u) => `<path d="M3.2 54C3.2 46 7 41.2 12 41.2S20.8 46 20.8 54Z" fill="url(#g-gold-${u})"/>
      <path class="draw" d="M3.2 54C3.2 46 7 41.2 12 41.2S20.8 46 20.8 54" fill="none" stroke="#F3E2B8" stroke-width=".5" opacity=".8"/>
      <circle cx="12" cy="36.6" r=".7" fill="url(#g-gold-${u})"/><circle cx="9" cy="37.6" r=".45" fill="url(#g-gold-${u})"/><circle cx="15" cy="37.6" r=".45" fill="url(#g-gold-${u})"/>` },
  };

  const nailSvg = (design, u) => `<svg viewBox="-3 -3 30 60" aria-hidden="true">
   <defs>
    <clipPath id="c-${u}"><path d="${NAIL}"/></clipPath>
    <clipPath id="p-${u}"><rect class="paint" x="-2" y="-2" width="28" height="58"/></clipPath>
    <linearGradient id="g-side-${u}" x1="0" x2="1"><stop offset="0" stop-color="#2a0a17" stop-opacity=".28"/><stop offset=".22" stop-color="#2a0a17" stop-opacity="0"/><stop offset=".78" stop-color="#2a0a17" stop-opacity="0"/><stop offset="1" stop-color="#2a0a17" stop-opacity=".32"/></linearGradient>
    <linearGradient id="g-base-${u}" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a0a17" stop-opacity=".16"/></linearGradient>
    <linearGradient id="g-pearl-${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7E6EC"/><stop offset=".35" stop-color="#E7D6F0"/><stop offset=".6" stop-color="#F6E3D9"/><stop offset="1" stop-color="#E9D4DE"/></linearGradient>
    <radialGradient id="g-aura-${u}" cx=".5" cy=".55" r=".62"><stop offset="0" stop-color="#C9607A"/><stop offset=".45" stop-color="#DE9AA9"/><stop offset="1" stop-color="#F0D5CF"/></radialGradient>
    <linearGradient id="g-chrome-${u}" x1="0" x2="1"><stop offset="0" stop-color="#8E8A92"/><stop offset=".3" stop-color="#F4F2F6"/><stop offset=".55" stop-color="#A9A4AE"/><stop offset=".8" stop-color="#EDEAF0"/><stop offset="1" stop-color="#7F7A84"/></linearGradient>
    <linearGradient id="g-eye-${u}" y1="0" y2="1"><stop offset="0" stop-color="#E9D6E6" stop-opacity="0"/><stop offset=".5" stop-color="#F2E4EF" stop-opacity=".85"/><stop offset="1" stop-color="#E9D6E6" stop-opacity="0"/></linearGradient>
    <linearGradient id="g-gold-${u}" x1="0" x2="1"><stop offset="0" stop-color="#B58B4C"/><stop offset=".5" stop-color="#EBD39A"/><stop offset="1" stop-color="#A97B3E"/></linearGradient>
   </defs>
   <path d="${NAIL}" fill="none" stroke="#461428" stroke-opacity=".22" stroke-width="2.2" transform="translate(0 .6)"/>
   <g clip-path="url(#c-${u})">
    <rect width="24" height="54" fill="#F3E4DE"/>
    <g clip-path="url(#p-${u})">${DESIGNS[design].base(u)}</g>
    <g class="detail">${DESIGNS[design].detail(u)}</g>
    <g class="shade"><rect width="24" height="54" fill="url(#g-base-${u})"/><rect width="24" height="54" fill="url(#g-side-${u})"/>
     <path d="M2 53.2c2.6-2.4 5.9-3.4 10-3.4s7.4 1 10 3.4" fill="none" stroke="#2a0a17" stroke-opacity=".18" stroke-width="1.1"/></g>
    <g class="gloss"><path d="M5.2 37C4.4 27 5 16.5 8.6 8.6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>
     <path d="M5.4 41.5v-1.6" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>
     <ellipse cx="16.8" cy="12" rx="1.1" ry="2.2" fill="#fff" opacity=".35" transform="rotate(22 16.8 12)"/></g>
   </g>
   <path class="edge" d="${NAIL}" fill="none" stroke="#A97885" stroke-opacity=".7" stroke-width=".7"/>
  </svg>`;

  const rail = document.createElement('div');
  rail.className = 'nsb';
  rail.setAttribute('aria-hidden', 'true');
  rail.innerHTML = `<span class="nsb__line"><span class="nsb__fill"></span></span>
   ${SECTIONS.map(([, , , d], i) => `<span class="nsb__item" data-i="${i}"><span class="nsb__dot" style="background:${DESIGNS[d].dot}"></span><span class="nsb__nail">${nailSvg(d, `n${i}`)}</span></span>`).join('')}
   <span class="nsb__label"><span class="nsb__sec"></span><span class="nsb__fin"></span></span>`;
  document.body.append(rail);
  document.documentElement.classList.add('nsb-on');

  const nails = [...rail.querySelectorAll('.nsb__item')];
  const fill = rail.querySelector('.nsb__fill');
  const label = rail.querySelector('.nsb__label');
  const last = SECTIONS.length - 1;

  const scrollTop = () => (lenis ? lenis.scroll : scrollY);
  const goTo = (y, immediate) => (lenis ? lenis.scrollTo(y, { immediate }) : scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' }));

  // Section start positions (measured on refresh, never per frame), plus the end of the page
  let marks = [];
  const measure = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const nav = (document.querySelector('.nav') || {}).offsetHeight || 0;
    marks = SECTIONS.map(([id]) => {
      const el = id === 'top' ? null : document.getElementById(id);
      return el ? Math.min(max, Math.max(0, el.getBoundingClientRect().top + scrollTop() - nav)) : 0;
    });
    marks.push(max);
  };
  nails.forEach((n, i) => { n.style.top = `${(i / last) * 100}%`; });

  // Scroll position ↔ position along the evenly spaced nails
  const toIndex = (y) => {
    for (let i = 0; i < last; i++) if (y < marks[i + 1]) return i + Math.max(0, (y - marks[i]) / Math.max(1, marks[i + 1] - marks[i]));
    return last;
  };
  const fromIndex = (f) => {
    const i = Math.max(0, Math.min(last - 1, Math.floor(f)));
    return marks[i] + (marks[i + 1] - marks[i]) * Math.min(1, f - i);
  };

  // The polish goes on: outline traced, base coat painted from the cuticle to the tip,
  // then the details, then the gloss. Without motion the finished nail simply appears.
  const paint = (item) => {
    if (!window.gsap || NG.reduced) return;
    const s = item.querySelector('svg');
    const edge = s.querySelector('.edge');
    const len = edge.getTotalLength();
    const draws = s.querySelectorAll('.detail .draw');
    const bits = [...s.querySelectorAll('.detail > *:not(.draw)')];
    gsap.killTweensOf([edge, s.querySelector('.paint'), draws, bits, s.querySelector('.gloss'), s.querySelector('.shade')]);
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    tl.fromTo(edge, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.6 }, 0)
      .fromTo(s.querySelector('.paint'), { attr: { y: 56 } }, { attr: { y: -2 }, duration: 0.7, ease: 'power3.inOut' }, 0.25)
      .fromTo(s.querySelector('.shade'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.6)
      .fromTo(bits, { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out', stagger: 0.05 }, 0.85);
    draws.forEach((d) => {
      const l = d.getTotalLength();
      tl.fromTo(d, { strokeDasharray: l, strokeDashoffset: l }, { strokeDashoffset: 0, duration: 0.6 }, 0.85);
    });
    tl.fromTo(s.querySelector('.gloss'), { opacity: 0, x: -3 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' }, 1.15);
  };

  let here = -1;
  let hover = -1;
  const showLabel = (i) => {
    const vi = !NG.lang || NG.lang() === 'vi';
    label.querySelector('.nsb__sec').textContent = SECTIONS[i][vi ? 4 : 1];
    label.querySelector('.nsb__fin').textContent = SECTIONS[i][vi ? 5 : 2];
    label.style.top = `${(i / last) * 100}%`;
  };
  const frame = () => {
    const f = toIndex(scrollTop() + 4);
    fill.style.transform = `scaleY(${(f / last).toFixed(4)})`;
    const i = Math.min(last, Math.floor(f));
    if (i !== here) {
      here = i;
      nails.forEach((n, k) => n.classList.toggle('is-here', k === i));
      paint(nails[i]);
      if (hover < 0) showLabel(i);
    }
  };

  nails.forEach((n, i) => {
    n.addEventListener('pointerenter', () => { hover = i; showLabel(i); });
    n.addEventListener('pointerleave', () => { hover = -1; showLabel(here); });
  });

  // Click a nail to jump to its section; press and drag along the rail to scroll
  let dragging = false;
  let moved = false;
  const fromPointer = (e) => {
    const r = rail.getBoundingClientRect();
    goTo(fromIndex(Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) * last), true);
  };
  rail.addEventListener('pointerdown', (e) => {
    dragging = true;
    moved = false;
    rail.setPointerCapture(e.pointerId);
  });
  rail.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    if (!moved) { moved = true; rail.classList.add('is-drag'); }
    fromPointer(e);
  });
  rail.addEventListener('pointerup', (e) => {
    if (dragging && !moved) {
      const n = document.elementFromPoint(e.clientX, e.clientY);
      const hit = n && n.closest('.nsb__item');
      if (hit) goTo(marks[Number(hit.dataset.i)]);
      else fromPointer(e);
    }
    dragging = false;
    rail.classList.remove('is-drag');
  });
  rail.addEventListener('pointercancel', () => { dragging = false; rail.classList.remove('is-drag'); });

  measure();
  frame();
  if (lenis) lenis.on('scroll', frame); else addEventListener('scroll', frame, { passive: true });
  if (window.ScrollTrigger) ScrollTrigger.addEventListener('refresh', () => { measure(); frame(); });
  addEventListener('resize', () => { measure(); frame(); });
  document.fonts.ready.then(() => { measure(); frame(); });
})();
