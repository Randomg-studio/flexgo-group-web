// Menú desplegable «Servicios»: se abre al pasar el cursor, al hacer clic o con el teclado.
(() => {
  'use strict';
  const ms = document.querySelector('.ms');
  if (!ms) return;
  const boton = ms.querySelector('.ms-boton');
  const panel = ms.querySelector('.ms-panel');
  const corte = Number(ms.dataset.corte) || 850;

  // Grupo «Por tipo de negocio» (14-dic): se agrega aquí para que salga en todas las páginas que usan este menú.
  // Lleva a las páginas de Logrin por rubro (cada una enlaza a su Kivo). Si la consola apaga Logrin, visibles.js lo oculta (data-sv).
  const RUBROS = [
    ['logrin-restaurantes.html', 'Restaurantes y cafeterías', 'Pedidos, cocina y caja, con Kivo en tu WhatsApp',
      'M7 3v8a2 2 0 0 0 4 0V3M9 13v8M17 3c-2.2 2-3 4.5-3 7 0 1.7 1.3 3 3 3V3Zm0 10v8'],
    ['logrin-hoteles.html', 'Hoteles y hospedajes', 'Caja, equipo e inventario, con Kivo para tus huéspedes',
      'M3 20V6M3 16h18v4M7 16v-5h14v5M7 12h4'],
    ['logrin-consultorios.html', 'Consultorios', 'Agenda de citas (desde Intermedio) y caja',
      'M8 3v3M16 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm4 9 2 2 4-4'],
  ];
  const guion = document.currentScript;
  const todos = ms.querySelector('.ms-todos');
  if (guion?.src && todos && !ms.querySelector('.ms-grupo')) {
    const raiz = new URL('../', guion.src);
    const aqui = location.pathname.split('/').pop();
    const svg = 'http://www.w3.org/2000/svg';
    const titulo = Object.assign(document.createElement('p'), { className: 'ms-grupo', textContent: 'Por tipo de negocio' });
    titulo.dataset.sv = 'logrin';
    todos.before(titulo);
    RUBROS.forEach(([pagina, nombre, detalle, trazo]) => {
      const a = Object.assign(document.createElement('a'), { className: 'ms-item', href: new URL(pagina, raiz).href });
      a.dataset.sv = 'logrin';
      if (aqui === pagina) a.setAttribute('aria-current', 'page');
      const ico = Object.assign(document.createElement('span'), { className: 'ms-ico' });
      ico.setAttribute('aria-hidden', 'true');
      const dib = document.createElementNS(svg, 'svg');
      [['viewBox', '0 0 24 24'], ['fill', 'none'], ['stroke', 'currentColor'], ['stroke-width', '1.8'], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round']].forEach(([k, v]) => dib.setAttribute(k, v));
      const path = document.createElementNS(svg, 'path');
      path.setAttribute('d', trazo);
      dib.append(path);
      ico.append(dib);
      const txt = document.createElement('span');
      txt.append(Object.assign(document.createElement('strong'), { textContent: nombre }), Object.assign(document.createElement('small'), { textContent: detalle }));
      a.append(ico, txt);
      todos.before(a);
    });
  }
  const conCursor = matchMedia('(hover: hover) and (pointer: fine)');
  let espera = null;

  const movil = () => window.innerWidth <= corte;
  const marcar = () => ms.classList.toggle('ms-movil', movil());
  const abrir = (si) => {
    clearTimeout(espera);
    ms.classList.toggle('abierto', si);
    boton.setAttribute('aria-expanded', String(si));
    panel.style.left = '';
    if (si && !movil()) {
      // Si el panel se sale por la derecha, se corre hacia la izquierda.
      const r = panel.getBoundingClientRect();
      const sobra = r.right - (document.documentElement.clientWidth - 12);
      if (sobra > 0) panel.style.left = `${-14 - sobra}px`;
    }
  };

  marcar();
  window.addEventListener('resize', marcar);

  boton.addEventListener('click', () => abrir(!ms.classList.contains('abierto')));
  ms.addEventListener('mouseenter', () => { if (conCursor.matches && !movil()) abrir(true); });
  ms.addEventListener('mouseleave', () => {
    if (conCursor.matches && !movil()) espera = setTimeout(() => abrir(false), 180);
  });
  ms.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ms.classList.contains('abierto')) {
      abrir(false);
      boton.focus();
    }
  });
  ms.addEventListener('focusout', (e) => { if (!movil() && !ms.contains(e.relatedTarget)) abrir(false); });
  document.addEventListener('pointerdown', (e) => { if (!ms.contains(e.target) && !movil()) abrir(false); });
  panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => abrir(false)));
})();
