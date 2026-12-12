/*
 * NGÂN NAILS — booking form in the burgundy band.
 * Pick a treatment, a day and a time, leave a name and number, and the request is "sent".
 * With bookingWhatsApp set in config.js it opens WhatsApp with the booking written out;
 * otherwise it shows a confirmation and nothing leaves the page (sample mode).
 * Treatments come from the menu on the page; open times from config.schedule.
 */
(() => {
  const form = document.querySelector('.bk');
  const done = document.querySelector('.bk-done');
  if (!form || !done) return;
  const cfg = window.NGAN || {};
  const NG = window.NG || {};
  const lang = () => (NG.lang ? NG.lang() : 'vi');
  const t = (vi, en) => (lang() === 'en' ? en : vi);
  const fmt = (d, o) => new Intl.DateTimeFormat(lang() === 'en' ? 'en-SG' : 'vi-VN', o).format(d);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Treatments, from the menu ---------- */
  const services = [...document.querySelectorAll('.svc')].map((svc, i) => ({
    id: `s${i}`,
    vi: svc.querySelector('.roll__a').textContent.trim(),
    en: svc.querySelector('.roll__b').textContent.trim(),
    mins: parseInt(svc.querySelector('.svc__time').dataset.en, 10) || 60,
    price: (svc.querySelector('.svc__price').textContent.match(/\$\s?\d+/) || [''])[0].replace(/\s/g, ''),
  }));
  const svcName = (s) => s[lang()];
  const svcMeta = (s) => `${s.mins} ${t('phút', 'min')} · ${t('từ', 'from')} ${s.price}`;

  /* ---------- Days and times ---------- */
  const STEP = 30; // minutes between start times
  const LEAD = 60; // earliest start today, minutes from now
  const DAYS = 10; // open days offered
  const toMin = (s) => { const [h, m] = String(s).split(':').map(Number); return h * 60 + (m || 0); };
  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const fromIso = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const hoursOn = (d) => { const h = (cfg.schedule || {})[d.getDay()]; return h ? [toMin(h[0]), toMin(h[1])] : null; };
  // A few slots show as taken, the same ones on every visit, so the diary looks lived in
  const taken = (day, m) => { let h = 7; for (const c of `${day}${m}`) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 5 === 0; };
  const slots = (date, mins) => {
    const hrs = hoursOn(date);
    if (!hrs) return [];
    const now = new Date();
    const earliest = iso(now) === iso(date) ? now.getHours() * 60 + now.getMinutes() + LEAD : 0;
    const out = [];
    for (let m = hrs[0]; m + mins <= hrs[1]; m += STEP) if (m >= earliest) out.push({ m, off: taken(iso(date), m) });
    return out;
  };
  const openDays = () => {
    const out = [];
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    for (let i = 0; out.length < DAYS && i < 40; i += 1, d.setDate(d.getDate() + 1)) {
      if (slots(d, STEP).some((s) => !s.off)) out.push(new Date(d));
    }
    return out;
  };
  const longDate = (d) => fmt(d, { weekday: 'long', day: 'numeric', month: 'long' });

  /* ---------- State and rendering ---------- */
  const box = { svc: form.querySelector('.bk__svcs'), day: form.querySelector('.bk__days'), time: form.querySelector('.bk__times') };
  const hint = form.querySelector('.bk__hint');
  const sum = form.querySelector('.bk__sum');
  const state = { svc: null, day: null, time: null };
  let days = [];
  let shownErrors = [];
  let last = null;
  const svcOf = (id = state.svc) => services.find((s) => s.id === id);

  const chip = (kind, name, value, html, opts = {}) => {
    const label = document.createElement('label');
    label.className = `chip chip--${kind}`;
    const input = document.createElement('input');
    Object.assign(input, { type: 'radio', name, value, checked: !!opts.checked, disabled: !!opts.disabled });
    if (opts.label) input.setAttribute('aria-label', opts.label);
    const face = document.createElement('span');
    face.innerHTML = html;
    label.append(input, face);
    return label;
  };

  const renderServices = () => box.svc.replaceChildren(...services.map((s) => chip('svc', 'service', s.id,
    `<b>${esc(svcName(s))}</b><small>${esc(svcMeta(s))}</small>`, { checked: state.svc === s.id })));

  const renderDays = () => {
    days = openDays();
    if (state.day && !days.some((d) => iso(d) === state.day)) state.day = null;
    box.day.replaceChildren(...days.map((d) => chip('day', 'day', iso(d),
      `<small>${esc(fmt(d, { weekday: 'short' }))}</small><b>${d.getDate()}</b><small>${esc(fmt(d, { month: 'short' }))}</small>`,
      { checked: state.day === iso(d), label: longDate(d) })));
  };

  const renderTimes = () => {
    if (!state.day) {
      box.time.replaceChildren();
      hint.textContent = t('Chọn ngày trước để xem giờ còn trống.', 'Pick a day first to see the open times.');
      hint.hidden = false;
      return;
    }
    const s = svcOf();
    const list = slots(fromIso(state.day), s ? s.mins : STEP);
    if (state.time != null && !list.some((x) => x.m === state.time && !x.off)) state.time = null;
    const any = list.some((x) => !x.off);
    hint.hidden = any;
    hint.textContent = t('Ngày này đã kín lịch cho dịch vụ đã chọn. Thử một ngày khác nhé.', 'No times left that day for this treatment. Try another day.');
    box.time.replaceChildren(...list.map((x) => chip('time', 'time', String(x.m), hhmm(x.m),
      { checked: state.time === x.m, disabled: x.off, label: x.off ? `${hhmm(x.m)}, ${t('đã kín', 'taken')}` : null })));
  };

  const renderSummary = () => {
    const s = svcOf();
    const parts = [];
    if (s) parts.push(`<strong>${esc(svcName(s))}</strong>`);
    if (state.day) parts.push(esc(longDate(fromIso(state.day))));
    if (state.time != null) parts.push(`<strong>${hhmm(state.time)}</strong>`);
    sum.innerHTML = parts.length ? parts.join(' · ') : esc(t('Chọn dịch vụ, ngày và giờ bạn muốn.', 'Choose a treatment, a day and a time.'));
  };

  const renderPlaceholders = () => form.querySelectorAll('[data-ph]').forEach((el) => {
    el.placeholder = lang() === 'en' ? el.dataset.enPh : el.dataset.ph;
  });

  /* ---------- Errors ---------- */
  const MSG = {
    service: ['Chọn một dịch vụ.', 'Choose a treatment.'],
    day: ['Chọn ngày.', 'Choose a day.'],
    time: ['Chọn giờ.', 'Choose a time.'],
    name: ['Cho chúng tôi biết tên của bạn.', 'Tell us your name.'],
    phone: ['Nhập số điện thoại Singapore gồm 8 chữ số.', 'Enter an 8-digit Singapore number.'],
  };
  const setErr = (field, on) => {
    const el = form.querySelector(`[data-err="${field}"]`);
    if (el) el.textContent = on ? t(...MSG[field]) : '';
    const input = form.elements[field];
    if (input && input.tagName) input.setAttribute('aria-invalid', String(on));
    if (!on) shownErrors = shownErrors.filter((f) => f !== field);
  };
  const phoneOk = (v) => /^(\+?65)?[3689]\d{7}$/.test(v.replace(/[\s-]/g, ''));
  const check = () => {
    const bad = [];
    if (!state.svc) bad.push('service');
    if (!state.day) bad.push('day');
    if (state.time == null) bad.push('time');
    if (!form.elements.name.value.trim()) bad.push('name');
    if (!phoneOk(form.elements.phone.value)) bad.push('phone');
    Object.keys(MSG).forEach((f) => setErr(f, bad.includes(f)));
    shownErrors = bad;
    return bad;
  };

  /* ---------- Scrolling to a place in the form ---------- */
  const bring = (el) => {
    if (NG.lenis) NG.lenis.scrollTo(el, { offset: -140 });
    else el.scrollIntoView({ behavior: NG.reduced ? 'auto' : 'smooth', block: 'center' });
  };

  /* ---------- Confirmation ---------- */
  const message = () => {
    const s = svcOf(last.svc);
    return [
      t('Xin chào NGÂN NAILS, tôi muốn đặt lịch:', 'Hi NGÂN NAILS, I’d like to book:'),
      `${svcName(s)} (${s.mins} ${t('phút', 'min')})`,
      `${longDate(fromIso(last.day))}, ${hhmm(last.time)}`,
      `${t('Tên', 'Name')}: ${last.name}`,
      `${t('Số điện thoại', 'Phone')}: ${last.phone}`,
      last.note && `${t('Ghi chú', 'Note')}: ${last.note}`,
    ].filter(Boolean).join('\n');
  };
  const renderDone = () => {
    const s = svcOf(last.svc);
    done.innerHTML = `
      <p class="bk-done__k">${esc(t('Đã nhận yêu cầu', 'Request received'))}</p>
      <h3>${esc(t(`Hẹn gặp bạn, ${last.name}.`, `See you soon, ${last.name}.`))}</h3>
      <dl>
       <dt>${esc(t('Dịch vụ', 'Treatment'))}</dt><dd>${esc(svcName(s))} · ${esc(svcMeta(s))}</dd>
       <dt>${esc(t('Thời gian', 'When'))}</dt><dd>${esc(longDate(fromIso(last.day)))}, ${hhmm(last.time)}</dd>
       <dt>${esc(t('Liên hệ', 'Contact'))}</dt><dd>${esc(last.phone)}</dd>
       ${last.note ? `<dt>${esc(t('Ghi chú', 'Note'))}</dt><dd>${esc(last.note)}</dd>` : ''}
      </dl>
      <p class="bk-done__fine">${esc(last.sent
        ? t('Tin nhắn WhatsApp đã được soạn sẵn, bạn chỉ cần bấm gửi. Salon sẽ xác nhận lịch hẹn của bạn.', 'Your WhatsApp message is written out and ready to send. The salon will confirm your appointment.')
        : t('Trang mẫu: chưa có yêu cầu nào được gửi đi. Trên trang thật, salon sẽ xác nhận qua điện thoại hoặc WhatsApp.', 'Sample homepage: nothing was sent. On the live site, the salon confirms by phone or WhatsApp.'))}</p>
      <button type="button" class="btn btn--light" data-again>${esc(t('Đặt lịch khác', 'Book another'))}</button>`;
  };
  const showDone = () => {
    renderDone();
    form.hidden = true;
    done.hidden = false;
    bring(done);
    done.focus({ preventScroll: true });
    if (NG.motion && window.gsap) gsap.fromTo(done, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out' });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };
  done.addEventListener('click', (e) => {
    if (!e.target.closest('[data-again]')) return;
    last = null;
    form.reset();
    Object.assign(state, { svc: null, day: null, time: null });
    renderAll();
    done.hidden = true;
    form.hidden = false;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    bring(form);
    const first = form.querySelector('input[name="service"]');
    if (first) first.focus({ preventScroll: true });
  });

  /* ---------- Events ---------- */
  form.addEventListener('change', (e) => {
    const { name, value } = e.target;
    if (name === 'service') { state.svc = value; renderTimes(); }
    else if (name === 'day') { state.day = value; renderTimes(); }
    else if (name === 'time') state.time = Number(value);
    else return;
    setErr(name, false);
    if (name !== 'time' && state.time == null && shownErrors.includes('time')) setErr('time', true);
    renderSummary();
  });
  ['name', 'phone'].forEach((f) => form.elements[f].addEventListener('input', () => { if (shownErrors.includes(f)) setErr(f, false); }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = check();
    if (bad.length) {
      const f = bad[0];
      const group = form.querySelector(`[data-field="${f}"]`);
      const target = group ? group.querySelector('input:not(:disabled)') || group : form.elements[f];
      bring(group || target);
      if (target.focus) target.focus({ preventScroll: true });
      return;
    }
    const wa = String(cfg.bookingWhatsApp || '').replace(/\D/g, '');
    last = {
      svc: state.svc, day: state.day, time: state.time, sent: !!wa,
      name: form.elements.name.value.trim(), phone: form.elements.phone.value.trim(), note: form.elements.note.value.trim(),
    };
    if (wa) window.open(`https://wa.me/${wa}?text=${encodeURIComponent(message())}`, '_blank', 'noopener');
    showDone();
  });

  const renderAll = () => {
    renderServices();
    renderDays();
    renderTimes();
    renderSummary();
    renderPlaceholders();
  };
  renderAll();
  document.addEventListener('ng:lang', () => {
    renderAll();
    shownErrors.forEach((f) => setErr(f, true));
    if (last && !done.hidden) renderDone();
  });

  /* ---------- Entrance ---------- */
  if (NG.motion && window.gsap && window.ScrollTrigger) {
    gsap.from('.bk__set, .bk__you', { autoAlpha: 0, y: 32, duration: 1.2, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: form, start: 'top 85%', once: true } });
  }
})();
