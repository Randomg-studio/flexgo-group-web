// Portada · diseño Premium V2 (13-dic): filtros del catálogo «Todas nuestras soluciones».
// Solo muestra u oculta tarjetas; lo que apaga la consola (data-sv) sigue oculto por visibles.js.
// Un filtro sin tarjetas encendidas se esconde, y si queda uno solo, se esconde la fila de filtros.
(() => {
  'use strict';
  const caja = document.querySelector('.v2-filtros');
  if (!caja) return;
  const botones = caja.querySelectorAll('[data-ver]');
  const tarjetas = document.querySelectorAll('.v2-catalogo [data-grupo]');
  const encendida = (t) => { const h = t.hidden; t.hidden = false; const si = getComputedStyle(t).display !== 'none'; t.hidden = h; return si; };
  const elegir = (b) => {
    botones.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const ver = b.dataset.ver;
    tarjetas.forEach((t) => { t.hidden = ver !== 'todos' && t.dataset.grupo !== ver; });
  };
  const revisar = () => {
    const grupos = new Set([...tarjetas].filter(encendida).map((t) => t.dataset.grupo));
    botones.forEach((b) => { if (b.dataset.ver !== 'todos') b.hidden = !grupos.has(b.dataset.ver); });
    caja.hidden = grupos.size < 2;
    const actual = [...botones].find((b) => b.getAttribute('aria-pressed') === 'true');
    if (actual?.hidden || caja.hidden) elegir(botones[0]);
  };
  botones.forEach((b) => b.addEventListener('click', () => elegir(b)));
  revisar();
  window.addEventListener('load', revisar);
  setTimeout(revisar, 2500); // la consola puede responder después de cargar
})();
