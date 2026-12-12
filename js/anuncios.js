/* FlexGo Group - Anuncios emergentes (R-277). Un solo widget, sin librerías.
   Uso: FlexgoAnuncios.iniciar({pagina, rpcUrl, clave, cssUrl, logoUrl?, chatAbierto?})
   - Todo texto del servidor se pinta con textContent (nunca innerHTML con datos).
   - Los estilos vienen del archivo anuncios.css cargado con <link> dentro del Shadow DOM.
   - Si algo falla, no se muestra nada y la página sigue normal. */
(function () {
  'use strict';
  var LOGO = 'data:image/png;base64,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';
  var MAX = 6, RETRASO = 2500, ROTAR = 9000, ESPERA_COOKIES = 60000, TRAS_COOKIES = 2000;
  var memoria = {};
  var iniciado = false;

  function hoyLima() {
    try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
    catch (e) { return new Date(Date.now() - 5 * 3600000).toISOString().slice(0, 10); }
  }
  function leer(store, k) { try { return window[store].getItem(k); } catch (e) { return undefined; } }
  function escribir(store, k, v) { try { window[store].setItem(k, v); return true; } catch (e) { return false; } }

  /* Enlace permitido: https de flexgogroup.com y subdominios, wa.me o ruta propia */
  var RE_FLEX = /^https:\/\/([a-z0-9-]+\.)*flexgogroup\.com([\/?#][^\s<>"]*)?$/i;
  var RE_WA = /^https:\/\/wa\.me\/[0-9]{8,15}([?#][^\s<>"]*)?$/;
  function enlaceOk(u) {
    if (typeof u !== 'string' || !u || u.length > 500 || /[\s<>"\\]/.test(u)) return false;
    if (u.charAt(0) === '/') return u.charAt(1) !== '/';
    return RE_FLEX.test(u) || RE_WA.test(u);
  }
  var RE_IMG = /^https:\/\/((logrin\.)?flexgogroup\.com\/|owtweebqlmoarbsvtiau\.supabase\.co\/storage\/v1\/object\/public\/)[^\s<>"]*$/i;
  function imagenOk(u) { return typeof u === 'string' && u.length <= 500 && RE_IMG.test(u); }
  function logoOk(u) { return typeof u === 'string' && u.length <= 500 && (/^\/(?!\/)[^\s<>"\\]*$/.test(u) || RE_IMG.test(u)); }
  function s(v, max) { return typeof v === 'string' ? v.slice(0, max) : ''; }

  function limpiar(lista) {
    var out = [];
    for (var i = 0; i < lista.length && out.length < MAX; i++) {
      var a = lista[i];
      if (!a || typeof a !== 'object') continue;
      var tipo = a.tipo;
      if (tipo !== 'cifra' && tipo !== 'texto' && tipo !== 'imagen') continue;
      var id = typeof a.id === 'string' && /^[0-9a-f-]{8,40}$/i.test(a.id) ? a.id : '';
      var titulo = s(a.titulo, 120), boton = s(a.boton, 40);
      if (!id || titulo.length < 2 || boton.length < 2 || !enlaceOk(a.enlace)) continue;
      var x = {
        id: id, tipo: tipo, antetitulo: s(a.antetitulo, 60), cifra: s(a.cifra, 12), titulo: titulo, texto: s(a.texto, 300),
        precio: s(a.precio, 80), nota: s(a.nota, 200), boton: boton, enlace: a.enlace,
        imagen: '', frecuencia: a.frecuencia === 'sesion' || a.frecuencia === 'siempre' ? a.frecuencia : 'dia'
      };
      if (tipo === 'cifra' && !x.cifra) continue;
      if (tipo === 'imagen') { if (!imagenOk(a.imagen)) continue; x.imagen = a.imagen; }
      out.push(x);
    }
    return out;
  }

  /* Frecuencia: dia (una vez por día, hora de Lima), sesion, siempre */
  function yaVisto(a) {
    if (a.frecuencia === 'siempre') return false;
    var k = 'flexgo-anuncio-' + a.id;
    if (a.frecuencia === 'dia') {
      var l = leer('localStorage', k);
      if (l !== undefined) return l === hoyLima();
      return leer('sessionStorage', k) === '1' || memoria[k] === 1;
    }
    var ss = leer('sessionStorage', k);
    return ss === undefined ? memoria[k] === 1 : ss === '1';
  }
  function marcarVisto(a) {
    if (a.frecuencia === 'siempre') return;
    var k = 'flexgo-anuncio-' + a.id;
    if (a.frecuencia === 'dia' && escribir('localStorage', k, hoyLima())) return;
    if (!escribir('sessionStorage', k, '1')) memoria[k] = 1;
  }

  function visible(e) {
    if (!e) return false;
    var cs = getComputedStyle(e);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    var r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function cookiesVisibles() {
    var l = document.querySelectorAll('.ck-barra, .ck-panel');
    for (var i = 0; i < l.length; i++) if (visible(l[i])) return true;
    return false;
  }
  function chatAbierto(op) {
    try { if (typeof op.chatAbierto === 'function' && op.chatAbierto()) return true; } catch (e) { /* nada */ }
    return document.documentElement.classList.contains('chat-abierto');
  }
  function esperar(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  /* Espera a que no haya aviso de cookies ni chat abierto: revisa cada 1 s hasta 60 s; abre 2 s después. */
  async function esperarLibre(op) {
    var t = 0;
    for (;;) {
      var hubo = false;
      while (cookiesVisibles() || chatAbierto(op)) {
        hubo = true;
        if (t >= ESPERA_COOKIES) return false;
        await esperar(1000); t += 1000;
      }
      if (!hubo) return true;
      await esperar(TRAS_COOKIES);
      if (!cookiesVisibles() && !chatAbierto(op)) return true;
    }
  }

  function el(tag, cls, txt, attrs) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  function construirSlide(a, n, total) {
    var sl = el('section', 'slide ' + a.tipo, '', { 'aria-label': 'Anuncio ' + (n + 1) + ' de ' + total });
    if (a.tipo === 'imagen') sl.appendChild(el('img', 'foto', '', { src: a.imagen, alt: a.titulo, loading: 'lazy', decoding: 'async' }));
    if (a.antetitulo) sl.appendChild(el('span', 'eyebrow', a.antetitulo));
    if (a.tipo === 'cifra') {
      sl.appendChild(el('div', 'number', a.cifra));
      sl.appendChild(el('div', 'discountline', a.titulo));
      if (a.texto) sl.appendChild(el('h2', '', a.texto));
    } else {
      sl.appendChild(el('h2', '', a.titulo));
      if (a.texto) sl.appendChild(el('p', '', a.texto));
    }
    if (a.precio) sl.appendChild(el('div', 'precio', a.precio));
    if (a.nota) sl.appendChild(el('span', 'note', a.nota));
    sl.hidden = true;
    return sl;
  }

  function montar(lista, op) {
    var host = document.createElement('div');
    host.id = 'flexgo-anuncios';
    var shadow = host.attachShadow({ mode: 'open' });
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = op.cssUrl;
    shadow.appendChild(link);

    var d = el('dialog', '', '', { 'aria-label': 'Anuncios de FlexGo Group' });
    var surface = el('div', 'surface');
    var cerrarBtn = el('button', 'close', '\u00d7', { type: 'button', 'aria-label': 'Cerrar anuncios' });
    var brand = el('div', 'brand');
    brand.appendChild(el('img', '', '', { alt: '', src: logoOk(op.logoUrl) ? op.logoUrl : LOGO }));
    var bt = el('div');
    bt.appendChild(el('b', '', 'Kivo'));
    bt.appendChild(el('small', '', 'by FlexGo Group'));
    brand.appendChild(bt);
    var slidesBox = el('div', 'slides', '', { 'aria-live': 'polite' });
    var slides = lista.map(function (a, i) { var x = construirSlide(a, i, lista.length); slidesBox.appendChild(x); return x; });
    var nav = el('div', 'navigation', '', { 'aria-label': 'Navegación de anuncios' });
    var prev = el('button', 'navbtn prev', '\u2039', { type: 'button', 'aria-label': 'Anuncio anterior' });
    var next = el('button', 'navbtn next', '\u203a', { type: 'button', 'aria-label': 'Anuncio siguiente' });
    var dots = lista.map(function (a, i) { return el('button', 'dot', '', { type: 'button', 'aria-label': 'Ver anuncio ' + (i + 1), 'aria-current': 'false' }); });
    var pausa = el('button', 'pause', 'Pausar', { type: 'button' });
    nav.appendChild(prev); dots.forEach(function (x) { nav.appendChild(x); }); nav.appendChild(next); nav.appendChild(pausa);
    if (lista.length < 2) nav.hidden = true;
    var cta = el('a', 'cta', '', { href: '#' });
    var skip = el('button', 'skip', 'Ahora no', { type: 'button' });
    surface.appendChild(cerrarBtn); surface.appendChild(brand); surface.appendChild(slidesBox); surface.appendChild(nav); surface.appendChild(cta); surface.appendChild(skip);
    d.appendChild(surface);
    shadow.appendChild(d);

    var idx = 0, timer = null, pausado = false, hover = false, startX = null, previo = null, vistas = {};
    try { pausado = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* nada */ }

    function contar(id, tipo) {
      try {
        fetch(op.rpcUrl + 'anuncios_contar', {
          method: 'POST', keepalive: true, credentials: 'omit',
          headers: { 'Content-Type': 'application/json', apikey: op.clave, Authorization: 'Bearer ' + op.clave },
          body: JSON.stringify({ p_id: id, p_tipo: tipo })
        }).then(function () {}, function () {});
      } catch (e) { /* se ignora */ }
    }
    function sincPausa() {
      pausa.textContent = pausado ? 'Reproducir' : 'Pausar';
      pausa.setAttribute('aria-label', pausado ? 'Reproducir anuncios' : 'Pausar anuncios');
    }
    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function reiniciar() {
      parar();
      if (d.open && !pausado && !hover && lista.length > 1) timer = setInterval(function () { mostrar(idx + 1); }, ROTAR);
    }
    function mostrar(i) {
      idx = (i + lista.length) % lista.length;
      slides.forEach(function (x, j) { x.hidden = j !== idx; });
      dots.forEach(function (x, j) { x.setAttribute('aria-current', String(j === idx)); });
      var a = lista[idx];
      cta.textContent = a.boton + ' \u2192';
      cta.setAttribute('href', a.enlace);
      if (!vistas[a.id]) { vistas[a.id] = 1; marcarVisto(a); contar(a.id, 'imp'); }
    }
    function manual(i) { mostrar(i); reiniciar(); }
    function abrir() {
      if (d.open) return;
      previo = document.activeElement;
      vistas = {};
      try { d.showModal(); } catch (e) { d.setAttribute('open', ''); }
      mostrar(0);
      try { cerrarBtn.focus({ preventScroll: true }); } catch (e) { /* nada */ }
      reiniciar();
    }
    function cerrar() {
      parar();
      if (d.open) { try { d.close(); } catch (e) { d.removeAttribute('open'); } }
    }
    d.addEventListener('close', function () {
      parar();
      try { if (previo && previo.focus && document.contains(previo)) previo.focus({ preventScroll: true }); } catch (e) { /* nada */ }
    });
    d.addEventListener('cancel', parar);
    prev.addEventListener('click', function () { manual(idx - 1); });
    next.addEventListener('click', function () { manual(idx + 1); });
    dots.forEach(function (b, i) { b.addEventListener('click', function () { manual(i); }); });
    pausa.addEventListener('click', function () { pausado = !pausado; sincPausa(); reiniciar(); });
    cerrarBtn.addEventListener('click', cerrar);
    skip.addEventListener('click', cerrar);
    cta.addEventListener('click', function () { contar(lista[idx].id, 'clic'); parar(); });
    d.addEventListener('click', function (e) { if (e.target === d) cerrar(); });
    d.addEventListener('mouseenter', function () { hover = true; parar(); });
    d.addEventListener('mouseleave', function () { hover = false; reiniciar(); });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { cerrar(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); manual(idx - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); manual(idx + 1); }
    });
    slidesBox.addEventListener('touchstart', function (e) { startX = e.changedTouches[0].clientX; }, { passive: true });
    slidesBox.addEventListener('touchend', function (e) {
      if (startX !== null) { var dx = e.changedTouches[0].clientX - startX; if (Math.abs(dx) > 45) manual(idx + (dx < 0 ? 1 : -1)); startX = null; }
    }, { passive: true });
    sincPausa();
    document.body.appendChild(host);
    return { host: host, abrir: abrir, cerrar: cerrar, link: link };
  }

  async function pedir(op) {
    var ctl = typeof AbortController === 'function' ? new AbortController() : null;
    var t = ctl ? setTimeout(function () { ctl.abort(); }, 8000) : null;
    try {
      var r = await fetch(op.rpcUrl + 'anuncios_publicos', {
        method: 'POST', credentials: 'omit', signal: ctl ? ctl.signal : undefined,
        headers: { 'Content-Type': 'application/json', apikey: op.clave, Authorization: 'Bearer ' + op.clave },
        body: JSON.stringify({ p_pagina: op.pagina })
      });
      if (!r || !r.ok) return [];
      var j = await r.json();
      if (!j || j.version !== 1 || !Array.isArray(j.anuncios)) return [];
      return j.anuncios;
    } finally { if (t) clearTimeout(t); }
  }

  async function iniciar(op) {
    try {
      if (iniciado || !op || typeof op !== 'object') return null;
      if (typeof op.pagina !== 'string' || typeof op.rpcUrl !== 'string' || typeof op.clave !== 'string' || typeof op.cssUrl !== 'string') return null;
      if (!op.pagina || !op.rpcUrl || !op.clave || !op.cssUrl) return null;
      iniciado = true;
      var lista = limpiar(await pedir(op)).filter(function (a) { return !yaVisto(a); });
      if (!lista.length) return null;
      await esperar(RETRASO);
      if (!(await esperarLibre(op))) return null;
      var w = montar(lista, op);
      /* espera a que cargue el archivo de estilos antes de abrir (máximo 3 s) */
      await new Promise(function (ok) {
        var fin = false, f = function () { if (!fin) { fin = true; ok(); } };
        w.link.addEventListener('load', f); w.link.addEventListener('error', f); setTimeout(f, 3000);
      });
      w.abrir();
      return { cerrar: w.cerrar };
    } catch (e) {
      return null;
    }
  }

  window.FlexgoAnuncios = { iniciar: iniciar };
})();
