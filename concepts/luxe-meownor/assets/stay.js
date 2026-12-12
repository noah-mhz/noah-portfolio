/* Luxe Meownor concept: stay estimator, shared by the three directions.
   Rates and rules from theluxemeownor.com (Dec 2026): per night, first cat;
   each extra cat SGD$20 a night. Demo only: nothing is sent anywhere. */
(function () {
  var ROOMS = [
    { id: 'bc', name: 'Bed Chamber', code: 'BC1 to BC14', rate: 98, max: 2 },
    { id: 'vbc', name: 'Corner Suite', code: 'VBC1 & VBC2', rate: 128, max: 2 },
    { id: 'mbc', name: 'Mansion', code: 'MBC1 & MBC2', rate: 188, max: 3 }
  ];
  var EXTRA = 20;

  function iso(d) {
    var z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return z.toISOString().slice(0, 10);
  }
  function addDays(d, n) { var c = new Date(d); c.setDate(c.getDate() + n); return c; }
  function money(n) { return 'SGD$' + n.toLocaleString('en-SG'); }

  function build(root) {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var pre = root.getAttribute('data-room') || '';
    root.innerHTML =
      '<div class="stay__fields">' +
        '<label class="stay__f"><span>Check-in</span><input type="date" name="in"></label>' +
        '<label class="stay__f"><span>Check-out</span><input type="date" name="out"></label>' +
        '<label class="stay__f"><span>Cats</span><select name="cats"><option>1</option><option>2</option><option>3</option></select></label>' +
      '</div>' +
      '<p class="stay__nights" aria-live="polite"></p>' +
      '<div class="stay__rooms" role="radiogroup" aria-label="Room"></div>' +
      '<div class="stay__foot">' +
        '<button type="button" class="stay__go">Request these dates</button>' +
        '<p class="stay__note">Estimate only. Availability is confirmed by the team; a 50% deposit secures the stay.</p>' +
      '</div>' +
      '<p class="stay__done" hidden></p>';

    var fin = root.querySelector('[name=in]'), fout = root.querySelector('[name=out]'),
        fcats = root.querySelector('[name=cats]'), list = root.querySelector('.stay__rooms'),
        nights = root.querySelector('.stay__nights'), go = root.querySelector('.stay__go'),
        done = root.querySelector('.stay__done');

    fin.min = iso(addDays(today, 1));
    fin.value = iso(addDays(today, 14));
    fout.value = iso(addDays(today, 21));
    var chosen = pre || 'bc';

    function render() {
      var a = new Date(fin.value), b = new Date(fout.value);
      if (!(b > a)) { b = addDays(a, 1); fout.value = iso(b); }
      fout.min = iso(addDays(a, 1));
      var n = Math.round((b - a) / 864e5), cats = +fcats.value;
      nights.textContent = n + (n === 1 ? ' night' : ' nights') + ' · ' + cats + (cats === 1 ? ' cat' : ' cats');
      list.innerHTML = '';
      ROOMS.forEach(function (r) {
        var ok = cats <= r.max;
        if (!ok && chosen === r.id) chosen = 'mbc';
        var total = (r.rate + EXTRA * (cats - 1)) * n;
        var el = document.createElement('button');
        el.type = 'button';
        el.className = 'stay__room' + (chosen === r.id ? ' is-on' : '');
        el.setAttribute('role', 'radio');
        el.setAttribute('aria-checked', chosen === r.id ? 'true' : 'false');
        el.disabled = !ok;
        el.innerHTML = '<span class="stay__rn">' + r.name + '<small>' + r.code + '</small></span>' +
          '<span class="stay__rt">' + (ok ? money(total) : 'Up to ' + r.max + ' cats') + '</span>';
        el.addEventListener('click', function () { chosen = r.id; render(); });
        list.appendChild(el);
      });
      done.hidden = true;
    }
    [fin, fout, fcats].forEach(function (f) { f.addEventListener('change', render); });
    go.addEventListener('click', function () {
      var r = ROOMS.filter(function (x) { return x.id === chosen; })[0];
      done.textContent = 'Demo: on the live site this would open the booking form with the ' + r.name +
        ' and these dates filled in, then ask for vaccination records, FIV/FeLV status and diet notes.';
      done.hidden = false;
    });
    render();
  }

  window.LuxeStay = function (sel, room) {
    document.querySelectorAll(sel).forEach(function (el) { build(el); });
  };
  // Book-this-room links: preselect a room in the estimator and scroll to it.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-pick]');
    if (!a) return;
    var box = document.querySelector('[data-stay]');
    if (!box) return;
    e.preventDefault();
    box.setAttribute('data-room', a.getAttribute('data-pick'));
    build(box);
    box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  });
})();
