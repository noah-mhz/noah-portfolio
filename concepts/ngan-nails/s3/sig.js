/* S3 · Halftone lookbook: every lookbook photo is first drawn as a halftone of burgundy dots on ivory
   (dot size follows the photo's darkness). Scrolling it into view grows the dots and then dissolves
   them into the photograph. Pixels are read once per image; drawing happens only while scrolling. */
(() => {
  const NG = window.NG || {};
  if (!NG.motion) return;
  const CELL = 9;
  const INK = '70, 20, 40';
  const PAPER = '245, 234, 227';
  const dpr = Math.min(2, devicePixelRatio || 1);
  const ease = (a, b, t) => Math.min(1, Math.max(0, (t - a) / (b - a)));

  const setup = (img) => {
    const ph = img.closest('.ph');
    const canvas = document.createElement('canvas');
    canvas.className = 'ht';
    canvas.setAttribute('aria-hidden', 'true');
    ph.append(canvas);
    const ctx = canvas.getContext('2d');
    let cells = [];
    let w = 0;
    let h = 0;
    let progress = 0;

    const sample = () => {
      w = ph.clientWidth;
      h = ph.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const cols = Math.ceil(w / CELL);
      const rows = Math.ceil(h / CELL);
      const s = document.createElement('canvas');
      s.width = cols;
      s.height = rows;
      const sc = s.getContext('2d', { willReadFrequently: true });
      // object-fit: cover crop
      const ir = img.naturalWidth / img.naturalHeight;
      const br = w / h;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      if (ir > br) sw = sh * br; else sh = sw / br;
      sc.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, 0, 0, cols, rows);
      const d = sc.getImageData(0, 0, cols, rows).data; // throws if the image has no CORS
      cells = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const light = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
          cells.push(x * CELL + CELL / 2, y * CELL + CELL / 2, 1 - light);
        }
      }
    };

    const draw = () => {
      const grow = 0.35 + 0.65 * ease(0, 0.45, progress);
      const fade = 1 - ease(0.5, 0.95, progress);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (fade <= 0) return;
      ctx.fillStyle = `rgba(${PAPER}, ${fade})`;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = `rgba(${INK}, ${fade})`;
      ctx.beginPath();
      const max = (CELL / 2) * 1.15 * grow;
      for (let i = 0; i < cells.length; i += 3) {
        const r = Math.max(0.6, cells[i + 2] * max);
        ctx.moveTo(cells[i] + r, cells[i + 1]);
        ctx.arc(cells[i], cells[i + 1], r, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    try {
      sample();
    } catch (e) {
      canvas.remove(); // no CORS on this image: show the plain photo
      return;
    }
    draw();
    ScrollTrigger.create({
      trigger: ph, start: 'top 92%', end: 'top 30%', scrub: 0.6,
      onUpdate: (st) => { progress = st.progress; draw(); },
      onRefresh: (st) => { try { sample(); } catch (e) { /* keep last sample */ } progress = st.progress; draw(); },
    });
  };

  document.querySelectorAll('.gallery .look img').forEach((img) => {
    if (img.complete && img.naturalWidth) setup(img);
    else img.addEventListener('load', () => { setup(img); ScrollTrigger.refresh(); }, { once: true });
  });

  // The halftone replaces the plain wipe-in that main.js gives these photos
  ScrollTrigger.getAll().forEach((st) => {
    if (st.trigger && st.trigger.closest && st.trigger.closest('.gallery__grid') && st.animation) { st.animation.progress(1); st.kill(); }
  });
})();
