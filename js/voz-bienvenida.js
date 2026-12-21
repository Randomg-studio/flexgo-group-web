/* Portada · voz de bienvenida. Los navegadores no dejan sonar audio sin que la persona toque algo,
   así que suena con su primer toque, clic o tecla (y se intenta con el primer desplazamiento).
   Suena una sola vez por visitante; el botón permite callarla o volver a escucharla.
   Solo guarda una marca en el propio navegador (localStorage). Sin cookies ni rastreo. */
(() => {
  const btn = document.getElementById('voz-boton'), audio = document.getElementById('voz-audio');
  if (!btn || !audio) return;
  const CLAVE = 'flexgo-voz-bienvenida';
  const leer = () => { try { return localStorage.getItem(CLAVE); } catch { return null; } };
  const marcar = () => { try { localStorage.setItem(CLAVE, '1'); } catch { /* navegación privada */ } };
  // 'wheel' y 'touchmove' son desplazamientos hechos por la persona; 'scroll' no sirve porque la página también se mueve sola.
  const gestos = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown', 'wheel', 'touchmove'];
  let armado = !leer(), intentando = false;

  const desarmar = () => { armado = false; gestos.forEach((g) => removeEventListener(g, alPrimerGesto, true)); };
  const pintar = () => {
    const suena = !audio.paused && !audio.ended;
    btn.classList.toggle('sonando', suena);
    const texto = suena ? 'Silenciar la voz' : 'Escuchar la bienvenida';
    btn.setAttribute('aria-label', texto);
    btn.title = texto;
  };
  const sonar = () => { audio.currentTime = 0; return audio.play(); };
  function alPrimerGesto(e) {
    if (!armado || intentando || document.hidden) return;
    if (e.target instanceof Node && btn.contains(e.target)) return; // lo atiende el botón
    intentando = true;
    // Si el navegador todavía no lo permite (por ejemplo, solo al desplazarse), se espera el siguiente gesto.
    sonar().then(desarmar, () => {}).finally(() => { intentando = false; });
  }
  if (armado) gestos.forEach((g) => addEventListener(g, alPrimerGesto, { capture: true, passive: true }));

  btn.addEventListener('click', () => {
    desarmar();
    if (!audio.paused && !audio.ended) { audio.pause(); marcar(); }
    else sonar().catch(() => {});
  });
  audio.addEventListener('timeupdate', () => { if (audio.currentTime > 3) marcar(); });
  ['play', 'pause', 'ended'].forEach((n) => audio.addEventListener(n, pintar));
  document.addEventListener('visibilitychange', () => { if (document.hidden && !audio.paused) audio.pause(); });
  pintar();
})();
