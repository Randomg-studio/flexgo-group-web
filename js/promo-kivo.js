/* Promo de Kivo (R-278). Pide la promoción vigente a la base (solo lectura, pública).
   Si está vigente, muestra la franja con el 50% de los 2 primeros meses; si no, o si falla la red,
   la página queda con los precios normales que ya trae el HTML. Todo texto se pinta con textContent. */
(function () {
  'use strict';
  var URL_RPC = 'https://owtweebqlmoarbsvtiau.supabase.co/rest/v1/rpc/promo_kivo_publica';
  var CLAVE = 'sb_publishable_YvFAhbXHG1UxlXDnUny5Uw_sRVWE0Wv';

  function soles(n) {
    if (typeof n !== 'number' || !isFinite(n)) return '';
    var ent = Math.floor(Math.abs(n)), dec = Math.round((Math.abs(n) - ent) * 100);
    if (dec === 100) { ent += 1; dec = 0; }
    var s = String(ent).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    if (dec) s += ',' + (dec < 10 ? '0' : '') + dec;
    return 'S/ ' + s;
  }

  function num(x) { return typeof x === 'number' && isFinite(x); }

  function valido(d) {
    if (!d || d.vigente !== true || typeof d.fin_texto !== 'string' || !Array.isArray(d.planes) || d.planes.length < 1) return false;
    return d.planes.every(function (p) {
      return p && typeof p.nombre === 'string' && num(p.normal) && num(p.promo) && num(p.total6) && num(p.cargo_sale_mes2);
    });
  }

  function el(tag, texto, clase) {
    var e = document.createElement(tag);
    if (texto) e.textContent = texto;
    if (clase) e.className = clase;
    return e;
  }

  function lineaPlan(p) {
    return p.nombre + ': ' + soles(p.promo) + ' al mes los 2 primeros meses (luego ' + soles(p.normal) + '). ' +
      'Total de los 6 meses: ' + soles(p.total6) + '. Si te vas al terminar el mes 2, pagas ' + soles(p.cargo_sale_mes2) + '.';
  }

  function pintar(d) {
    var fin = d.fin_texto;
    var caja = document.getElementById('promo-kivo-txt');
    if (caja) {
      caja.textContent = '';
      caja.appendChild(el('strong', 'Promoción: 50% de descuento los 2 primeros meses.'));
      caja.appendChild(document.createTextNode(' Válida hasta el ' + fin + ', con permanencia de 6 meses. Después pagas el precio normal.'));
      var ul = el('ul', '', 'promo-kivo-lista');
      d.planes.forEach(function (p) { ul.appendChild(el('li', lineaPlan(p))); });
      caja.appendChild(ul);
      caja.appendChild(el('p', 'Si te vas antes de los 6 meses pagas el 50% de lo que falta.', 'promo-kivo-salida'));
    }
    var faq = document.getElementById('promo-kivo-faq');
    if (faq) {
      faq.textContent = 'Promoción vigente hasta el ' + fin + ': 50% de descuento los 2 primeros meses, con permanencia de 6 meses. ' +
        d.planes.map(function (p) { return p.nombre + ' ' + soles(p.promo) + ' al mes (total de 6 meses ' + soles(p.total6) + ')'; }).join('; ') +
        '. Si te vas antes de los 6 meses pagas el 50% de lo que falta.';
      faq.hidden = false;
    }
    var nota = document.getElementById('promo-nota');
    if (nota) nota.textContent = 'Promoción: 50% los 2 primeros meses, hasta el ' + fin + '. ';
  }

  function iniciar() {
    if (!document.getElementById('promo-kivo-txt') && !document.getElementById('promo-kivo-faq') && !document.getElementById('promo-nota')) return;
    if (typeof fetch !== 'function') return;
    fetch(URL_RPC, {
      method: 'POST',
      headers: { 'apikey': CLAVE, 'Authorization': 'Bearer ' + CLAVE, 'Content-Type': 'application/json' },
      body: '{}'
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (valido(d)) pintar(d); })
      .catch(function () { /* sin red: quedan los precios normales */ });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
