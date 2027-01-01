/* Biblioteca, filtro y página de cada proyecto. El contenido está en proyectos.js. */
{
  const $ = id => document.getElementById(id), home = $('home'), ficha = $('ficha');
  const tabs = document.querySelector('.tabs'), shelf = document.querySelector('.shelf');
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const { T, traducir } = IDIOMA;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let tipo = 'todo', abierto = null, alto = 0;

  /* ---------- Portadas ---------- */
  const pintar = () => {
    const ver = PROYECTOS.filter(p => tipo === 'todo' || p.tipos.includes(tipo));
    const ancho = i => tipo === 'todo' ? (i % 3 || i > 3 ? '' : 'w2') : ver.length === 5 ? (i % 3 && i < 4 ? '' : 'w2') : ver.length === 1 ? 'w4' : ver.length === 2 ? 'w2' : '';
    shelf.innerHTML = ver.map((p, i) => `<a class="card ${ancho(i)}" href="#${p.id}" style="view-transition-name:p-${p.id}">
      <div class="cover">${neon(p.neon)}<span class="tec">${esc(p.tec)}</span></div><h3>${esc(p.nombre)}</h3><p>${esc(p.corto)}</p></a>`).join('');
    tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tipo));
    traducir(shelf);
  };
  tabs.innerHTML = [['todo', 'Todo'], ...Object.entries(TIPOS)].map(([k, n]) =>
    `<button type="button" data-t="${k}">${n}<span>${k === 'todo' ? PROYECTOS.length : PROYECTOS.filter(p => p.tipos.includes(k)).length}</span></button>`).join('');
  tabs.onclick = e => {
    const b = e.target.closest('button');
    if (!b || b.dataset.t === tipo) return;
    tipo = b.dataset.t;
    b.scrollIntoView({ block: 'nearest', inline: 'center' });
    if (document.startViewTransition && !calm) document.startViewTransition(pintar); else pintar();
  };

  /* ---------- Demos ---------- */
  const DEMOS = {
    pagos: `<div class="demo"><div class="ctl">
        <button id="d-web" type="button">La persona vuelve a la web <span>6 USD</span></button>
        <button id="d-hook" type="button">Llega el webhook <span>6 USD</span></button>
        <button id="d-ref" type="button">Reembolso parcial <span>−2 USD</span></button>
        <button id="d-reset" type="button">Empezar de cero</button>
        <p class="note">Simulación con montos de ejemplo. No se cobra nada.</p></div>
      <div class="scr"><p>Juntado para un airdrop</p><p class="n" id="d-n"></p><div class="bar"><i id="d-bar"></i></div><p id="d-of"></p><ol id="d-log" aria-live="polite"></ol></div></div>`,
    permisos: `<div class="demo"><div class="ctl perm">${['No romper bloques', 'No poner bloques', 'Sin daño', 'No interactuar', 'No entrar', 'No teletransportarse', 'No montar', 'Conservar inventario', 'Operadores sin límites']
      .map((n, i) => `<button type="button" aria-pressed="${i < 3}">${n}</button>`).join('')}</div><div class="zona"><p>En esta zona</p><ul id="d-zona" aria-live="polite"></ul></div></div>`
  };
  Object.assign(DEMOS, DEMOS_VIVAS.html);
  const activar = {
    ...DEMOS_VIVAS.activar,
    pagos() {
      let vistos, log;
      const poner = () => {
        const n = (vistos.has('pago') ? 6 : 0) - (vistos.has('reembolso') ? 2 : 0);
        $('d-n').textContent = '$' + n; $('d-bar').style.width = n * 10 + '%'; $('d-of').textContent = n * 10 + T(' % de 10 USD');
        $('d-ref').disabled = !vistos.has('pago');
        $('d-log').replaceChildren(...log.slice(0, 3).map(t => Object.assign(document.createElement('li'), { textContent: t })));
      };
      const aviso = (clave, de, ok) => { const ya = vistos.has(clave); vistos.add(clave); log.unshift(T(de) + ': ' + T(ya ? 'ya estaba registrado, no cambia nada' : ok)); poner(); };
      $('d-web').onclick = () => aviso('pago', 'Web', 'pago nuevo, suma 6 USD');
      $('d-hook').onclick = () => aviso('pago', 'Webhook', 'pago nuevo, suma 6 USD');
      $('d-ref').onclick = () => aviso('reembolso', 'Reembolso', 'resta solo 2 USD');
      $('d-reset').onclick = () => { vistos = new Set(); log = [T('Esperando el primer aviso')]; poner(); };
      vistos = new Set(['pago']); log = ['Web: ' + T('pago nuevo, suma 6 USD')]; poner();
    },
    permisos() {
      const caja = ficha.querySelector('.perm');
      const poner = () => {
        const F = ['Nadie puede romper bloques', 'Nadie puede poner bloques', 'Nadie recibe daño', 'Nadie puede interactuar con los bloques', 'Nadie puede entrar caminando', 'Nadie puede teletransportarse', 'Nadie puede subirse a monturas', 'Quien muere conserva sus cosas', 'Los operadores no tienen límites'];
        const b = [...caja.children].map(b => b.getAttribute('aria-pressed') === 'true'), on = F.filter((t, i) => b[i]);
        $('d-zona').innerHTML = (on.length ? on : ['No hay restricciones']).map(t => `<li>${T(t)}</li>`).join('');
      };
      caja.onclick = e => { const b = e.target.closest('button'); if (b) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); poner(); } };
      poner();
    }
  };

  /* ---------- Página de un proyecto ---------- */
  const parte = s => `<section class="part">${s.titulo ? `<h2>${esc(s.titulo)}</h2>` : ''}${s.texto ? `<p class="t">${esc(s.texto)}</p>` : ''}
    <div class="in">${s.fotos ? `<div class="shots">${s.fotos.map(([src, alt, w, h]) => `<img src="${src}" alt="${esc(alt)}" width="${w}" height="${h}" style="flex-grow:${w / h}" loading="lazy">`).join('')}</div>` : ''}
    ${s.pasos ? `<ol class="steps">${s.pasos.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('')}</ol>` : ''}
    ${s.lista ? `<dl class="list">${s.lista.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : ''}
    ${s.demo ? DEMOS[s.demo] : ''}</div>
    ${s.nota ? `<p class="note">${esc(s.nota)}</p>` : ''}</section>`;
  const armar = p => {
    const sig = PROYECTOS[(PROYECTOS.indexOf(p) + 1) % PROYECTOS.length];
    ficha.innerHTML = `<div class="hero"><div class="wrap">
        <div class="say"><a class="back" href="#proyectos">Volver a proyectos</a><h1 tabindex="-1" style="outline:0">${esc(p.nombre)}</h1><p>${esc(p.texto)}</p></div>
        <div class="pic">${neon(p.neon)}</div></div></div>
      <div class="body"><div class="wrap">
        <dl class="facts">${p.ficha.map(([a, b, url]) => `<div><dt>${esc(a)}</dt><dd>${url ? `<a href="${url}">${esc(b).replace(/\./g, '<wbr>.')}</a>` : esc(b)}</dd></div>`).join('')}</dl>
        ${p.cifras ? `<div class="nums">${p.cifras.map(([n, t]) => `<div><b>${n}</b><span>${esc(t)}</span></div>`).join('')}</div>` : ''}
        ${p.partes.map(parte).join('')}
        <a class="next" href="#${sig.id}">${esc(sig.nombre)}<span>Siguiente proyecto</span></a></div></div>`;
    traducir(ficha);
    p.partes.forEach(s => s.demo && activar[s.demo]());
  };

  const ruta = () => {
    const h = location.hash.slice(1), p = PROYECTOS.find(p => p.id === h), venia = abierto;
    if (p) {
      if (!abierto) alto = scrollY;
      abierto = p; armar(p); home.hidden = true; ficha.hidden = false;
      document.title = T(p.nombre) + ' · Ariatta';
      SURCO.trazar(); scrollTo(0, 0);
      if (venia) ficha.querySelector('h1').focus({ preventScroll: true });
      return;
    }
    if (h === 'contacto' && abierto) return $('contacto').scrollIntoView();
    abierto = null; home.hidden = false; ficha.hidden = true; ficha.replaceChildren(); document.title = 'Ariatta portfolio'; SURCO.trazar();
    if (venia && (h === 'proyectos' || !h)) scrollTo(0, alto);
    else if (h && $(h)) h === 'inicio' ? scrollTo(0, 0) : $(h).scrollIntoView();
  };
  document.querySelector('.me').insertAdjacentHTML('afterbegin', LOGO.mini());
  LOGO.montar($('fig-home'));
  /* ---------- Idioma ---------- */
  const lengua = $('idioma');
  const poner = () => {
    [document.querySelector('header'), home, $('contacto')].forEach(traducir);
    const en = IDIOMA.actual === 'en';
    lengua.textContent = en ? 'ES' : 'EN'; lengua.lang = en ? 'es' : 'en';
    lengua.setAttribute('aria-label', en ? 'Ver en español' : 'View in English');
  };
  lengua.onclick = () => {
    IDIOMA.cambiar(); poner();
    if (abierto) { const y = scrollY; armar(abierto); document.title = T(abierto.nombre) + ' · Ariatta'; scrollTo(0, y); }
  };
  pintar(); poner();
  addEventListener('hashchange', ruta);
  if (location.hash) ruta();
}
