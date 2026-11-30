/* The hero cube (homepage): three nested blocks of glass with your full stop suspended inside.
   Loaded after the page by js/hero.js; it only draws into its canvas and reads the shared state in window.__cube.
   Each frame the inside is drawn offscreen and each glass layer refracts the image of what it holds
   (three.js's built-in transmission can't see other glass), then the bright parts are blurred and added back as glow. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const S = window.__cube, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cv = document.getElementById('hx-gl'), anchor = document.getElementById('anchor');
const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' });
r.setPixelRatio(Math.min(2, devicePixelRatio)); r.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const SPAN = 2.6, BASE = .7, TRX = 28, TRY = -45, TEXS = 1.05;
const cam = new THREE.PerspectiveCamera(16, 1, .1, 40); cam.position.z = SPAN / (2 * Math.tan(8 * Math.PI / 180));
const FLAT = (cam.position.z - .5) / cam.position.z;
const tc = new THREE.Object3D(); scene.add(tc);   // carries the pose; the glass groups copy its matrix

  // Orbits: one wide tilted ellipse and one tighter, thin warm lines, as in the reference.
  const orbits = new THREE.Group(); scene.add(orbits);
  const rings = [];
  [[1.12, .58, 1.3, .1], [.9, .5, 1.02, -.28]].forEach(([rx, ry, tilt, tz]) => {
    const pts = new THREE.EllipseCurve(0, 0, rx, rx * .98).getPoints(200).map((p) => new THREE.Vector3(p.x, p.y, 0));
    const ring = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: '#e7b28a', transparent: true, opacity: .45 }));
    const hold = new THREE.Group(); hold.rotation.set(tilt, 0, tz); hold.add(ring); orbits.add(hold); rings.push({ ring, rx, ry });
  });
  // Dust: fine pale-green and warm specks, clustered along the rings and around the glass.
  const NP = 420, pos = new Float32Array(NP * 3), seed = new Float32Array(NP);
  for (let i = 0; i < NP; i++) {
    let x, y, z;
    if (i < 380) { const R = i % 2 ? 1.12 : .9, tilt = i % 2 ? 1.3 : 1.02, a = Math.random() * Math.PI * 2, j = 1 + (Math.random() - .5) * .14;
      x = Math.cos(a) * R * j; const y0 = Math.sin(a) * R * j * .98, z0 = (Math.random() - .5) * .08; y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt); z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt); }
    else { const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, R = .7 + Math.pow(Math.random(), 1.6) * .75; x = Math.sqrt(1 - u * u) * Math.cos(a) * R; y = u * R; z = Math.sqrt(1 - u * u) * Math.sin(a) * R; }
    pos.set([x, y, z], i * 3); seed[i] = Math.random();
  }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); pg.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const pM = new THREE.ShaderMaterial({ uniforms: { uTime: { value: 0 }, uPx: { value: 1 }, uFade: { value: 1 } },
    vertexShader: `attribute float seed; uniform float uTime, uPx; varying float vA, vS;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; vS = seed;
        vA = .3 + .7 * pow(.5 + .5 * sin(uTime * (.6 + seed * 1.4) + seed * 40.), 4.);
        gl_PointSize = uPx * (.7 + 1.8 * pow(fract(seed * 7.13), 3.)); }`,
    fragmentShader: `uniform float uFade; varying float vA, vS;
      void main(){ float d = length(gl_PointCoord - .5), a = smoothstep(.5, .0, d) * vA * uFade;
        vec3 c = mix(vec3(.78, .9, .8), vec3(1., .78, .55), step(.62, vS)); gl_FragColor = vec4(c * a * .7, a * .5); }`,
    transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
  const dust = new THREE.Points(pg, pM); dust.renderOrder = 200; orbits.add(dust);

const RTo = { type: THREE.HalfFloatType, depthBuffer: false };
let rtA, rtB, rtC, rtG1, rtG2, rtW = 0, rtH = 0; const bufSize = new THREE.Vector2();
const sizeRT = () => { r.getDrawingBufferSize(bufSize); const w = bufSize.x, h = bufSize.y; if (w === rtW && h === rtH) return; rtW = w; rtH = h;
  [rtA, rtB, rtC, rtG1, rtG2].forEach((t) => t && t.dispose());
  rtA = new THREE.WebGLRenderTarget(w, h, RTo); rtB = new THREE.WebGLRenderTarget(w, h, RTo); rtC = new THREE.WebGLRenderTarget(w, h, RTo);
  const q = (n) => Math.max(1, Math.round(n / 4)); rtG1 = new THREE.WebGLRenderTarget(q(w), q(h), RTo); rtG2 = new THREE.WebGLRenderTarget(q(w), q(h), RTo); };
const PREM = { transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor };
const PRE2 = PREM;
  const glassVS = 'varying vec3 vN, vV, vON; void main(){ vON = normal; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }';
  const glassFS = `uniform sampler2D tBack; uniform vec2 uRes; uniform float uIor, uThick, uRough, uBack, uEdge, uBody, uHas, uBase; uniform vec3 uTint;
    varying vec3 vN, vV, vON;
    vec4 tap(vec2 uv){ return texture2D(tBack, clamp(uv, .001, .999)); }
    void main(){
      vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
      vec3 v = normalize(vV); float c = clamp(abs(dot(n, v)), 0., 1.);
      float F = .04 + .96 * pow(1. - c, 5.);                                   // Schlick fresnel, glass
      vec3 an = abs(normalize(vON)); float bev = smoothstep(.06, .22, 1. - max(an.x, max(an.y, an.z)));   // 1 on the bevels
      vec3 R = reflect(-v, n);                                                 // studio: cool softbox up-left, green strip right, warm card low-right
      float b1 = smoothstep(.35, .9, dot(R, normalize(vec3(-.55, .65, .5))));
      float b2 = smoothstep(.6, .95, dot(R, normalize(vec3(.85, -.1, .45))));
      float b3 = smoothstep(.75, .97, dot(R, normalize(vec3(.4, -.6, .65))));
      vec3 refl = vec3(.05, .09, .07) + vec3(.8, .92, .86) * b1 * .55 + vec3(.36, .6, .47) * b2 * .4 + vec3(1., .66, .42) * b3 * .3;
      vec3 hl = vec3(.88, .97, .92) * bev * (uBase + .9 * b1 + .4 * b2 + .55 * b3) * uEdge;   // bevels catch the light
      if (uBack > .5) { float rim = pow(1. - c, 3.); gl_FragColor = vec4(hl * .16 + vec3(.3, .5, .4) * rim * .05, (bev * .5 + rim * .25) * .12 * uEdge); return; }
      vec4 tr = vec4(0.);
      if (uHas > .5) {
        vec2 uv = gl_FragCoord.xy / uRes;
        vec3 rd = refract(-v, n, 1. / uIor);
        vec2 off = (rd.xy + v.xy) * uThick * (1. + bev * 2.5);                  // bends more through the bevels
        for (int i = 0; i < 6; i++) { float a = float(i) * 1.0472; vec2 j = vec2(cos(a), sin(a)) * uRough;
          tr.r += tap(uv + off * 1.035 + j).r; tr.g += tap(uv + off + j).g; tr.b += tap(uv + off * .965 + j).b; tr.a += tap(uv + off + j).a; }   // slight dispersion
        tr /= 6.;
      }
      vec3 absorb = mix(vec3(1.), uTint * 1.6, clamp(uBody * 1.2 + (1. - c) * .4, 0., 1.));      // thicker at grazing angles, so greener
      vec3 haze = uTint * uBody * (.9 + .6 * (1. - c));   // smoky body of the glass
      vec3 col = tr.rgb * absorb * (1. - F) + refl * F * 1.4 + hl + haze;
      float a = tr.a * (1. - F) + F * .55 + bev * .3 + uBody;
      gl_FragColor = vec4(col, clamp(a, 0., 1.));
    }`;
  const glassM = (o) => new THREE.ShaderMaterial({ ...PREM, side: o.back ? THREE.BackSide : THREE.FrontSide, vertexShader: glassVS, fragmentShader: glassFS,
    uniforms: { tBack: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uIor: { value: o.ior }, uThick: { value: o.thick }, uRough: { value: o.rough },
      uBack: { value: o.back ? 1 : 0 }, uEdge: { value: o.edge }, uBase: { value: o.base }, uBody: { value: o.body }, uHas: { value: o.back ? 0 : 1 }, uTint: { value: new THREE.Color(o.tint) } } });
  const layer = (size, rad, o, scn) => { const geo = new RoundedBoxGeometry(size, size, size, 4, rad);
    const back = new THREE.Mesh(geo, glassM({ ...o, back: true })), front = new THREE.Mesh(geo, glassM(o)); back.renderOrder = 1; front.renderOrder = 3;
    const grp = new THREE.Group(); grp.matrixAutoUpdate = false; grp.add(back, front); scn.add(grp); return { grp, front, back }; };

const sA = new THREE.Scene(), sB = new THREE.Scene(), sC = new THREE.Scene(), sD = new THREE.Scene();
const gA = new THREE.Group(); gA.matrixAutoUpdate = false; sA.add(gA);
const gC = new THREE.Group(); gC.matrixAutoUpdate = false; sC.add(gC);
  const L1 = layer(.3, .012, { ior: 1.5, thick: .02, rough: .0012, edge: .9, base: .42, body: .06, tint: '#8bb79f' }, sB);
  const L2 = layer(.6, .02, { ior: 1.45, thick: .028, rough: .001, edge: .8, base: .34, body: .05, tint: '#6d9a82' }, sC);
  const L3 = layer(1, .04, { ior: 1.5, thick: .042, rough: .0016, edge: .85, base: .7, body: .12, tint: '#4c7a63' }, sD);
  const caustM = new THREE.ShaderMaterial({ ...PRE2, side: THREE.BackSide, uniforms: { uTime: { value: 0 }, uK: { value: 1 } },
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform float uTime, uK; varying vec3 vP;
      float cau(vec2 p, float t){ float c = 0.; for (int i = 0; i < 3; i++) { p += vec2(sin(p.y * 1.7 + t), cos(p.x * 1.3 - t * .8)) * .55; c += abs(sin(p.x + p.y * .5 + t * .6)); } return pow(max(1. - c / 3., 0.), 7.); }
      void main(){ vec3 a = abs(vP); vec2 uv = (a.x > a.y && a.x > a.z) ? vP.yz : (a.y > a.z ? vP.xz : vP.xy);
        float k = cau(uv * 9., uTime * .5) * 2.2; vec3 col = mix(vec3(.4, .78, .62), vec3(1., .74, .48), smoothstep(-.3, .4, vP.y)) * k * uK * .45;
        gl_FragColor = vec4(col, clamp(k * .3, 0., 1.) * uK); }` });
  const caust = new THREE.Mesh(new THREE.BoxGeometry(.94, .94, .94), caustM); caust.renderOrder = 6; gC.add(caust);
  const stopM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#E9632A').multiplyScalar(1.5), toneMapped: false });
  const stop3 = new THREE.Mesh(new RoundedBoxGeometry(.19, .19, .19, 3, .012), stopM); gA.add(stop3);
  const stopHalo = new THREE.Mesh(new THREE.SphereGeometry(.12, 24, 16), new THREE.ShaderMaterial({ ...PRE2, side: THREE.BackSide,
    vertexShader: 'varying vec3 vN, vV; void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'varying vec3 vN, vV; void main(){ float f = pow(abs(dot(normalize(vN), vV)), 3.); gl_FragColor = vec4(vec3(1., .5, .22) * f * .25, f * .2); }' })); gA.add(stopHalo);
  const fsq = new THREE.PlaneGeometry(2, 2), qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = (fs, uni, blend) => { const m2 = new THREE.Mesh(fsq, new THREE.ShaderMaterial({ uniforms: uni, depthTest: false, depthWrite: false, transparent: true, ...(blend || { blending: THREE.NoBlending }),
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: fs })); const sc2 = new THREE.Scene(); sc2.add(m2); return m2; };
  const brightQ = quad('uniform sampler2D t; varying vec2 vUv; void main(){ vec4 c = texture2D(t, vUv); float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c.rgb * smoothstep(.85, 1.6, l), 1.); }', { t: { value: null } });
  const blurQ = quad('uniform sampler2D t; uniform vec2 d; varying vec2 vUv; void main(){ vec3 s = texture2D(t, vUv).rgb * .227; s += (texture2D(t, vUv + d * 1.385).rgb + texture2D(t, vUv - d * 1.385).rgb) * .316; s += (texture2D(t, vUv + d * 3.231).rgb + texture2D(t, vUv - d * 3.231).rgb) * .07; gl_FragColor = vec4(s, 1.); }', { t: { value: null }, d: { value: new THREE.Vector2() } });
  const addQ = quad('uniform sampler2D t; uniform float k; varying vec2 vUv; void main(){ vec3 g = texture2D(t, vUv).rgb * k * vec3(1., .62, .45); gl_FragColor = vec4(g, clamp(max(g.r, max(g.g, g.b)), 0., 1.) * .7); }', { t: { value: null }, k: { value: 1 } },
    { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor });
  const qs = (m2) => m2.parent;

const renderGlass = (glowK) => {
  sizeRT(); const res = new THREE.Vector2(rtW, rtH);
  [L1, L2, L3].forEach((Lx) => { Lx.grp.matrix.copy(tc.matrixWorld); Lx.grp.updateMatrixWorld(true); Lx.front.material.uniforms.uRes.value.copy(res); });
  gA.matrix.copy(tc.matrixWorld); gA.updateMatrixWorld(true); gC.matrix.copy(tc.matrixWorld); gC.updateMatrixWorld(true);
  const ac = r.autoClear; r.autoClear = true; r.setClearColor(0x000000, 0);
  r.setRenderTarget(rtA); r.render(sA, cam);
  L1.front.material.uniforms.tBack.value = rtA.texture; r.setRenderTarget(rtB); r.render(sB, cam);
  L2.front.material.uniforms.tBack.value = rtB.texture; r.setRenderTarget(rtC); r.render(sC, cam);
  L3.front.material.uniforms.tBack.value = rtC.texture;
  r.setRenderTarget(null); r.render(scene, cam); r.autoClear = false; r.render(sD, cam);
  if (glowK > .01) {
    brightQ.material.uniforms.t.value = rtC.texture; r.setRenderTarget(rtG1); r.render(qs(brightQ), qCam);
    for (let i = 0; i < 2; i++) {
      blurQ.material.uniforms.t.value = rtG1.texture; blurQ.material.uniforms.d.value.set((1 + i * 1.5) / rtG1.width, 0); r.setRenderTarget(rtG2); r.render(qs(blurQ), qCam);
      blurQ.material.uniforms.t.value = rtG2.texture; blurQ.material.uniforms.d.value.set(0, (1 + i * 1.5) / rtG1.height); r.setRenderTarget(rtG1); r.render(qs(blurQ), qCam);
    }
    addQ.material.uniforms.t.value = rtG1.texture; addQ.material.uniforms.k.value = glowK; r.setRenderTarget(null); r.render(qs(addQ), qCam);
  }
  r.autoClear = ac;
};

// project moods: the outer glass leans greener, warmer or cooler, eased
const TINT = { none: [1, 1, 1], luumens: [.96, 1.05, 1], ganko: [1.06, 1, .94], voyagaer: [.95, 1, 1.07] };
const tint = new THREE.Vector3(1, 1, 1), tmp = new THREE.Vector3();
let lastPx = 0, yaw = null, pit = null, tPrev = performance.now(); const t0 = tPrev;
const draw = (now) => {
  const big = anchor.getBoundingClientRect().width, px = Math.round(big * SPAN);
  if (px < 8) return;
  if (px !== lastPx) { r.setSize(px, px, false); cv.style.width = cv.style.height = px + 'px'; lastPx = px; }
  cv.style.transform = `translate(${S.x - px / 2}px, ${S.y - px / 2}px)`;
  const sc = S.size / big * (BASE + (FLAT - BASE) * S.k), ts = (now - t0) / 1000, dt = Math.min(.05, (now - tPrev) / 1000); tPrev = now;
  tint.lerp(tmp.set(...TINT[S.sel || 'none']), .035);
  L3.front.material.uniforms.uTint.value.set('#4c7a63').multiply(new THREE.Color(tint.x, tint.y, tint.z));
  const sway = RM ? 0 : Math.sin(ts * .22) * 9, idle = 1 / (1 + (S.stir || 0) * 2);
  const yawT = TRY + (S.spin || 0) + sway * .5 * idle + (S.cYaw || 0) + (S.dYaw || 0);
  const pitT = TRX + Math.sin(ts * .17) * (RM ? 0 : 3) * idle + (S.cPitch || 0) + (S.dPitch || 0);
  yaw = yaw == null ? yawT : yaw + (yawT - yaw) * (1 - Math.exp(-dt * 14)); pit = pit == null ? pitT : pit + (pitT - pit) * (1 - Math.exp(-dt * 14));
  const base = Math.round(yaw / 90) * 90;
  tc.scale.setScalar(sc * TEXS);
  tc.rotation.set(pit * (1 - S.k) * Math.PI / 180, (base + (yaw - base) * (1 - S.k)) * Math.PI / 180, 0, 'XYZ');
  tc.position.set((S.mx || 0) * .025 * (1 - S.k), -(S.my || 0) * .02 * (1 - S.k), 0);
  tc.updateMatrixWorld(true);
  orbits.scale.setScalar(sc); orbits.rotation.set(-.1 + (S.cPitch || 0) * .006, -.35 + Math.sin(ts * .05) * .04 + (S.cYaw || 0) * .01, .05);
  const fade = 1 - Math.min(1, S.k * 1.8);
  rings.forEach((o) => { o.ring.material.opacity = .45 * fade; });
  pM.uniforms.uTime.value = RM ? 40 : ts; pM.uniforms.uPx.value = Math.max(1.1, big / 150) * r.getPixelRatio(); pM.uniforms.uFade.value = fade;
  // the full stop: turning slowly; it leaves the cube (an HTML square takes over) as soon as you scroll
  stop3.visible = stopHalo.visible = S.k < .03;
  stop3.rotation.set(RM ? .5 : ts * .21, RM ? .7 : ts * .33, 0); stopHalo.scale.setScalar(1 + (RM ? 0 : .06 * Math.sin(ts * 1.3)));
  caustM.uniforms.uK.value = .45; caustM.uniforms.uTime.value = RM ? 3 : ts;
  renderGlass(.9 * (1 - S.k) * (S.sel ? 1.15 : 1));
};
const loop = (now) => {
  requestAnimationFrame(loop);
  if (!S.vis || S.k > .985 || document.hidden) return;   // off screen, landed or tab hidden: no GPU work
  draw(now);
};
draw(performance.now()); cv.classList.add('is-on'); requestAnimationFrame(loop);
window.__cubeSnap = () => { draw(performance.now()); return cv.toDataURL('image/png'); };
