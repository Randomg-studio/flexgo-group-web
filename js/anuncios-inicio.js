/* Arranque de los anuncios emergentes (R-277). Sin script en línea: la portada exige script-src 'self'.
   Lee su configuración de los data-* de su propia etiqueta <script>:
   data-pagina, data-rpc (termina en /rest/v1/rpc/), data-clave (clave PÚBLICA), data-css, data-logo (opcional). */
(function () {
  'use strict';
  try {
    var yo = document.currentScript;
    if (!yo || !window.FlexgoAnuncios) return;
    var d = yo.dataset;
    window.FlexgoAnuncios.iniciar({
      pagina: d.pagina || '',
      rpcUrl: d.rpc || '',
      clave: d.clave || '',
      cssUrl: d.css || '',
      logoUrl: d.logo || ''
    }).catch(function () {});
  } catch (e) { /* nunca rompe la página */ }
})();
