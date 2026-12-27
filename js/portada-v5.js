/* Portada rediseñada (27-dic): pestañas, simuladores, catálogo, Arma tu plan, preguntas y contacto.
   Sin estilos ni manejadores en línea (la web solo permite script-src y style-src 'self'). */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const WA = 'https://wa.me/51917952528?text=';
  const wa = (t) => WA + encodeURIComponent(t);
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html) n.innerHTML = html; return n; };
  const marcar = (lista, activo, cls = 'active') => lista.forEach((b) => b.classList.toggle(cls, b === activo));
  // ¿La consola tiene apagado este servicio? (servicios.js lo oculta con una regla de estilo)
  const apagado = (id) => { const s = el('span'); s.dataset.sv = id; document.body.append(s); const si = getComputedStyle(s).display === 'none'; s.remove(); return si; };

  /* Enlaces de WhatsApp */
  $$('[data-wa]').forEach((a) => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

  /* Command Center */
  $$('[data-cmd]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-cmd]').forEach((x) => { x.className = 'cmd-tab' + (x === b ? (b.dataset.cmd === 'kivo' ? ' active-wa' : ' active-logrin') : ''); });
    $$('[data-vista]').forEach((v) => { v.hidden = v.dataset.vista !== b.dataset.cmd; });
  }));

  /* Cinta continua: se duplica para que no tenga corte */
  const cinta = $('#cinta');
  if (cinta) [...cinta.children].forEach((n) => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); cinta.append(c); });

  /* Chats de Kivo en vivo: escribe, responde, cierra y pasa al siguiente rubro (ejemplos ficticios) */
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ORDEN = ['restaurantes', 'hoteles', 'consultorios'];
  const SIM = {
    restaurantes: { av: 'R', t: 'Pollería de ejemplo · Kivo', s: 'ARM 95 · Pedido listo', n: 'Tu equipo lo confirma', m: [
      ['in', 'Hola, ¿hacen delivery? Quiero 2 cuartos de pollo y una parrilla familiar.', '19:42'],
      ['out', '¡Hola! Sí hacemos delivery. Anoto 2 cuartos y 1 parrilla familiar. ¿Me indicas tu dirección y cómo pagas?', '19:42'],
      ['in', 'Jr. Recreo 245, a nombre de Rosa. Pago con Yape.', '19:43'],
      ['out', 'Gracias, Rosa. ¿Te sumo una chicha para acompañar?', '19:43'],
      ['in', 'Sí, una jarra.', '19:44'],
      ['out', 'Listo. Anoté tu pedido y aviso al equipo para que te confirme el total.', '19:44'],
      ['fin', '✅ Pedido anotado · tu equipo lo confirma']] },
    hoteles: { av: 'H', t: 'Hospedaje de ejemplo · Kivo', s: 'ARM 93 · Quiere reservar', n: 'Recepción confirma', m: [
      ['in', 'Buenas noches, ¿tienen habitación matrimonial del 14 al 16?', '23:18'],
      ['out', '¡Buenas noches! Anoto tu solicitud para esas fechas. ¿A nombre de quién la registro y cuántas personas serán?', '23:18'],
      ['in', 'Luis, somos dos. Llegamos el viernes a las 2 p. m.', '23:19'],
      ['out', 'Perfecto, Luis. ¿Algún pedido especial para su llegada?', '23:19'],
      ['in', 'Si se puede, lejos de la calle.', '23:20'],
      ['out', 'Anotado. Recepción te confirma la disponibilidad y el precio.', '23:20'],
      ['fin', '✅ Reserva solicitada · recepción confirma']] },
    consultorios: { av: 'C', t: 'Consultorio de ejemplo · Kivo', s: 'ARM 96 · Quiere cita', n: 'Cita en la agenda (Pro y Ultra)', m: [
      ['in', 'Hola, quiero una limpieza dental mañana en la tarde.', '11:05'],
      ['out', '¡Hola! Mañana por la tarde hay 3:30 p. m. y 5:00 p. m. ¿Cuál prefieres?', '11:05'],
      ['in', 'A las 5:00 p. m., soy Ana.', '11:06'],
      ['out', 'Listo, Ana. Te dejo anotada a las 5:00 p. m.', '11:06'],
      ['in', '¡Gracias!', '11:06'],
      ['fin', '✅ Cita anotada · el consultorio recibe el aviso']] },
  };
  const burbuja = ([q, t, h]) => q === 'fin' ? el('div', 'wa-fin', t) : el('div', 'wa-msg ' + q,
    (q === 'out' ? '<span class="wa-tag">✦ Kivo</span><br>' : '') + t + '<div class="wa-meta">' + h + (q === 'out' ? ' <span class="wa-check">✓✓</span>' : '') + '</div>');
  // Avisa cuando algo entra o sale de la pantalla: solo se mueve lo que se está mirando
  const alVer = (nodo, fn) => {
    if (!('IntersectionObserver' in window)) { fn(true); return; }
    new IntersectionObserver((e) => fn(e[e.length - 1].isIntersecting), { threshold: 0.05 }).observe(nodo);
  };
  const chat = (tel, inicio, alCambiar) => {
    const caja = $('.wa-body', tel), titulo = $('.wa-user strong', tel), av = $('.wa-avatar', tel),
      estado = $('.wa-user span', tel), nota = $$('.wa-arm-strip span', tel);
    let reloj, visible = false;
    const espera = (f, ms) => { reloj = setTimeout(() => { if (visible && !document.hidden) f(); else espera(f, 500); }, ms); };
    const abajo = () => { caja.scrollTop = caja.scrollHeight; };
    const mostrar = (k) => {
      clearTimeout(reloj);
      const d = SIM[k];
      av.textContent = d.av; titulo.textContent = d.t; nota[0].textContent = d.s; nota[1].textContent = d.n;
      estado.textContent = '● en línea'; caja.replaceChildren();
      if (alCambiar) alCambiar(k);
      if (quieto) { caja.replaceChildren(...d.m.map(burbuja)); return; }
      const paso = (i) => {
        if (i >= d.m.length) { espera(() => mostrar(ORDEN[(ORDEN.indexOf(k) + 1) % ORDEN.length]), 3200); return; }
        const m = d.m[i];
        if (m[0] === 'out') {
          estado.textContent = '● escribiendo…';
          const p = el('div', 'wa-msg out wa-puntos', '<i></i><i></i><i></i>');
          caja.append(p); abajo();
          espera(() => { p.remove(); estado.textContent = '● en línea'; caja.append(burbuja(m)); abajo(); paso(i + 1); }, 1200);
        } else espera(() => { caja.append(burbuja(m)); abajo(); paso(i + 1); }, m[0] === 'fin' ? 500 : 900);
      };
      paso(0);
    };
    alVer(tel, (v) => { visible = v; });
    mostrar(inicio);
    return mostrar;
  };
  const telHero = $('.command-shell .wa-phone');
  if (telHero) chat(telHero, 'restaurantes');
  if ($('#simMsgs')) {
    const verSim = chat($('.kivo-sim-box .wa-phone'), 'hoteles', (k) => marcar($$('[data-sim]'), $('[data-sim="' + k + '"]')));
    $$('[data-sim]').forEach((b) => b.addEventListener('click', () => verSim(b.dataset.sim)));
  }

  /* Gráficos que crecen y siguen moviéndose mientras se miran (datos de ejemplo) */
  const altura = (bar, v) => { bar.className = 'bar-rect h' + v; };
  const ACTIVIDAD = ['Venta registrada · Chicha: stock 24 → 23', 'Pago con Yape anotado en caja', 'Venta registrada · Pollo: stock 18 → 16',
    'Aviso: arroz llegó al stock mínimo', 'Compra anotada · Gaseosa: stock 6 → 30', 'Pedido entregado'];
  const vivo = (grafico, linea) => {
    let visible = false, paso = 0;
    const barras = () => $$('.bar-rect', grafico);
    const crecer = () => {
      barras().forEach((b) => { b.dataset.meta = b.dataset.meta || b.className.match(/h(\d+)/)[1]; });
      if (quieto) return;
      barras().forEach((b) => altura(b, 1));
      void grafico.offsetHeight;
      if (visible) setTimeout(() => barras().forEach((b) => altura(b, b.dataset.meta)), 80);
    };
    crecer();
    alVer(grafico, (v) => { if (v === visible) return; visible = v; if (v) crecer(); });
    if (!quieto) setInterval(() => {
      if (!visible || document.hidden) return;
      const l = barras(); if (!l.length) return;
      const b = l[Math.floor(Math.random() * l.length)];
      altura(b, Math.max(3, Math.min(10, Number(b.dataset.meta) + Math.floor(Math.random() * 5) - 2)));
      linea.textContent = '● ' + ACTIVIDAD[paso++ % ACTIVIDAD.length] + ' (ejemplo)';
    }, 1500);
    return crecer;
  };
  const lineaViva = (despues) => { const l = el('div', 'fx-actividad', '● Actividad de ejemplo'); despues.after(l); return l; };

  /* Panel de Logrin */
  const LG = {
    ventas: ['Ventas y caja por turnos', 'Registra ventas desde el celular o la computadora, con efectivo, Yape o Plin, y cierra caja por turno.', [['Venta', 'Rápida'], ['Caja', 'Por turnos'], ['Pagos', 'Yape y Plin']], [5, 6, 5, 7, 9, 10, 8]],
    inventario: ['Inventario y avisos', 'Cada venta descuenta el stock y recibes un aviso por correo al llegar al mínimo.', [['Se mide en', 'Unidad o kg'], ['Aviso', 'Stock mínimo'], ['Carga', 'Desde Excel']], [9, 8, 8, 7, 7, 6, 9]],
    clientes: ['Clientes e historial', 'Quién te compra, qué compra y cuándo volvió.', [['Ficha', 'Por cliente'], ['Historial', 'De compras'], ['Seguimiento', 'De pedidos']], [4, 5, 6, 6, 7, 8, 9]],
    finanzas: ['Finanzas y gastos (desde Pro)', 'Anota compras y gastos para saber cuánto ganas de verdad.', [['Gastos', 'Por categoría'], ['Margen', 'Claro'], ['Desde', 'Plan Pro']], [6, 7, 7, 8, 8, 9, 10]],
    metas: ['Metas del equipo (desde Pro)', 'Define objetivos y mira el avance del día y del mes.', [['Meta', 'Diaria'], ['Equipo', 'Por usuario'], ['Desde', 'Plan Pro']], [4, 6, 6, 7, 8, 9, 10]],
  };
  const dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  const logrin = (k) => {
    const d = LG[k];
    if (!d || !$('#lgKpis')) return;
    $('#lgTitle').textContent = d[0]; $('#lgDesc').textContent = d[1];
    $('#lgKpis').replaceChildren(...d[2].map(([a, b]) => el('div', 'mini-kpi', '<span>' + a + '</span><strong>' + b + '</strong>')));
    $('#lgChart').replaceChildren(...d[3].map((v, i) => el('div', 'bar-col', '<div class="bar-rect h' + v + '"></div><span>' + dias[i] + '</span>')));
  };
  $$('[data-lg]').forEach((b) => b.addEventListener('click', () => { marcar($$('[data-lg]'), b); logrin(b.dataset.lg); }));
  logrin('ventas');

  const graficoLg = $('#lgChart');
  if (graficoLg) {
    const moverLg = vivo(graficoLg, lineaViva(graficoLg));
    $$('[data-lg]').forEach((b) => b.addEventListener('click', moverLg));
  }
  const graficoHero = $('.cmd-logrin-card .bars-chart');
  if (graficoHero) vivo(graficoHero, lineaViva(graficoHero));

  /* Rubros */
  $$('[data-rubro]').forEach((b) => b.addEventListener('click', () => {
    marcar($$('[data-rubro]'), b);
    $$('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== b.dataset.rubro; });
  }));

  /* Catálogo: id, grupo, rótulo, nombre, corto, precio, enlace, texto del enlace, logo, resuelve, incluye */
  const L = 'assets/imagenes/logos/';
  const SERVICIOS = [
    ['kivo', 'ia', 'Atención con IA', 'Kivo Agentes (ARM)', 'Atiende 24/7 en WhatsApp, web y redes, toma pedidos y citas y califica de 0 a 100.', 'Desde S/ 79 al mes', 'kivo.html', 'kivo.webp', 'Respuestas que llegan tarde, ventas que se pierden y no saber a quién atender primero.', ['Responde con la información real de tu negocio; si no sabe algo, te avisa.', 'Califica cada interesado de 0 a 100 (ARM).', 'Toma pedidos, y en Pro y Ultra agenda citas.', 'Entiende fotos y audios de WhatsApp en Pro y Ultra.', 'Puedes pausarlo y tomar tú el chat.', 'WhatsApp incluido; Instagram o Facebook con Red extra (S/ 49).']],
    ['logrin', 'gestion', 'Gestión y ventas', 'Logrin Negocio', 'Ventas, caja, inventario, clientes, finanzas y metas en la nube.', 'Desde S/ 99 al mes (con IGV)', 'https://logrin.flexgogroup.com/', 'logrin.webp', 'Cuadernos perdidos, caja que no cuadra y productos que se acaban sin avisar.', ['Ventas desde el celular o la computadora, con caja por turnos.', 'Inventario con aviso al llegar al mínimo.', 'Clientes, compras y gastos.', 'Usuarios y permisos para tu equipo.', 'Planes propios para restaurantes, alojamientos y colegios.']],
    ['webs', 'digital', 'Presencia digital', 'Páginas web y landing pages', 'Webs rápidas, que se ven bien en el celular y están listas para Google.', 'S/ 350 · S/ 850 · desde S/ 1.500', 'paginas-web.html', '', 'No tener un sitio propio donde te encuentren y te escriban.', ['Landing S/ 350: una página de unas 5 secciones, en 7 días hábiles.', 'Pro S/ 850: varias páginas, con catálogo o galería.', 'Ultra desde S/ 1.500: a medida y conectada con tus sistemas.', 'Dominio y hosting aparte: S/ 250 al año con nombre propio.', 'Mantenimiento opcional: S/ 39 al mes.']],
    ['mercadito', 'gestion', 'Tienda digital', 'WOW Market', 'Tu tienda en línea con enlace propio para compartir.', 'Abrir tienda es gratis por lanzamiento', 'wow-market.html', 'wow-market.png', 'Mostrar tu catálogo y recibir pedidos sin pagar una web a medida.', ['Portada con descripción, productos, QR y enlace.', 'Para tu biografía de redes y WhatsApp.', 'El pago y la entrega se coordinan con tu cliente.']],
    ['creago', 'ia', 'Contenido', 'CreaGo', 'Planifica tu mes y crea imágenes y textos con la voz de tu marca.', 'Empieza gratis: 6 imágenes y 30 textos', 'creago.html', 'creago.webp', 'No saber qué publicar y que las redes queden abandonadas.', ['Planificación de contenido.', 'Textos e imágenes con la voz de tu marca.', 'Puedes subir tu propio diseño.']],
    ['elio', 'ia', 'IA personal', 'Elio', 'Para estudiar, investigar y trabajar, con citas y tu biblioteca.', 'Gratis · Plus S/ 56.99 · Pro S/ 99.99 · Ultra S/ 159.99', 'elio.html', 'elio.webp', 'Tareas que toman horas: investigar, redactar y ordenar información.', ['4 niveles y modo Automático.', 'Citas en APA 7, Vancouver e ISO 690.', 'Mi Biblioteca y Mi día.', 'Crea imágenes a partir de tu descripción.']],
    ['normago', 'ia', 'IA jurídica', 'NormaGo', 'Investiga y analiza el derecho peruano con fuentes oficiales.', 'Plan Free: 5 consultas al día', 'https://normago.flexgogroup.com/', 'normago.webp', 'Horas buscando una norma.', ['Consultas sobre derecho peruano.', 'Apoyo para comprender y analizar.', 'No reemplaza a un abogado.']],
    ['kipugo', 'ia', 'Finanzas · Beta', 'Kipu', 'Entiende tu crédito, tus impuestos y los números de tu negocio.', 'Beta gratis', 'https://kipugo.flexgogroup.com/', 'kipugo.svg', 'Firmar un crédito sin saber cuánto cuesta de verdad.', ['Cuota y TCEA.', 'Regímenes, fechas de SUNAT y cifras con su fuente.', 'No presta dinero ni es un banco.']],
    ['redes', 'digital', 'Marketing', 'Gestión de redes', 'Planificamos y publicamos por ti.', 'Se cotiza según el caso', 'https://wa.me/51917952528?text=Hola%2C%20quiero%20que%20gestionen%20mis%20redes.', '', 'No tener tiempo para tus redes.', ['Planificación.', 'Publicaciones.', 'Seguimiento.']],
    ['multimedia', 'digital', 'Diseño y video', 'Creación multimedia', 'Flyers, manual de marca y videos para tu negocio.', 'Paquetes según lo que necesites', 'creacion-multimedia.html', '', 'Un buen producto que en redes pasa de largo.', ['Flyers y piezas.', 'Manual de marca.', 'Videos publicitarios, también con IA.']],
    ['asesoria', 'digital', 'Estrategia', 'Asesoría', 'Comunicación, marca y campañas.', 'Se coordina', 'https://wa.me/51917952528?text=Hola%2C%20quiero%20una%20asesor%C3%ADa.', '', 'No tener claro cómo presentar tu negocio.', ['Comunicación institucional, pública y privada.', 'Posicionamiento de marca.', 'Estrategia y campañas.']],
    ['integraciones', 'digital', 'Conexiones', 'Integraciones', 'Conecta tu web y tus redes con Kivo.', 'Según lo que necesites', 'kivo.html#planes', '', 'Copiar datos a mano de un lado a otro.', ['Kivo en tu web con una sola línea.', 'WhatsApp, Instagram y Facebook.', 'Otras conexiones se cotizan.']],
    ['soluciones', 'digital', 'A medida', 'Soluciones a medida', 'Sistemas, chatbots y automatizaciones para tu operación.', 'Se cotiza según el caso', 'soluciones-a-medida.html', '', 'Cuando ningún sistema estándar encaja contigo.', ['Sistemas con integraciones.', 'Chatbots para web y WhatsApp.', 'Automatizaciones.']],
    ['eleva', 'ia', 'Educación · Muy pronto', 'Eleva', 'Aprende tecnología e IA a tu ritmo.', 'Lista de espera', 'eleva.html', 'eleva.svg', 'Querer usar IA y no saber por dónde empezar.', ['Nuestra marca educativa, en preparación.', 'Puedes unirte a la lista de espera.']],
  ];
  const externo = (u) => /^https?:/.test(u);
  const enlace = (u, cls, txt) => '<a class="' + cls + '" href="' + u + '"' + (externo(u) ? ' target="_blank" rel="noopener"' : '') + '>' + txt + '</a>';
  const grid = $('#catalogo-grid');
  if (grid) {
    SERVICIOS.forEach(([id, grupo, cat, nombre, corto, precio, url, logo]) => {
      const a = el('article', 'service-card v2-card',
        '<div>' + (logo ? '<img class="fx-logo" src="' + L + logo + '" width="34" height="34" alt="" loading="lazy">' : '') +
        '<span class="srv-cat v2-cat">' + cat + '</span><h3>' + nombre + '</h3><p>' + corto + '</p></div>' +
        '<div><div class="srv-price-tag">' + precio + '</div><div class="srv-actions"><button type="button" class="srv-link" data-servicio-abrir="' + id + '">Explorar servicio →</button>' + enlace(url, 'fx-ir', 'Ir a la página ↗') + '</div></div>');
      a.dataset.sv = id; a.dataset.grupo = grupo;
      grid.append(a);
    });
  }
  $$('[data-filtros="cat"] button').forEach((b) => b.addEventListener('click', () => {
    marcar($$('[data-filtros="cat"] button'), b);
    $$('#catalogo-grid > *').forEach((c) => { c.hidden = b.dataset.ver !== 'todos' && c.dataset.grupo !== b.dataset.ver; });
  }));

  /* Ventana de detalle */
  const modal = $('#modalServicio');
  let volver = null;
  const cerrar = () => { modal.classList.remove('open'); volver?.focus(); };
  const abrir = (id) => {
    const s = SERVICIOS.find((x) => x[0] === id);
    if (!s || apagado(id)) return;
    const [, , cat, nombre, corto, precio, url, , resuelve, caps] = s;
    const arm = id === 'kivo' ? '<div class="fx-arm"><strong>CRM tradicional y Kivo ARM</strong><table><tr><th>Aspecto</th><th>CRM</th><th>Kivo ARM</th></tr><tr><td>Ficha del cliente</td><td>La llenas tú</td><td>La arma Kivo al conversar</td></tr><tr><td>Prioridad</td><td>Revisando chats</td><td>Nota de 0 a 100</td></tr><tr><td>Seguimiento</td><td>Si te acuerdas</td><td>Kivo avisa y hace seguimiento (desde Pro)</td></tr></table></div>' : '';
    $('#msCuerpo').innerHTML = '<span class="srv-cat">' + cat + '</span><h3 id="msTit" class="fx-mtit">' + nombre + '</h3><p class="fx-s">' + corto + '</p>' +
      '<div class="fx-resuelve"><strong>Qué problema resuelve:</strong> ' + resuelve + '</div><ul class="fx-caps">' + caps.map((c) => '<li>' + c + '</li>').join('') + '</ul>' + arm +
      '<div class="fx-precio">' + precio + '</div><div class="hero-cta-row">' +
      enlace(wa('Hola FlexGo Group, quiero información sobre ' + nombre + '.'), 'btn btn-primary', 'Pedir por WhatsApp ↗') +
      enlace(url, 'btn btn-outline', 'Conocer el sistema completo ↗') + '</div>';
    volver = document.activeElement;
    modal.classList.add('open');
    $('[data-cerrar]', modal).focus();
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-servicio-abrir]');
    if (b) abrir(b.dataset.servicioAbrir);
    if (e.target === modal || e.target.closest('[data-cerrar]')) cerrar();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) cerrar(); });

  /* Arma tu plan: precios vigentes (los mismos de arma-tu-plan.html y kivo.html) */
  const soles = (n) => 'S/ ' + n.toLocaleString('en-US');
  const PL = [['none', 'Sin Logrin', 0, 'Solo Kivo o web'], ['esencial', 'Esencial', 99, '10 usuarios · Kivo 300 respuestas'], ['intermedio', 'Intermedio', 159, '30 usuarios · Kivo 400', 1], ['pro', 'Pro', 249, '50 usuarios · metas y finanzas'], ['ultra', 'Ultra', 312, '80 usuarios · marketing y cobros']];
  const PK = [['none', 'Sin Kivo', 0, 'Solo gestión o web', 0, 0], ['start', 'Start', 79, '500 respuestas · calificación 0 a 100', 0, 69], ['pro', 'Pro', 149, '750 respuestas · citas y seguimiento', 1, 129], ['ultra', 'Ultra', 299, '1,000 respuestas · cierre y 1 red extra', 0, 269]];
  const PW = [['none', 'Sin página web', 0, 'Ya tengo web'], ['landing', 'Landing', 350, 'Una página · 7 días hábiles'], ['webpro', 'Web Pro', 850, 'Varias páginas y catálogo', 1], ['webultra', 'Web Ultra', 1500, 'A medida · se cotiza', 0, 0, 'desde ']];
  const sel = { l: 'intermedio', k: 'pro', w: 'none' };
  const pintar = (cont, lista, clave, mensual) => {
    const caja = $(cont);
    if (!caja) return;
    caja.replaceChildren(...lista.map((p) => {
      const b = el('button', 'plan-card' + (p[4] ? ' recommended' : '') + (sel[clave] === p[0] ? ' selected' : ''),
        (p[4] ? '<span class="rec-badge">Recomendado</span>' : '') + '<span class="plan-name">' + p[1] + '</span><span class="plan-price">' + (p[6] || '') + soles(p[2]) + (mensual && p[2] ? '<small>/mes</small>' : '') + '</span><span class="plan-note">' + p[3] + '</span>');
      b.type = 'button';
      b.setAttribute('aria-pressed', String(sel[clave] === p[0]));
      b.addEventListener('click', () => { sel[clave] = p[0]; armar(); $(cont + ' .selected')?.focus(); });
      return b;
    }));
  };
  const armar = () => {
    pintar('#opLogrin', PL, 'l', true); pintar('#opKivo', PK, 'k', true); pintar('#opWeb', PW, 'w', false);
    const l = apagado('logrin') ? PL[0] : PL.find((x) => x[0] === sel.l);
    const k = apagado('kivo') ? PK[0] : PK.find((x) => x[0] === sel.k);
    const w = apagado('webs') ? PW[0] : PW.find((x) => x[0] === sel.w);
    const filas = [], texto = [];
    let mes = 0, unico = 0, anual = 0, ahorro = 0;
    const fila = (t, p, sub) => { filas.push('<div class="sum-row"><div><strong>' + t + '</strong>' + (sub ? '<div class="fx-sub">' + sub + '</div>' : '') + '</div><strong>' + p + '</strong></div>'); texto.push(t + ' (' + p + ')'); };
    if (l[2]) { mes += l[2]; fila('Logrin ' + l[1], soles(l[2]) + '/mes'); }
    if (k[2]) { const junto = l[2] > 0; const p = junto ? k[5] : k[2]; if (junto) ahorro += k[2] - k[5]; mes += p; fila('Kivo ' + k[1], soles(p) + '/mes', junto ? 'Precio combinado con Logrin (solo: ' + soles(k[2]) + ')' : ''); }
    if ($('#chkRed')?.checked && k[2]) { if (k[0] === 'ultra') fila('Red extra', 'Incluida'); else { mes += 49; fila('Red extra', soles(49) + '/mes'); } }
    if (w[2]) { unico += w[2]; fila(w[1], (w[6] || '') + soles(w[2]), 'Pago único'); }
    if ($('#chkDom')?.checked && !apagado('webs')) { anual += 250; fila('Dominio y hosting', soles(250) + '/año'); }
    if ($('#chkMant')?.checked && !apagado('webs')) { mes += 39; fila('Mantenimiento web', soles(39) + '/mes'); }
    $('#sumItems').innerHTML = filas.join('') || '<div class="fx-sub">Elige al menos una solución.</div>';
    $('#sumMes').textContent = soles(mes) + ' / mes';
    $('#sumUnico').textContent = [unico ? 'Pago único: ' + (w[6] || '') + soles(unico) : '', anual ? 'Al año: ' + soles(anual) : ''].filter(Boolean).join(' · ');
    $('#sumAhorro').textContent = ahorro ? '✦ Ahorras ' + soles(ahorro) + ' cada mes por contratar los dos' : '';
    $('#sumWa').href = wa('Hola FlexGo Group, armé mi plan en la web:\n• ' + texto.join('\n• ') + '\nTotal al mes: ' + soles(mes) + '.');
  };
  if ($('#opLogrin')) { ['#chkRed', '#chkDom', '#chkMant'].forEach((s) => $(s).addEventListener('change', armar)); armar(); }

  /* Preguntas por pestañas */
  $$('[data-faq]').forEach((b) => b.addEventListener('click', () => {
    marcar($$('[data-faq]'), b);
    $$('[data-faq-lista]').forEach((d) => { d.hidden = d.dataset.faqLista !== b.dataset.faq; });
  }));

  /* Contacto */
  let modo = 'negocio';
  const ponerModo = (m) => {
    modo = m;
    $$('.mode-tab').forEach((b) => b.classList.toggle('active', b.dataset.modo === m));
    $('#lbEmp').textContent = m === 'negocio' ? 'Nombre de tu negocio *' : 'Nombre de tu empresa u organización *';
    $('#lbMsg').textContent = m === 'negocio' ? '¿Qué quieres mejorar en tu negocio? *' : '¿Cuál es tu propuesta de alianza? *';
  };
  $$('[data-modo]').forEach((b) => b.addEventListener('click', () => ponerModo(b.dataset.modo)));
  $('#formContacto')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = (id) => $(id).value.trim();
    window.open(wa('Hola FlexGo Group (' + (modo === 'negocio' ? 'solicitud de negocio' : 'propuesta de alianza') + '):\n• Nombre: ' + v('#cfNombre') + '\n• WhatsApp: ' + v('#cfCel') + '\n• Empresa: ' + v('#cfEmp') + '\n• Rubro: ' + v('#cfRubro') + (v('#cfRuc') ? '\n• RUC: ' + v('#cfRuc') : '') + '\n• Detalle: ' + v('#cfMsg')), '_blank', 'noopener');
  });
})();
