// Aviso y consentimiento de cookies de FlexGo (26-nov-2026; consentimiento encendido el 21-dic-2026).
//
// MODO «consentimiento» (POR DEFECTO desde el 21-dic-2026): barra con tres botones del mismo tamaño:
//   Aceptar, Rechazar y Configurar. Guarda localStorage flexgo-consentimiento =
//   {"v":1,"fecha":"…","analitica":false,"publicidad":false}.
//   - Nada de los píxeles se carga ni se escribe antes de aceptar. Rechazar = no se carga nada.
//   - analitica  -> Google tag (GA4, sin señales de publicidad ni personalización de anuncios).
//   - publicidad -> Meta Pixel (sin coincidencia avanzada) y TikTok Pixel (sin identify).
//   - Los píxeles SOLO se cargan en las páginas públicas de marketing de la LISTA BLANCA (más abajo).
//     En contacto, arma-tu-plan, legal/*, 404 y connect/ se muestra el aviso, pero no se carga ningún píxel.
//   - Al hacer clic en un enlace a WhatsApp (wa.me o api.whatsapp.com), y solo con consentimiento, se envía el
//     evento «Contact» (Meta y TikTok) o «generate_lead» (Google). Nunca el texto del mensaje ni teléfonos.
//   - Este archivo NO lee la conversación del chat de Kivo ni ningún formulario.
//   - Cambiar de opinión: los enlaces con data-cookies-panel (el pie dice «Cambiar mi elección de cookies») reabren el panel.
//     Si se retira un permiso que ya estaba dado, se borran las cookies _ga, _ga_*, _gid, _fbp, _fbc, _ttp,
//     _tt_enable_cookie y ttclid (en este dominio y en el dominio superior) y la página se recarga para que
//     los píxeles dejen de funcionar.
// MODO «aviso» (opcional, data-modo="aviso"): solo almacenamiento necesario; barra con «Más información» y
//   «Entendido». Guarda localStorage flexgo-aviso-cookies = "v1". No carga nada.
//
// Scripts opcionales de otras páginas: <script type="text/plain" data-consent="analitica" data-src="https://…"></script>
// se cargan solo tras aceptar esa categoría.
//
// Uso: <link rel="stylesheet" href="css/cookies.css?v=2">
//      <script src="js/cookies.js?v=8" data-politica="legal/cookies.html"></script>
// Las páginas con píxeles deben permitir los dominios de Google, Meta y TikTok en su Content-Security-Policy.
(() => {
  'use strict';
  // ÚNICO lugar del texto del aviso. Cada sitio lo cambia aquí, o con data-texto en la etiqueta del script.
  const AVISO_TEXTO = 'Usamos solo el almacenamiento necesario para que esta página funcione (tu conversación con Kivo y tus preferencias). No usamos cookies de publicidad ni de analítica.';
  const CONSENT_TEXTO = 'Usamos cookies necesarias para que la página funcione. Si aceptas, también usamos cookies de analítica y publicidad para medir qué anuncios funcionan. Puedes rechazar sin perder nada.';
  const S = document.currentScript;
  const POLITICA = S?.dataset.politica || 'legal/cookies.html';
  const MODO = S?.dataset.modo === 'aviso' ? 'aviso' : 'consentimiento';
  const TEXTO = S?.dataset.texto || (MODO === 'aviso' ? AVISO_TEXTO : CONSENT_TEXTO);
  const AVISO = 'flexgo-aviso-cookies';
  const CONS = 'flexgo-consentimiento';

  // IDs públicos de los píxeles (no son secretos).
  const GOOGLE_ID = 'G-TJEEYHGR91';
  const META_ID = '2443008203141820';
  const TIKTOK_ID = 'DCKT7FBC77UDIBEMSI9G';
  // Lista blanca: solo páginas públicas de marketing, en la raíz del sitio (nombre sin .html; '' = inicio).
  const PAGINAS_CON_PIXELES = ['', 'index', 'kivo', 'kivo-hoteles', 'kivo-restaurantes', 'kivo-consultorios',
    'logrin', 'logrin-hoteles', 'logrin-restaurantes', 'logrin-consultorios', 'creago', 'elio', 'eleva',
    'paginas-web', 'nosotros', 'tarapoto', 'aliados', 'noticias', 'wow-market'];
  const pixelesPermitidos = (() => {
    const partes = location.pathname.split('/').filter(Boolean);
    if (partes.length > 1) return false; // carpetas (legal/, connect/, borradores…) nunca
    return PAGINAS_CON_PIXELES.includes((partes[0] || '').replace(/\.html$/i, ''));
  })();

  const leer = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };
  const el = (tag, props = {}, ...hijos) => { const n = Object.assign(document.createElement(tag), props); n.append(...hijos); return n; };
  const boton = (texto, fn, clase = 'ck-btn') => { const b = el('button', { type: 'button', className: clase }, texto); b.addEventListener('click', fn); return b; };

  let barra = null;
  const quitar = () => { barra?.remove(); barra = null; };

  // ---------- Modo aviso ----------
  const aviso = () => {
    if (leer(AVISO) === 'v1') return;
    barra = el('div', { className: 'ck-barra', role: 'region', ariaLabel: 'Aviso de cookies' },
      el('p', { className: 'ck-texto' }, TEXTO),
      el('div', { className: 'ck-botones' },
        el('a', { className: 'ck-btn ck-sec', href: POLITICA }, 'Más información'),
        boton('Entendido', () => { guardar(AVISO, 'v1'); quitar(); })));
    document.body.append(barra);
  };

  // ---------- Píxeles (solo tras el consentimiento) ----------
  const cargados = { analitica: false, publicidad: false };
  const cargarScript = (src) => { const n = document.createElement('script'); n.async = true; n.src = src; document.head.append(n); };

  const cargarGoogle = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); }; // gtag exige «arguments», no un arreglo
    window.gtag('js', new Date());
    window.gtag('set', 'allow_google_signals', false);
    window.gtag('config', GOOGLE_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    cargarScript(`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ID}`);
  };

  const cargarMeta = () => {
    // Código estándar de Meta Pixel. Sin coincidencia avanzada (autoConfig apagado): no se leen formularios.
    (function (f, b, e, v) {
      if (f.fbq) return;
      const n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      const t = b.createElement(e); t.async = true; t.src = v;
      const s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('set', 'autoConfig', false, META_ID);
    window.fbq('init', META_ID);
    window.fbq('track', 'PageView');
  };

  const cargarTikTok = () => {
    // Código estándar de TikTok Pixel. Solo ttq.load y ttq.page; sin identify.
    (function (w, d, t) {
      w.TiktokAnalyticsObject = t;
      const ttq = w[t] = w[t] || [];
      ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent'];
      ttq.setAndDefer = function (o, m) { o[m] = function () { o.push([m].concat(Array.prototype.slice.call(arguments, 0))); }; };
      for (let i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
      ttq.instance = function (id) {
        const inst = ttq._i[id] || [];
        for (let i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(inst, ttq.methods[i]);
        return inst;
      };
      ttq.load = function (id, opciones) {
        const url = 'https://analytics.tiktok.com/i18n/pixel/events.js';
        ttq._i = ttq._i || {}; ttq._i[id] = []; ttq._i[id]._u = url;
        ttq._t = ttq._t || {}; ttq._t[id] = +new Date();
        ttq._o = ttq._o || {}; ttq._o[id] = opciones || {};
        const n = d.createElement('script'); n.type = 'text/javascript'; n.async = true;
        n.src = `${url}?sdkid=${id}&lib=${t}`;
        const s = d.getElementsByTagName('script')[0]; s.parentNode.insertBefore(n, s);
      };
      ttq.load(TIKTOK_ID);
      ttq.page();
    })(window, document, 'ttq');
  };

  const cargarPixeles = (c) => {
    if (!pixelesPermitidos || !c) return;
    if (c.analitica && !cargados.analitica) { cargados.analitica = true; cargarGoogle(); }
    if (c.publicidad && !cargados.publicidad) { cargados.publicidad = true; cargarMeta(); cargarTikTok(); }
  };

  // Medición útil sin datos personales: clic a WhatsApp = «Contact». Solo se envía el nombre del evento.
  document.addEventListener('click', (e) => {
    if (!cargados.analitica && !cargados.publicidad) return;
    const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (!a) return;
    let host = '';
    try { host = new URL(a.getAttribute('href'), location.href).hostname.replace(/^www\./, ''); } catch { return; }
    if (host !== 'wa.me' && host !== 'api.whatsapp.com') return;
    try {
      if (cargados.publicidad) { window.fbq?.('track', 'Contact'); window.ttq?.track('Contact'); }
      if (cargados.analitica) window.gtag?.('event', 'generate_lead');
    } catch { /* la medición nunca debe romper la página */ }
  }, true);

  // Borrar las cookies de medición al retirar el permiso.
  const borrarCookies = () => {
    const nombres = document.cookie.split(';').map((p) => p.split('=')[0].trim())
      .filter((n) => /^(_ga|_ga_.+|_gid|_fbp|_fbc|_ttp|_tt_enable_cookie|ttclid)$/.test(n));
    const partes = location.hostname.split('.');
    const dominios = [undefined, location.hostname];
    for (let i = 1; i < partes.length - 1; i++) dominios.push('.' + partes.slice(i).join('.'));
    nombres.forEach((n) => dominios.forEach((d) => {
      document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ''}`;
    }));
  };

  // Al recargar con un permiso retirado, Google/Meta/TikTok pueden haber reescrito su cookie al cerrar la página: se vuelve a limpiar.
  const borrarSobrantes = (c) => {
    const grupos = [];
    if (!c.analitica) grupos.push(/^(_ga|_ga_.+|_gid)$/);
    if (!c.publicidad) grupos.push(/^(_fbp|_fbc|_ttp|_tt_enable_cookie|ttclid)$/);
    const nombres = document.cookie.split(';').map((p) => p.split('=')[0].trim()).filter((n) => grupos.some((g) => g.test(n)));
    const partes = location.hostname.split('.');
    const dominios = [undefined, location.hostname];
    for (let i = 1; i < partes.length - 1; i++) dominios.push('.' + partes.slice(i).join('.'));
    nombres.forEach((n) => dominios.forEach((d) => {
      document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ''}`;
    }));
  };

  // ---------- Modo consentimiento ----------
  const consentimiento = () => { try { return JSON.parse(leer(CONS) || 'null'); } catch { return null; } };
  const activar = (c) => {
    cargarPixeles(c);
    document.querySelectorAll('script[type="text/plain"][data-consent]').forEach((s) => {
      if (!c?.[s.dataset.consent] || s.dataset.activado) return;
      s.dataset.activado = '1';
      const n = document.createElement('script');
      if (s.dataset.src) n.src = s.dataset.src; else n.textContent = s.textContent;
      document.head.append(n);
    });
  };
  const decidir = (analitica, publicidad) => {
    const previo = consentimiento();
    const retira = Boolean(previo) && ((previo.analitica && !analitica) || (previo.publicidad && !publicidad));
    const c = { v: 1, fecha: new Date().toISOString(), analitica, publicidad };
    guardar(CONS, JSON.stringify(c));
    quitar();
    if (retira) { borrarCookies(); location.reload(); return; } // al recargar ya no se carga lo retirado
    activar(c);
  };
  const panel = (configurar = false) => {
    quitar();
    const previo = consentimiento() || { analitica: false, publicidad: false };
    const casilla = (id, nombre, desc, marcado, fijo) => el('label', { className: 'ck-cat', htmlFor: id },
      el('input', { type: 'checkbox', id, checked: marcado, disabled: fijo }),
      el('span', {}, el('b', {}, nombre), ` ${desc}`));
    const cats = el('div', { className: 'ck-cats', hidden: !configurar },
      casilla('ck-nec', 'Necesarias.', 'Siempre activas: hacen que la página funcione.', true, true),
      casilla('ck-ana', 'Analítica.', 'Nos ayudan a saber qué páginas se visitan y cuántos clics llegan a WhatsApp, sin datos personales.', Boolean(previo.analitica), false),
      casilla('ck-pub', 'Publicidad.', 'Nos dicen si nuestros anuncios funcionan.', Boolean(previo.publicidad), false));
    const guardarConf = boton('Guardar mi elección', () => decidir(cats.querySelector('#ck-ana').checked, cats.querySelector('#ck-pub').checked));
    guardarConf.hidden = !configurar;
    barra = el('div', { className: 'ck-barra ck-consent', role: 'dialog', ariaLabel: 'Tus preferencias de cookies' },
      el('p', { className: 'ck-texto' }, `${TEXTO} `, el('a', { href: POLITICA }, 'Política de cookies')),
      cats,
      el('div', { className: 'ck-botones ck-iguales' },
        boton('Aceptar', () => decidir(true, true)),
        boton('Rechazar', () => decidir(false, false)),
        boton('Configurar', () => { cats.hidden = false; guardarConf.hidden = false; }),
        guardarConf));
    document.body.append(barra);
  };

  const iniciar = () => {
    document.querySelectorAll('[data-cookies-panel]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      if (MODO === 'aviso') { try { localStorage.removeItem(AVISO); } catch { /* nada */ } aviso(); } else panel(true);
    }));
    if (MODO === 'aviso') { aviso(); return; }
    const c = consentimiento();
    if (c) { if (!c.analitica || !c.publicidad) borrarSobrantes(c); activar(c); } else panel();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
