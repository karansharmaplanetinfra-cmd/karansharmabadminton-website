// Jump smash with Karan's 3D avatar, above the hero photo. Drawn on one 2D canvas, every frame worked out from the clock.
// Visitors who prefer reduced motion get a single still frame of the hit; the SVG version stays if anything fails.
const fig = document.querySelector('.hero .fig');
const host = fig && fig.querySelector('.sm3d');
if (host) start();

function start() {
  const cv = document.createElement('canvas');
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const img = new Image(), rk = new Image();
  let loaded = 0; const ready = () => { if (++loaded === 2) go(); };
  img.onload = rk.onload = ready;
  img.src = '/images/karan-avatar.webp'; rk.src = '/images/karan-racket1.webp';

  // logical stage: 1000 wide, 900 tall, ground at y = 880
  const SW = 860, SH = 900, GROUND = 835;
  const AH = 430, AW = AH * 354 / 440;               // avatar box
  const HOME_X = 90;                                 // avatar's left edge on the ground
  const PIV = { x: AW * 0.506, y: AH * 0.71 };        // hips: the body turns about here
  const GRIP = { x: 21.6, y: 161 }, HEADV = { x: 63.3, y: -117.4 };   // hand on the grip, and grip-to-racket-head, in the avatar box
  // racket keyframes (avatar box): t, grip x, grip y, turn (deg); wound back on the way up, whipped over the head at contact
  const R = [[0, 21.6, 161, 0], [0.20, 21.6, 161, -10], [0.375, 21.6, 161, -26], [0.388, 48, 48, 12], [0.40, 100, -12, 50],
    [0.425, 190, 40, 105], [0.47, 214, 120, 150], [1, 214, 120, 150]];
  function racketAt(u) {
    let i = 0; while (i < R.length - 2 && u >= R[i + 1][0]) i++;
    const a = R[i], b = R[i + 1], k = (u - a[0]) / (b[0] - a[0]), e = u >= 0.375 && u < 0.47 ? k : ss(k);
    const g = { x: lerp(a[1], b[1], e), y: lerp(a[2], b[2], e), r: lerp(a[3], b[3], e) };
    const t = g.r * Math.PI / 180; g.hx = g.x + HEADV.x * Math.cos(t) - HEADV.y * Math.sin(t); g.hy = g.y + HEADV.x * Math.sin(t) + HEADV.y * Math.cos(t);
    // the moving racket fades out after the follow-through; the held one fades back in as he settles
    g.swing = u > 0.375 && u < 0.53 ? (u > 0.49 ? 1 - (u - 0.49) / 0.04 : 1) : 0;
    g.held = u <= 0.375 ? 1 : u > 0.62 ? Math.min(1, (u - 0.62) / 0.08) : 0;
    return g;
  }
  const LOOP = 3.6, TC = 0.40;                        // loop length (s) and moment of contact (fraction)
  const word = fig.querySelector('.sm3d-word');
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // body keyframes: t, lift (up = +), lean (deg, + = forward/clockwise), squash
  const K = [
    [0.00, 0, 0, 1], [0.12, -14, -3, 0.93], [0.20, 120, -8, 1.04], [0.31, 205, -15, 1],
    [0.375, 214, -17, 1],                              // hang at the top: slow motion
    [0.40, 216, 24, 1],                                // contact: fast forward whip
    [0.47, 175, 17, 1], [0.58, 0, 6, 1.0], [0.62, -12, 4, 0.92], [0.74, 0, 0, 1], [1, 0, 0, 1]];
  const ss = (k) => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function body(u) {
    let i = 0; while (i < K.length - 2 && u >= K[i + 1][0]) i++;
    const a = K[i], b = K[i + 1], k = (u - a[0]) / (b[0] - a[0]);
    const e = (a[0] === 0.375) ? k * k : ss(k);        // the whip eases in hard
    return { lift: lerp(a[1], b[1], e), lean: lerp(a[2], b[2], e), sq: lerp(a[3], b[3], ss(k)) };
  }
  // where a point of the picture lands on the stage for a given pose
  function place(p, pt) {
    const r = p.lean * Math.PI / 180, dx = pt.x - PIV.x, dy = (pt.y - PIV.y) * p.sq;
    return { x: HOME_X + PIV.x + dx * Math.cos(r) - dy * Math.sin(r), y: GROUND - AH + PIV.y - p.lift + dx * Math.sin(r) + dy * Math.cos(r) };
  }
  const R0 = racketAt(TC), C = place(body(TC), { x: R0.hx, y: R0.hy });                   // contact point
  const S0 = { x: 845, y: -40 };                       // shuttle comes in from top right
  const LAND = { x: 800, y: GROUND - 6 };             // and is smashed down to the right
  function shuttleAt(u) {
    if (u < TC) { const k = clamp((u - 0.06) / (TC - 0.06), 0, 1), e = 1 - Math.pow(1 - k, 1.6);
      return { x: lerp(S0.x, C.x, e), y: lerp(S0.y, C.y, k * k * 0.35 + e * 0.65), a: Math.atan2(C.y - S0.y, C.x - S0.x), k: 0 }; }
    const k = clamp((u - TC) / 0.07, 0, 1);
    return { x: lerp(C.x, LAND.x, k), y: lerp(C.y, LAND.y, k * k * 0.25 + k * 0.75), a: Math.atan2(LAND.y - C.y, LAND.x - C.x), k };
  }
  // seeded sparks and dust
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const sparks = Array.from({ length: 44 }, () => { const a = rnd() * Math.PI * 2, v = 260 + rnd() * 520; return { vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, r: 2 + rnd() * 4, c: rnd() < 0.5 ? '#ffd23f' : '#ff7a2f' }; });
  const dust = Array.from({ length: 16 }, () => ({ vx: (rnd() - 0.5) * 360, vy: -60 - rnd() * 200, r: 6 + rnd() * 10 }));

  let scale = 1, ox = 0, oy = 0, dpr = 1;
  function fit() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    scale = Math.min(w / SW, h / SH); ox = (w - SW * scale) / 2; oy = h - SH * scale;   // sit on the bottom edge
  }

  function drawShuttle(x, y, a, s) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    // cork leads at +x, skirt fans out behind (-x)
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.beginPath(); ctx.moveTo(-6, -11); ctx.lineTo(-58, -26); ctx.quadraticCurveTo(-63, 0, -58, 26); ctx.lineTo(-6, 11); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(150,165,180,.8)'; ctx.lineWidth = 1.4;
    for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(-6, i * 3); ctx.lineTo(-58, i * 8.5); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(60,72,88,.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-40, -19); ctx.quadraticCurveTo(-37, 0, -40, 19); ctx.stroke();
    ctx.fillStyle = '#19b5fe'; ctx.fillRect(-10, -11, 6, 22);
    const g = ctx.createRadialGradient(2, -4, 1, 0, 0, 13); g.addColorStop(0, '#fff'); g.addColorStop(1, '#c9d1da');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(-4, 0, 12, -Math.PI / 2, Math.PI / 2); ctx.fill();
    ctx.restore();
  }
  function glow(x, y, r, color, alpha) {
    if (r <= 0 || alpha <= 0) return;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = alpha; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  }

  function render(ms) {
    const sec = ms / 1000, u = still ? TC + 0.004 : (sec % LOOP) / LOOP, dt = (u - TC) * LOOP, dl = (u - TC - 0.07) * LOOP;
    const p = body(u);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    // camera shake and punch-in on contact
    const shake = !still && dt >= 0 && dt < 0.25 ? (1 - dt / 0.25) * 9 : 0, punch = !still && dt >= 0 && dt < 0.5 ? Math.sin(dt / 0.5 * Math.PI) * 0.05 : 0;
    const s = scale * (1 + punch);
    ctx.setTransform(s * dpr, 0, 0, s * dpr, (ox + Math.sin(sec * 97) * shake * scale - SW * scale * punch / 2) * dpr, (oy + Math.cos(sec * 83) * shake * scale - SH * scale * punch) * dpr);

    // floor glow, court line, shadow
    glow(HOME_X + AW * 0.5, GROUND, 330, 'rgba(255,90,31,.45)', 0.8);
    ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(20, GROUND + 2); ctx.lineTo(840, GROUND + 2); ctx.stroke();
    const h = clamp(p.lift / 216, 0, 1);
    ctx.save(); ctx.translate(HOME_X + AW * 0.5, GROUND); ctx.scale(1 - 0.45 * h, 0.22 * (1 - 0.45 * h));
    glow(0, 0, 160, 'rgba(0,0,0,.75)', 0.75 - 0.4 * h); ctx.restore();

    // swing arc: the racket's path from wind-up to contact
    if (dt > -0.12 && dt < 0.28) {
      const a = dt < 0 ? 1 : 1 - dt / 0.28;
      ctx.save(); ctx.lineCap = 'round';
      for (let i = 0; i < 9; i++) {
        const k0 = TC - 0.025 + i * 0.0045, k1 = k0 + 0.006, ra = racketAt(Math.min(k0, u)), rb = racketAt(Math.min(k1, u)), q0 = place(body(Math.min(k0, u)), { x: ra.hx, y: ra.hy }), q1 = place(body(Math.min(k1, u)), { x: rb.hx, y: rb.hy });
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.08 + i * 0.05) * a + ')'; ctx.lineWidth = 10 + i * 3;
        ctx.beginPath(); ctx.moveTo(q0.x, q0.y); ctx.lineTo(q1.x, q1.y); ctx.stroke();
      }
      ctx.restore();
    }

    // the avatar
    ctx.save();
    ctx.translate(HOME_X + PIV.x, GROUND - AH + PIV.y - p.lift);
    ctx.rotate(p.lean * Math.PI / 180); ctx.scale(2 - p.sq, p.sq);
    ctx.shadowColor = 'rgba(25,181,254,.55)'; ctx.shadowBlur = 22 * scale * dpr;
    ctx.drawImage(img, -PIV.x, -PIV.y, AW, AH);
    const rr = racketAt(u);
    const drawR = (g, alpha) => { if (alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha;
      ctx.translate(-PIV.x + g.x, -PIV.y + g.y); ctx.rotate(g.r * Math.PI / 180); ctx.drawImage(rk, -GRIP.x, -GRIP.y, AW, AH); ctx.restore(); };
    if (rr.held) drawR(u <= 0.375 ? rr : racketAt(0), rr.held);
    if (rr.swing) { for (let j = 3; j >= 1; j--) drawR(racketAt(u - j * 0.005), rr.swing * 0.18 * (4 - j)); drawR(rr, rr.swing); }
    ctx.restore();

    // shuttle trail, then the shuttle
    if (dt >= 0 && dt < 0.75) {
      const fade = 1 - clamp((dt - 0.25) / 0.5, 0, 1);
      for (let i = 1; i <= 22; i++) { if (u - i * 0.0035 < TC) break; const q = shuttleAt(u - i * 0.0035);
        glow(q.x, q.y, 26 - i * 0.8, 'rgba(25,181,254,.9)', fade * (1 - i / 23)); }
    }
    if (u > 0.05 && u < 0.66) {
      const q = shuttleAt(u), fadeOut = u > 0.6 ? 1 - (u - 0.6) / 0.06 : 1;
      ctx.globalAlpha = fadeOut;
      if (q.k >= 1) drawShuttle(LAND.x, LAND.y - 10, Math.PI * 0.55, 1.05); else drawShuttle(q.x, q.y, q.a, 1.05);
      ctx.globalAlpha = 1;
    }

    // contact flash and sparks
    if (dt >= 0 && dt < 0.35) { const f = 1 - dt / 0.35; glow(C.x, C.y, 60 + 200 * (1 - f * f), 'rgba(255,230,150,1)', f); glow(C.x, C.y, 40, 'rgba(255,255,255,1)', f); }
    if (dt >= 0 && dt < 0.65) {
      sparks.forEach(sp => { const x = C.x + sp.vx * dt * 0.6, y = C.y + sp.vy * dt * 0.6 + 900 * dt * dt;
        ctx.globalAlpha = 1 - dt / 0.65; ctx.fillStyle = sp.c; ctx.beginPath(); ctx.arc(x, y, Math.max(0.5, sp.r * (1.3 - dt)), 0, Math.PI * 2); ctx.fill(); });
      ctx.globalAlpha = 1;
    }
    // landing shockwave and dust
    if (dl >= 0 && dl < 0.7) {
      const f = 1 - dl / 0.7;
      ctx.save(); ctx.translate(LAND.x, GROUND); ctx.scale(1, 0.24);
      ctx.strokeStyle = 'rgba(255,90,31,' + f + ')'; ctx.lineWidth = 10 * f + 2; ctx.beginPath(); ctx.arc(0, 0, 30 + dl * 330, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      dust.forEach(d => glow(LAND.x + d.vx * dl, GROUND + d.vy * dl + 300 * dl * dl, d.r * (1 + dl * 3), 'rgba(255,178,122,.8)', 0.6 * f));
    }
    // the word
    if (word) { const w0 = dt - 0.05, on = w0 >= 0 && w0 < 0.95;
      word.style.opacity = on ? Math.min(1, w0 / 0.06) * (w0 > 0.75 ? 1 - (w0 - 0.75) / 0.2 : 1) : 0;
      word.style.transform = 'translate(-50%,-50%) rotate(-8deg) scale(' + (on ? (w0 < 0.12 ? 0.4 + 0.9 * (w0 / 0.12) : 1.3 - Math.min(0.3, (w0 - 0.12) * 1.5)) : 0.4).toFixed(3) + ')'; }
  }

  function go() {
    host.appendChild(cv); fit(); new ResizeObserver(() => { fit(); if (still) render(0); }).observe(host);
    fig.classList.add('has3d');
    window.__smash3d = { render };
    if (still) { render(0); return; }
    let running = true;
    new IntersectionObserver((e) => { running = e[0].isIntersecting; }).observe(host);
    const loop = (t) => { if (running) render(t); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
}
