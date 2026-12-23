/* Падающий снег (Bazar). Один холст поверх страницы, клики проходят сквозь него.
   Сколько снежинок: SNOW_DESKTOP / SNOW_MOBILE. Выключить — уберите <script src="snow.js"> из страницы. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const SNOW_DESKTOP = 70, SNOW_MOBILE = 36;
  const cv = document.createElement('canvas');
  cv.className = 'snow'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, flakes = [], run = true, last = 0;

  // заранее рисуем спрайты: мягкая точка и шестилучевая снежинка (светлые с голубоватым краем — видны и на белом, и на красном)
  const sprite = (kind, s) => {
    const c = document.createElement('canvas'), r = s / 2; c.width = c.height = s;
    const g = c.getContext('2d'); g.translate(r, r);
    if (kind === 0) {
      const gr = g.createRadialGradient(0, 0, 0, 0, 0, r);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.55, 'rgba(235,242,250,.95)'); gr.addColorStop(1, 'rgba(160,185,210,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
    } else {
      g.lineCap = 'round';
      const arms = (col, w) => { g.strokeStyle = col; g.lineWidth = w;
        for (let i = 0; i < 6; i++) { g.save(); g.rotate(i * Math.PI / 3); g.beginPath();
          g.moveTo(0, 0); g.lineTo(0, -r * .9); g.moveTo(0, -r * .5); g.lineTo(-r * .22, -r * .7); g.moveTo(0, -r * .5); g.lineTo(r * .22, -r * .7);
          g.stroke(); g.restore(); } };
      arms('rgba(150,175,200,.55)', s / 9); arms('#fff', s / 18);
    }
    return c;
  };
  const sprites = [sprite(0, 24), sprite(1, 40)];

  const make = (top) => {
    const crystal = Math.random() < .35, size = crystal ? 10 + Math.random() * 12 : 4 + Math.random() * 7;
    return { x: Math.random() * W, y: top ? Math.random() * H : -30, s: size, k: crystal ? 1 : 0,
      vy: 26 + size * 3.2 + Math.random() * 20, sway: 12 + Math.random() * 26, ph: Math.random() * 6.28,
      rot: Math.random() * 6.28, vr: (Math.random() - .5) * .8, a: .65 + Math.random() * .35 };
  };
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = W < 700 ? SNOW_MOBILE : SNOW_DESKTOP;
    while (flakes.length < n) flakes.push(make(true));
    flakes.length = n;
  };
  const tick = (t) => {
    if (!run) return;
    const dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.vy * dt; f.ph += dt * .9; f.rot += f.vr * dt;
      const x = f.x + Math.sin(f.ph) * f.sway;
      if (f.y > H + 30) Object.assign(f, make(false));
      ctx.globalAlpha = f.a;
      if (f.k) { ctx.save(); ctx.translate(x, f.y); ctx.rotate(f.rot); ctx.drawImage(sprites[1], -f.s / 2, -f.s / 2, f.s, f.s); ctx.restore(); }
      else ctx.drawImage(sprites[0], x - f.s / 2, f.y - f.s / 2, f.s, f.s);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  };
  addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => { run = !document.hidden; last = 0; if (run) requestAnimationFrame(tick); });
  resize(); requestAnimationFrame(tick);
})();
