/* Portada · voz de bienvenida. Se intenta reproducir sola al entrar; si el navegador lo bloquea
   (lo normal en la primera visita) se muestra «Toca para escuchar» y suena con el primer toque, clic o tecla.
   Suena una vez y se calla; el botón permite silenciarla o volver a escucharla.
   Solo guarda una marca en el propio navegador (localStorage). Sin cookies ni rastreo.
   También le dice a la animación cuánto volumen tiene la voz en cada instante (FlexGoVozNivel). */
(() => {
  const btn = document.getElementById('voz-boton'), audio = document.getElementById('voz-audio');
  const invita = document.getElementById('voz-invita');
  if (!btn || !audio) return;
  // El volumen está medido de antemano (js/voz-onda.js): así reacciona igual en todos los celulares.
  window.FlexGoVozNivel = () => {
    const onda = window.FLEXGO_VOZ_ONDA;
    if (!onda || audio.paused || audio.ended) return 0;
    const p = audio.currentTime * 20, i = Math.floor(p), a = onda[i] || 0, b = onda[i + 1] || 0;
    return (a + (b - a) * (p - i)) / 99;
  };
  const CLAVE = 'flexgo-voz-bienvenida', VERSION = '5';
  const oida = () => { try { return localStorage.getItem(CLAVE) === VERSION; } catch { return false; } };
  const marcar = () => { try { localStorage.setItem(CLAVE, VERSION); } catch { /* navegación privada */ } };
  // 'wheel' y 'touchmove' son desplazamientos hechos por la persona; 'scroll' no sirve porque la página también se mueve sola.
  const gestos = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown', 'wheel', 'touchmove'];
  let armado = !oida(), intentando = false;

  // Al terminar la voz aparece el botón de WhatsApp y se queda.
  const escribenos = document.getElementById('voz-escribenos');
  audio.addEventListener('ended', () => { if (escribenos) escribenos.hidden = false; });
  const invitar = (si) => { if (invita) invita.hidden = !si; };
  const desarmar = () => { armado = false; invitar(false); gestos.forEach((g) => removeEventListener(g, alPrimerGesto, true)); };
  const pintar = () => {
    const suena = !audio.paused && !audio.ended;
    btn.classList.toggle('sonando', suena);
    const texto = suena ? 'Silenciar la voz' : 'Escuchar la bienvenida';
    btn.setAttribute('aria-label', texto);
    btn.title = texto;
    document.dispatchEvent(new CustomEvent('flexgo-voz'));
  };
  const sonar = () => { audio.currentTime = 0; return audio.play(); };
  const probar = () => {
    if (!armado || intentando) return;
    intentando = true;
    // Si el navegador todavía no lo permite, se muestra la invitación y se espera el siguiente gesto.
    sonar().then(desarmar, () => invitar(armado)).finally(() => { intentando = false; });
  };
  function alPrimerGesto(e) {
    if (document.hidden) return;
    if (e.target instanceof Node && (btn.contains(e.target) || (invita && invita.contains(e.target)))) return; // lo atiende su botón
    probar();
  }
  const escuchar = () => { desarmar(); sonar().catch(() => {}); };

  btn.addEventListener('click', () => {
    if (!audio.paused && !audio.ended) { desarmar(); audio.pause(); marcar(); }
    else escuchar();
  });
  if (invita) invita.addEventListener('click', escuchar);
  audio.addEventListener('timeupdate', () => { if (audio.currentTime > 3) marcar(); });
  ['play', 'pause', 'ended'].forEach((n) => audio.addEventListener(n, pintar));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (!audio.paused) audio.pause(); }
    else probar();
  });
  if (armado) {
    gestos.forEach((g) => addEventListener(g, alPrimerGesto, { capture: true, passive: true }));
    if (!document.hidden) probar(); // intento al entrar
  }
  pintar();
})();
