/* =====================================================================
   BAZAR — интерактив по мотивам landonorris.com, в фирменном стиле Bazar
   1. «Линза» на первом экране: под курсором (или пальцем) открывается
      «изнанка» — тот же экран в жёлто-чёрной гамме.
   2. Бегущая строка ускоряется от прокрутки и меняет направление.
   3. Строки меню: заливка красным + наклейка «I LOVE IT», которая едет за курсором.
   4. Кнопки на первом экране «притягиваются» к курсору.
   5. Заголовок «О нас» появляется по словам.
   Всё отключается или упрощается, если в системе включено «уменьшить движение».
   ===================================================================== */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- 1. Линза на первом экране ---------- */
  const hero = document.querySelector('.bz-hero');
  const inner = hero && hero.querySelector('.bz-hero__inner');
  const h1 = hero && hero.querySelector('.bz-hero__logo .bz-brush');
  if (h1 && !h1.querySelector('.bz-l')) {
    const word = h1.textContent.trim();
    h1.setAttribute('aria-label', word);
    h1.innerHTML = [...word].map((ch, i) => `<span class="bz-l" aria-hidden="true" style="--i:${i - (word.length - 1) / 2}">${ch}</span>`).join('');
  }
  if (hero && inner) {
    const alt = document.createElement('div');
    alt.className = 'bz-hero__alt';
    alt.setAttribute('aria-hidden', 'true');
    alt.inert = true;
    const clone = inner.cloneNode(true);
    clone.querySelectorAll('a, button').forEach(el => el.setAttribute('tabindex', '-1'));
    clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    alt.appendChild(clone);
    hero.appendChild(alt);

    let x = innerWidth / 2, y = hero.offsetHeight / 2, tx = x, ty = y;
    let r = 0, tr = 0, t0 = performance.now(), raf = 0;
    const R = () => (innerWidth < 700 ? 110 : 170);
    const tick = now => {
      x = lerp(x, tx, reduce ? 1 : 0.18);
      y = lerp(y, ty, reduce ? 1 : 0.18);
      r = lerp(r, tr, reduce ? 1 : 0.14);
      const wob = reduce ? 0 : Math.sin((now - t0) / 380) * 6;
      const rr = Math.max(0, r + (r > 4 ? wob : 0));
      alt.style.clipPath = `circle(${rr.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
      if (Math.abs(r - tr) > 0.3 || Math.abs(x - tx) > 0.3 || Math.abs(y - ty) > 0.3 || tr > 0) raf = requestAnimationFrame(tick);
      else raf = 0;
    };
    const run = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const pos = e => { const b = hero.getBoundingClientRect(); tx = e.clientX - b.left; ty = e.clientY - b.top; };

    hero.addEventListener('pointerenter', e => { pos(e); if (!r) { x = tx; y = ty; } tr = R(); run(); });
    hero.addEventListener('pointermove', e => { pos(e); if (e.pointerType !== 'mouse') tr = R(); run(); });
    hero.addEventListener('pointerleave', () => { tr = 0; run(); });
    hero.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') { tr = 0; run(); } });
    hero.addEventListener('pointercancel', () => { tr = 0; run(); });

    // На телефоне — короткая подсказка: линза один раз «моргает» в центре логотипа
    if (!fine && !reduce) {
      const logo = hero.querySelector('.bz-hero__logo');
      setTimeout(() => {
        const b = hero.getBoundingClientRect(), l = logo.getBoundingClientRect();
        x = tx = l.left + l.width / 2 - b.left; y = ty = l.top + l.height / 2 - b.top;
        tr = R(); run();
        setTimeout(() => { tr = 0; run(); }, 1300);
      }, 1600);
    }
  }

  /* ---------- 2. Бегущая строка от прокрутки ---------- */
  const track = document.querySelector('.bz-marquee__track');
  if (track && !reduce) {
    track.style.animation = 'none';
    let off = 0, dir = 1, vel = 0, lastY = scrollY, last = performance.now();
    const BASE = 60; // скорость без прокрутки, px/сек
    addEventListener('scroll', () => {
      const d = scrollY - lastY; lastY = scrollY;
      if (d) dir = d > 0 ? 1 : -1;
      vel = Math.min(vel + Math.abs(d) * 9, 2600);
    }, { passive: true });
    let visible = true;
    new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) { last = performance.now(); requestAnimationFrame(loop); } }).observe(track.parentElement);
    const loop = now => {
      if (!visible) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      vel *= 0.9;
      const half = track.scrollWidth / 2 || 1;
      off -= dir * (BASE + vel) * dt;
      if (off <= -half) off += half;
      if (off > 0) off -= half;
      track.style.transform = `translate3d(${off.toFixed(2)}px,0,0)`;
      requestAnimationFrame(loop);
    };
  }

  /* ---------- 3. Строки меню: наклейка за курсором ---------- */
  const table = document.querySelector('.bz-table');
  if (table && fine) {
    const sticker = document.createElement('div');
    sticker.className = 'bz-sticker';
    sticker.setAttribute('aria-hidden', 'true');
    sticker.textContent = 'I love it';
    document.body.appendChild(sticker);
    let sx = 0, sy = 0, tx2 = 0, ty2 = 0, on = false, raf2 = 0;
    const tick2 = () => {
      sx = lerp(sx, tx2, reduce ? 1 : 0.2); sy = lerp(sy, ty2, reduce ? 1 : 0.2);
      const tilt = reduce ? -8 : Math.max(-22, Math.min(6, -8 + (tx2 - sx) * 0.25));
      sticker.style.transform = `translate3d(${sx}px,${sy}px,0) translate(-50%,-50%) rotate(${tilt}deg) scale(${on ? 1 : 0})`;
      raf2 = (on || Math.abs(sx - tx2) > 0.5) ? requestAnimationFrame(tick2) : 0;
    };
    table.querySelectorAll('.bz-row:not(.bz-row--head)').forEach(row => {
      row.addEventListener('pointerenter', e => { on = true; tx2 = e.clientX + 70; ty2 = e.clientY - 30; if (!raf2) { sx = tx2; sy = ty2; raf2 = requestAnimationFrame(tick2); } });
      row.addEventListener('pointermove', e => { tx2 = e.clientX + 70; ty2 = e.clientY - 30; });
      row.addEventListener('pointerleave', () => { on = false; if (!raf2) raf2 = requestAnimationFrame(tick2); });
    });
  }

  /* ---------- 4. Магнитные кнопки ---------- */
  if (fine && !reduce) {
    document.querySelectorAll('.bz-hero__inner > .bz-hero__actions .btn').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const b = btn.getBoundingClientRect();
        const dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2);
        btn.style.transform = `translate(${dx * 0.25}px, ${dy * 0.35}px)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- 5. Заголовок по словам ---------- */
  document.querySelectorAll('.bz-split').forEach(h => {
    const words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent.trim());
    h.innerHTML = words.map((w, i) => `<span class="bz-w" aria-hidden="true"><span style="--d:${i * 90}ms">${w}</span></span>`).join(' ');
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { h.classList.add('is-in'); io.disconnect(); }
    }), { threshold: 0.4 });
    io.observe(h);
  });

  /* ---------- 6. Анимации от прокрутки (съезд / разъезд / переворот блоков) ----------
     Один обработчик прокрутки на всю страницу. Каждый кадр он только пересчитывает
     прогресс видимых блоков и пишет одну переменную (--p или --t); сами сдвиги
     делает CSS через transform — это дёшево для браузера. Невидимые блоки не считаются. */
  if (!reduce) {
    const root = document.documentElement;
    root.classList.add('bz-fx');
    const items = [];
    // anchor — неподвижный родитель: сам блок сдвинут за край экрана, и браузер иначе считает его невидимым
    const add = (el, mode, span, anchor) => { if (el) items.push({ el, mode, span: span || 0.75, on: false, last: -1, anchor: anchor || el }); };
    // помечаем блоки
    add(document.querySelector('.bz-facts'), 'enter');
    add(document.querySelector('.bz-checker'), 'through');
    add(document.querySelector('.bz-menu-head'), 'enter', 0.6);
    // строки меню и карточки — каждая со своим прогрессом, чтобы въезжали друг за другом
    document.querySelectorAll('.bz-table .bz-row:not(.bz-row--head), .bz-cols > .bz-card, .bz-topping').forEach(el => add(el, 'enter', 0.45, el.closest('.section') || el.parentElement));
    add(document.querySelector('.bz-offer'), 'through');
    add(document.querySelector('.bz-offer__items'), 'enter', 0.6);
    add(document.querySelector('.bz-find'), 'enter');
    document.querySelectorAll('.bz-table .bz-row:not(.bz-row--head)').forEach((r, i) => r.style.setProperty('--s', i % 2 ? 1 : -1));
    document.querySelectorAll('.bz-facts > div').forEach((d, i, a) => d.style.setProperty('--s', i - (a.length - 1) / 2));
    document.querySelectorAll('.bz-cols > .bz-card').forEach((d, i) => d.style.setProperty('--s', i % 2 ? 1 : -1));

    // «Привет от Bazar»: закреплённый экран, считаем только когда он рядом
    const hello = document.querySelector('.bz-hello');
    let helloOn = false;
    if (hello) new IntersectionObserver(es => { helloOn = es[0].isIntersecting; request(); }, { rootMargin: '10% 0px 10% 0px' }).observe(hello);
    if (hello) hello.style.setProperty('--sig', '1');
    const io = new IntersectionObserver(es => es.forEach(e => {
      items.forEach(x => { if (x.anchor === e.target) x.on = e.isIntersecting; });
      request();
    }), { rootMargin: '20% 0px 20% 0px' });
    new Set(items.map(it => it.anchor)).forEach(a => io.observe(a));

    let ticking = false, vh = innerHeight;
    addEventListener('resize', () => { vh = innerHeight; request(); }, { passive: true });
    const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
    const ease = v => 1 - Math.pow(1 - v, 3);
    const frame = () => {
      ticking = false;
      if (hero) {
        const hp = clamp(scrollY / (hero.offsetHeight * 0.9));
        hero.style.setProperty('--hp', hp.toFixed(4));
      }
      if (hello && helloOn) {
        const r = hello.getBoundingClientRect();
        const h = clamp(-r.top / Math.max(1, r.height - vh));
        hello.style.setProperty('--h', h.toFixed(4));
        hello.style.setProperty('--sig', (1 - clamp((h - 0.12) / 0.62)).toFixed(4));
      }
      for (const it of items) {
        if (!it.on) continue;
        const r = it.el.getBoundingClientRect();
        let v;
        if (it.mode === 'through') v = clamp((vh - r.top) / (vh + r.height));
        else v = ease(clamp((vh - r.top) / (vh * it.span)));
        if (Math.abs(v - it.last) > 0.0005) { it.last = v; it.el.style.setProperty(it.mode === 'through' ? '--t' : '--p', v.toFixed(4)); }
      }
    };
    const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    addEventListener('scroll', request, { passive: true });
    request();
  }
})();
