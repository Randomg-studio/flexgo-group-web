/* Portada · presencia viva «FlexGo Living Intelligence V4»: orbe → cerebro → toroide, ciclo de 36 s.
   Geometría, partículas, colores y movimientos son los del original. Solo se adapta a la página:
   fondo transparente, se detiene si no se ve y redibuja al cambiar de tamaño. */
(() => {
  const c = document.getElementById('presencia-lienzo'), btn = document.getElementById('presencia-pausa');
  const ctx = c && c.getContext('2d');
  if (!ctx) return;
  const P = [], pi = Math.PI;
  let t = 0, last = 0, cuadro = 0, visible = true;
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = x => Math.max(0, Math.min(1, x));
  const smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  for (let j = 1; j < 100; j++) { const v = pi * j / 100, n = Math.max(8, Math.round(185 * Math.sin(v))); for (let i = 0; i < n; i++) { const u = 2 * pi * i / n; P.push([Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u), u, v]); } }

  const colores = new Map();
  function color(r, g, a) {
    const clave = (r * 256 + g) * 128 + a;
    let c = colores.get(clave);
    if (!c) colores.set(clave, c = 'rgba(' + r + ',' + g + ',255,' + a / 100 + ')');
    return c;
  }
  function dibujar() {
    const d = Math.min(window.devicePixelRatio || 1, 1.5), w = Math.max(1, Math.round(c.clientWidth * d)), h = Math.max(1, Math.round(c.clientHeight * d));
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    ctx.clearRect(0, 0, w, h);
    const p = t % 36, brain = smooth((p - 10) / 4) * (1 - smooth((p - 19) / 4)), torus = smooth((p - 23) / 4) * (1 - smooth((p - 32) / 4)), orb = 1 - brain - torus, s = Math.min(w, h) * .29;
    const angle = t * .24, ca = Math.cos(angle), sa = Math.sin(angle), tilt = .23 * Math.sin(t * .45), ct = Math.cos(tilt), st = Math.sin(tilt), breath = 1 + .045 * Math.sin(t * 1.7);
    const layers = Array.from({ length: 24 }, () => []);
    for (const [x, y, z, u, v] of P) {
      const r = 1 + .19 * Math.sin(3 * u + 2 * v + t * 1.25) + .13 * Math.cos(5 * v - 2 * u - t * .8) + .07 * Math.sin(7 * u + 3 * v + t); const ox = x * r, oy = y * r, oz = z * r;
      const fold = .075 * Math.sin(18 * u + 4 * Math.sin(v * 6)) + .055 * Math.cos(21 * v + 3 * Math.sin(u * 4)); const bx = x * 1.24 * (1 + fold), bz = z * (1 + fold), cleft = Math.exp(-Math.pow(x / .075, 2)), by = y * .85 * (1 + fold) + .17 * cleft * Math.max(0, -y);
      const tr = .37 + .09 * Math.sin(5 * u + t * 1.4) + .06 * Math.cos(3 * v - t), tx = (.75 + tr * Math.cos(2 * v)) * Math.cos(u), ty = (.75 + tr * Math.cos(2 * v)) * Math.sin(u), tz = tr * Math.sin(2 * v) + .45 * Math.sin(u * 3 + t * .7);
      const X = (orb * ox + brain * bx + torus * tx) * breath, Y = (orb * oy + brain * by + torus * ty) * breath, Z = (orb * oz + brain * bz + torus * tz) * breath;
      const xx = X * ca + Z * sa; let zz = -X * sa + Z * ca; const yy = Y * ct - zz * st; zz = Y * st + zz * ct;
      const k = 4 / (4 - zz), px = w / 2 + xx * s * k, py = h / 2 + yy * s * k;
      const wave = .5 + .5 * Math.sin(y * 5 + u * 2 - t * 1.8), purple = clamp((y + .2) * .9 + wave * .3), light = .25 + .75 * clamp((zz + 1.1) / 2.2), alpha = clamp((.04 + .95 * light * light) * (1 - brain * .65 * cleft));
      const l = Math.max(0, Math.min(23, Math.floor((zz + 1.8) / 3.6 * 24)));
      layers[l].push([px, py, k, purple, alpha, wave]);
    }
    for (const layer of layers) {
      for (const [x, y, k, p, a, wave] of layer) {
        if (a < .035) continue;
        ctx.fillStyle = color(Math.round(35 + 158 * p + 25 * wave), Math.round(195 - 95 * p), Math.round(a * 100));
        ctx.beginPath(); ctx.arc(x, y, Math.max(.55, s * .008 * k * (.8 + .35 * wave)), 0, 2 * pi); ctx.fill();
      }
    }
  }
  function frame(now) {
    cuadro = 0;
    // 30 cuadros por segundo: el movimiento es lento, se ve fluido y gasta la mitad de batería.
    if (last && now - last < 30) { cuadro = requestAnimationFrame(frame); return; }
    const dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now;
    t += dt; dibujar(); seguir();
  }
  const activa = () => visible && !paused && !document.hidden;
  function seguir() {
    if (activa()) { if (!cuadro) cuadro = requestAnimationFrame(frame); }
    else { if (cuadro) cancelAnimationFrame(cuadro); cuadro = 0; last = 0; }
  }
  function rotular() {
    btn.textContent = paused ? '▶' : 'Ⅱ';
    btn.setAttribute('aria-label', paused ? 'Reanudar la animación' : 'Pausar la animación');
  }
  btn.addEventListener('click', () => { paused = !paused; rotular(); seguir(); });
  document.addEventListener('visibilitychange', seguir);
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; seguir(); }).observe(c);
  if ('ResizeObserver' in window) new ResizeObserver(() => { if (!cuadro) dibujar(); }).observe(c);
  rotular(); dibujar(); seguir();
})();
