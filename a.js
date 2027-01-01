/* La A de bufanda: tres tramos de una misma tela hecha con hilos de metal verde oscuro.
   Por algunos hilos corre un pulso de luz lima: sube la pierna, dobla arriba, baja y sale por los flecos.
   Todo se dibuja en una grilla de 400; medir() la lleva al tamaño de la pantalla. */
window.LOGO = (() => {
  const FONDO = '#121613', HUECO = '#0b0e0b', K = 104 / 304;
  const bez = (p, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map(k => u ** 3 * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t ** 3 * p[3][k]); });
  const arriba = [...bez([[307, 273], [262, 232], [204, 211], [136, 208]], 44), ...bez([[136, 208], [110, 207], [86, 209], [62, 215]], 14).slice(1)];
  const abajo = [...bez([[334, 352], [286, 296], [214, 262], [128, 262]], 44), ...bez([[128, 262], [104, 262], [82, 265], [60, 272]], 14).slice(1)];
  const mezcla = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const recta = (a, b) => Array.from({ length: 41 }, (_, i) => mezcla(a, b, i / 40));
  const azar = i => { const s = Math.sin(i * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };

  /* Tramos por hilo (u va de 0 a 1 a lo ancho de la tela), en el orden en que los recorre la luz */
  const izq = u => recta([66 + 60 * u, 352], [170 + 60 * u, 48]);
  const der = u => recta([170 + 60 * u, 48], [274 + 60 * u, 352]);
  const banda = (u, i) => {
    const c = arriba.map((p, j) => mezcla(p, abajo[j], u)), [x, y] = c.at(-1), l = 16 + azar(i) * 40;
    for (let s = 1; s <= 10; s++) { const d = l * s / 10; c.push([x - d, y + d * (.2 + .1 * u) + d * d * .0022]); }
    return c;
  };
  /* Capas de atrás hacia adelante: la silueta tapa lo que queda debajo */
  const SIL = { der: [[170, 48], [230, 48], [334, 352], [274, 352]], banda: [...arriba, ...[...abajo].reverse()], izq: [[66, 352], [170, 48], [230, 48], [126, 352]] };
  const TRAMOS = { izq, der, banda }, ORDEN = ['der', 'banda', 'izq'];

  const mini = () => {
    const d = pts => 'M' + pts.filter((_, i) => i % 4 === 0 || i === pts.length - 1).map(p => p.map(v => v.toFixed(0)).join(' ')).join('L');
    return `<svg class="lg" viewBox="14 36 332 328" aria-hidden="true">${ORDEN.map(c => `<path d="${d(SIL[c])}Z" fill="${FONDO}" stroke="${FONDO}" stroke-width="34"/>` + [0, .5, 1].map((u, i) => `<path d="${d(TRAMOS[c](u, i * 3 + 1))}"/>`).join('')).join('')}</svg>`;
  };

  const montar = caja => {
    const cv = document.createElement('canvas'), g = cv.getContext('2d'), calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
    caja.append(cv);
    let W = 0, H = 0, k, ox, oy, n, sil, base, rutas, metal, luces, visto = true, cuadro = 0, t0 = 0;
    const px = p => [p[0] * k + ox, p[1] * k + oy];
    const camino = pts => { const c = new Path2D(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); return c; };

    const medir = () => {
      const r = caja.getBoundingClientRect(); if (!r.width || !r.height) return;
      W = r.width; H = r.height; const dpr = Math.min(devicePixelRatio || 1, 3);
      cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      k = Math.min((H - 8) / 304, (W - 4) / 332); ox = (W - 332 * k) / 2 - 6 * k; oy = (H - 304 * k) / 2 - 48 * k;
      n = Math.max(9, Math.round(60 * k / 4.6));
      sil = {}; base = { der: [], banda: [], izq: [] }; rutas = [];
      for (const c of ORDEN) sil[c] = new Path2D(camino(SIL[c].map(px))), sil[c].closePath();
      for (let i = 0; i <= n; i++) {
        const u = i / n, ruta = [];
        for (const c of ['izq', 'der', 'banda']) {
          const pts = TRAMOS[c](c === 'banda' ? 1 - u : u, i).map(px);
          base[c].push([camino(pts), i === 0 || i === n]);
          pts.forEach(p => ruta.push([...p, c]));
        }
        rutas.push(ruta);
      }
      metal = g.createLinearGradient(ox + 60 * k, oy + 60 * k, ox + 330 * k, oy + 330 * k);
      [[0, '#1c5c34'], [.22, '#2f7d4a'], [.36, '#86c79b'], [.46, '#2f7d4a'], [.7, '#1c5c34'], [.84, '#5fae7a'], [1, '#1f6539']].forEach(s => metal.addColorStop(...s));
      luces = Array.from({ length: Math.round(n * .7) }, (_, i) => ({ h: Math.floor(azar(i + 40) * (n + 1)), f: azar(i + 9), v: .75 + azar(i + 70) * .5 }));
      pintar(performance.now());
    };

    const pintar = ahora => {
      const s = (ahora - t0) / 1000, entra = calmo ? 1 : 1 - (1 - Math.min(1, s / 1.8)) ** 3, COLA = 26;
      g.clearRect(0, 0, W, H); g.lineJoin = 'round';
      const vivas = luces.map(l => {
        const r = rutas[l.h], f = calmo ? l.f : (l.f + s * .13 * l.v) % 1;
        return [r, Math.floor(f * (r.length + COLA))];
      });
      for (const c of ORDEN) {
        g.strokeStyle = FONDO; g.lineWidth = 9; g.lineCap = 'butt'; g.stroke(sil[c]); g.fillStyle = HUECO; g.fill(sil[c]);
        g.strokeStyle = metal; g.setLineDash(entra < 1 ? [420 * k * entra, 900 * k] : []);
        for (const [p, borde] of base[c]) { g.lineWidth = borde ? 1.8 : 1; g.globalAlpha = borde ? 1 : .8; g.stroke(p); }
        g.setLineDash([]); g.strokeStyle = '#c8ff4a'; g.lineWidth = 1.7; g.lineCap = 'round';
        for (const [r, fin] of vivas) for (let j = Math.max(1, fin - COLA); j <= fin && j < r.length; j++) {
          if (r[j][2] !== c || r[j - 1][2] !== c) continue;
          g.globalAlpha = entra * (1 - (fin - j) / COLA) ** 1.6; g.beginPath(); g.moveTo(r[j - 1][0], r[j - 1][1]); g.lineTo(r[j][0], r[j][1]); g.stroke();
        }
        g.globalAlpha = 1;
      }
    };
    const seguir = t => { pintar(t); cuadro = visto && !calmo ? requestAnimationFrame(seguir) : 0; };
    t0 = performance.now();
    new ResizeObserver(medir).observe(caja);
    new IntersectionObserver(([e]) => { visto = e.isIntersecting; if (visto && !cuadro && !calmo && W) cuadro = requestAnimationFrame(seguir); }).observe(caja);
  };
  return { mini, montar };
})();
