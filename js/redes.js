/* Redes y campañas: demostración por rubro, calculadora y mensaje de WhatsApp */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var RUBROS = {
    restaurante: { av: 'R', negocio: 'Tu restaurante', titular: 'Hoy cenas sin cocinar', bajada: 'Pide la carta por WhatsApp.', estado: 'Pedido por confirmar', chat: [
      ['in', 'Hola, vi su anuncio. ¿Hacen delivery hoy?', '20:42'],
      ['out', '¡Hola! Sí, hacemos delivery. Te paso la carta. ¿A qué zona sería?', '20:42'],
      ['in', 'Cerca de la plaza. Quiero el combo para dos.', '20:43'],
      ['out', 'Anotado. Dime tu nombre y el equipo te confirma el total.', '20:43']] },
    consultorio: { av: 'C', negocio: 'Tu consultorio', titular: 'Cuida tu salud a tiempo', bajada: 'Agenda tu consulta por WhatsApp.', estado: 'Cita anotada', chat: [
      ['in', 'Buenas noches, vi el anuncio. ¿Puedo sacar una consulta mañana?', '21:14'],
      ['out', '¡Buenas noches! Claro. ¿Prefieres en la mañana o en la tarde?', '21:14'],
      ['in', 'En la tarde, a las 5.', '21:15'],
      ['out', 'Perfecto. Dime tu nombre completo y anoto tu cita.', '21:15']] },
    floreria: { av: 'F', negocio: 'Tu florería', titular: 'Sorprende con flores hoy', bajada: 'Elige tu ramo por WhatsApp.', estado: 'Interesado registrado', chat: [
      ['in', 'Hola, vi los ramos. ¿Envían hoy?', '19:08'],
      ['out', '¡Hola! Sí hacemos envíos. ¿A qué zona y para qué ocasión es?', '19:08'],
      ['in', 'Al centro, es un cumpleaños.', '19:09'],
      ['out', 'Qué lindo. Dime la frase de la tarjeta y el equipo te confirma.', '19:09']] },
    hotel: { av: 'H', negocio: 'Tu hotel', titular: 'Tu fin de semana de descanso', bajada: 'Consulta habitaciones por WhatsApp.', estado: 'Consulta registrada', chat: [
      ['in', 'Hola, ¿tienen matrimonial para este viernes?', '22:05'],
      ['out', '¡Hola! Te cuento las habitaciones y sus tarifas. ¿Cuántas noches serían?', '22:05'],
      ['in', 'Dos noches, somos dos personas.', '22:06'],
      ['out', 'Listo. Dime tu nombre y el equipo confirma la disponibilidad.', '22:06']] }
  };
  var actual = 'restaurante', esperas = [];
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function burbuja(m) {
    var d = document.createElement('div'), meta = document.createElement('div');
    d.className = 'wa-msg ' + m[0];
    if (m[0] === 'out') {
      var tag = document.createElement('span');
      tag.className = 'wa-tag';
      tag.textContent = '✦ Kivo';
      d.appendChild(tag);
      d.appendChild(document.createElement('br'));
    }
    d.appendChild(document.createTextNode(m[1]));
    meta.className = 'wa-meta';
    meta.textContent = m[2] + (m[0] === 'out' ? ' ✓✓' : '');
    d.appendChild(meta);
    return d;
  }

  function mostrar(clave) {
    var r = RUBROS[clave], caja = $('rd-chat');
    if (!r || !caja) return;
    actual = clave;
    esperas.forEach(clearTimeout);
    esperas = [];
    $('rd-av').textContent = r.av;
    $('rd-negocio').textContent = r.negocio;
    $('rd-chat-nombre').textContent = r.negocio + ' · Kivo';
    $('rd-titular').textContent = r.titular;
    $('rd-bajada').textContent = r.bajada;
    $('rd-estado').textContent = r.estado;
    $('rd-arte').className = 'rd-an-arte rd-c-' + clave;
    caja.textContent = '';
    r.chat.forEach(function (m, i) {
      var poner = function () { caja.appendChild(burbuja(m)); caja.scrollTop = caja.scrollHeight; };
      if (quieto) poner();
      else esperas.push(setTimeout(poner, 300 + i * 1100));
    });
  }

  var tabs = document.querySelectorAll('[data-rubro]');
  tabs.forEach(function (b) {
    b.addEventListener('click', function () {
      tabs.forEach(function (x) { x.classList.toggle('active-wa', x === b); x.setAttribute('aria-pressed', x === b); });
      mostrar(b.getAttribute('data-rubro'));
    });
  });
  if ($('rd-repetir')) $('rd-repetir').addEventListener('click', function () { mostrar(actual); });
  mostrar(actual);

  var chips = document.querySelectorAll('.rd-chip'), pauta = $('rd-pauta');
  var soles = function (n) { return 'S/ ' + n.toLocaleString('en-US'); };
  function sumar() {
    var c = document.querySelector('.rd-chip.activo');
    if (!c || !pauta) return;
    var plan = Number(c.getAttribute('data-precio')), p = Number(pauta.value);
    var desde = c.hasAttribute('data-desde') ? 'desde ' : '';
    $('rd-pauta-v').textContent = soles(p);
    $('rd-s-plan').textContent = desde + soles(plan);
    $('rd-s-pauta').textContent = soles(p);
    $('rd-s-total').textContent = desde + soles(plan + p);
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.classList.toggle('activo', x === c); x.setAttribute('aria-pressed', x === c); });
      sumar();
    });
  });
  if (pauta) pauta.addEventListener('input', sumar);
  sumar();

  if ($('rd-enviar')) $('rd-enviar').addEventListener('click', function () {
    var t = 'Hola FlexGo, quiero una propuesta de redes y campañas.';
    var nombre = $('rd-nombre').value.trim(), neg = $('rd-neg').value.trim();
    if (nombre) t += '\nMi nombre: ' + nombre;
    if (neg) t += '\nMi negocio: ' + neg;
    t += '\nRubro: ' + $('rd-rubro').value + '\nPlan: ' + $('rd-plan-sel').value;
    window.open('https://wa.me/51917952528?text=' + encodeURIComponent(t), '_blank', 'noopener');
  });
})();
