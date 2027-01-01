/* Demos en vivo: la cola con física (Morpher) y el humo por bandas (Ari's VFX). Son recreaciones para la web. */
window.DEMOS_VIVAS = (() => {
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const perilla = (id, n, min, max, paso, v) => `<label class="per"><span>${n}<output id="${id}-v">${v}</output></span><input id="${id}" type="range" min="${min}" max="${max}" step="${paso}" value="${v}"></label>`;
  const coma = v => String(v);
  /* Llama a dibujar en cada cuadro mientras el lienzo siga en la página y a la vista */
  const lienzo = (cv, dibujar) => {
    let ver = true;
    const paso = t => { if (!cv.isConnected) return; if (ver && cv.clientWidth) { const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } dibujar(t / 1000, w, h, d); } requestAnimationFrame(paso); };
    new IntersectionObserver(([e]) => ver = e.isIntersecting).observe(cv); requestAnimationFrame(paso);
  };
  return {
    html: {
      cola: `<div class="demo"><div class="ctl">${perilla('c-r', 'rigidez', 0, 1, .05, .35)}${perilla('c-g', 'gravedad', 0, 1, .05, .4)}${perilla('c-a', 'arrastre', 0, 1, .05, .3)}</div>
        <canvas id="c-cv" class="viva" aria-label="Una cola que se mueve según los valores elegidos"></canvas></div>`,
      humo: `<div class="demo"><div class="ctl">${perilla('h-b', 'bandas', 2, 12, 1, 4)}${perilla('h-p', 'pixel', 1, 12, 1, 5)}${perilla('h-v', 'viento', -1, 1, .1, .3)}</div>
        <canvas id="h-cv" class="viva" aria-label="Humo de dibujo animado que sube y cambia con los controles"></canvas></div>`
    },
    activar: {
      cola() {
        const $ = id => document.getElementById(id), cv = $('c-cv'), g = cv.getContext('2d'), N = 12;
        let P = null, dedo = null, val = {};
        const leer = () => { for (const [k, n] of [['r', 'rigidez'], ['g', 'gravedad'], ['a', 'arrastre']]) { val[k] = +$('c-' + k).value; $(`c-${k}-v`).textContent = coma(val[k]); } };
        ['r', 'g', 'a'].forEach(k => $('c-' + k).oninput = leer); leer();
        cv.onpointermove = cv.onpointerdown = e => { const r = cv.getBoundingClientRect(); dedo = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
        cv.onpointerleave = cv.onpointercancel = () => dedo = null;
        lienzo(cv, (t, w, h) => {
          const L = Math.min(w * .62, h * .8) / N, s = calmo ? 0 : 1;
          const fin = dedo ? [dedo[0] * w, dedo[1] * h] : [w * (.26 + .13 * Math.sin(t * 2.1) * s), h * (.4 + .12 * Math.sin(t * 3.3) * s)];
          if (!P || P.w !== w) { P = Array.from({ length: N + 1 }, (_, i) => [fin[0] + i * L, fin[1], fin[0] + i * L, fin[1]]); P.w = w; P.b = [...fin]; }
          P.b[0] += (fin[0] - P.b[0]) * .22; P.b[1] += (fin[1] - P.b[1]) * .22;
          P[0][0] = P[0][2] = P.b[0]; P[0][1] = P[0][3] = P.b[1];
          for (let i = 1; i <= N; i++) { const p = P[i], roce = .995 - val.a * .22, vx = (p[0] - p[2]) * roce, vy = (p[1] - p[3]) * roce; p[2] = p[0]; p[3] = p[1];
            p[0] += vx; p[1] += vy + val.g * L * .05;
            const meta = [P[0][0] + i * L * .94, P[0][1] - i * i * L * .022], f = val.r ** 2 * .22; p[0] += (meta[0] - p[0]) * f; p[1] += (meta[1] - p[1]) * f; }
          for (let k = 0; k < 14; k++) for (let i = 1; i <= N; i++) { const a = P[i - 1], b = P[i], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, q = (d - L) / d; if (i === 1) { b[0] -= dx * q; b[1] -= dy * q; } else { a[0] += dx * q / 2; a[1] += dy * q / 2; b[0] -= dx * q / 2; b[1] -= dy * q / 2; } }
          g.clearRect(0, 0, w, h); g.lineCap = g.lineJoin = 'round';
          const H = 9, ancho = i => L * .62 * Math.sin(Math.PI * Math.min(1, .16 + i / N * .84)) ** .8;
          for (let j = 0; j < H; j++) { const u = j / (H - 1) * 2 - 1; g.beginPath();
            for (let i = 0; i <= N; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(N, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = P[i][0] - (b[1] - a[1]) / d * u * ancho(i), y = P[i][1] + (b[0] - a[0]) / d * u * ancho(i); i ? g.lineTo(x, y) : g.moveTo(x, y); }
            const centro = j === (H - 1) / 2; g.strokeStyle = centro ? '#c8ff4a' : Math.abs(u) === 1 ? '#5fae7a' : '#2f7d4a'; g.lineWidth = w / cv.clientWidth * (centro ? 1.8 : 1.3); g.stroke(); }
          g.fillStyle = '#c8ff4a'; g.beginPath(); g.arc(P[0][0], P[0][1], L * .16, 0, 7); g.fill();
        });
      },
      humo() {
        const $ = id => document.getElementById(id), cv = $('h-cv'), gl = cv.getContext('webgl', { antialias: false });
        const val = {}; const leer = () => ['b', 'p', 'v'].forEach(k => { val[k] = +$('h-' + k).value; $(`h-${k}-v`).textContent = coma(val[k]); });
        ['b', 'p', 'v'].forEach(k => $('h-' + k).oninput = leer); leer();
        if (!gl) return;
        const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
        gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'));
        gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;uniform vec2 R;uniform float T,B,P,V;
          float az(float n){return fract(sin(n*12.9898)*43758.547);}
          vec3 rampa(float x){vec3 a=vec3(.03,.13,.07),b=vec3(.10,.40,.20),c=vec3(.42,.78,.24),d=vec3(.90,1.,.60);return x<.4?mix(a,b,x/.4):x<.75?mix(b,c,(x-.4)/.35):mix(c,d,(x-.75)/.25);}
          void main(){vec2 q=floor(gl_FragCoord.xy/P)*P+P*.5;vec2 u=(q-vec2(R.x*.5,0.))/R.y;float z=-1.,x=0.,b=0.;
            /* Cada bocanada es una bola con su propia luz; se ve la que queda más adelante */
            for(int i=0;i<34;i++){float n=float(i),l=fract(T*.13+n/34.),s=az(n+1.)-.5,k=az(n+7.);
              vec2 c=vec2(s*(.06+.52*l)+V*l*l*.4+sin(T*1.1+n*2.1)*.03*l,.09+l*.78);
              float r=(.045+.085*sin(3.1416*pow(l,.65))*(.6+.6*k))*(1.-smoothstep(.66,1.,l));vec2 d=u-c;float e=r*r-dot(d,d);
              if(e>0.){float h=sqrt(e),y=h+(k-.5)*.07-l*.03;if(y>z){z=y;b=1.;x=dot(vec3(d,h)/r,normalize(vec3(-.5,.75,.45)))*.42+.5-l*.30;}}}
            x=clamp(x,0.,.999);x=floor(x*B)/(B-1.);vec3 c=rampa(clamp(x,0.,1.));gl_FragColor=vec4(c*b,b);}`));
        gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
        const U = n => gl.getUniformLocation(pr, n), [R, T, B, PX, V] = ['R', 'T', 'B', 'P', 'V'].map(U);
        lienzo(cv, (t, w, h, d) => { gl.viewport(0, 0, w, h); gl.uniform2f(R, w, h); gl.uniform1f(T, calmo ? 4 : t); gl.uniform1f(B, val.b); gl.uniform1f(PX, val.p * d); gl.uniform1f(V, val.v); gl.drawArrays(gl.TRIANGLES, 0, 3); });
      }
    }
  };
})();
