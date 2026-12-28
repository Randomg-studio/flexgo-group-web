/* Portada · voz en dos momentos. Al entrar suena un saludo corto; la presentación larga empieza
   recién cuando la persona llega a «Arquitectura tecnológica FlexGo» (#motor-ia). Los navegadores no dejan
   sonar nada antes del primer toque, clic o tecla: hasta entonces espera. Cada audio suena una vez.
   Solo guarda una marca en el propio navegador (localStorage). Sin cookies ni rastreo.
   También le dice a la animación cuánto volumen tiene la voz en cada instante (FlexGoVozNivel). */
(() => {
  const btn = document.getElementById('voz-boton'), audio = document.getElementById('voz-audio');
  const invita = document.getElementById('voz-invita'), motor = document.getElementById('motor-ia');
  if (!btn || !audio) return;
  const PISTAS = { saludo: 'audio/saludo-flexgo.mp3', motor: 'audio/bienvenida-kivo-5.mp3' };
  let pista = 'saludo', enMotor = false;
  // El volumen está medido de antemano (js/voz-onda.js): así reacciona igual en todos los celulares.
  window.FlexGoVozNivel = () => {
    const onda = window.FLEXGO_VOZ_ONDA;
    if (!onda || pista !== 'motor' || audio.paused || audio.ended) return 0;
    const p = audio.currentTime * 20, i = Math.floor(p), a = onda[i] || 0, b = onda[i + 1] || 0;
    return (a + (b - a) * (p - i)) / 99;
  };
  const CLAVE = 'flexgo-voz-', VERSION = '6';
  const oida = (p) => { try { return localStorage.getItem(CLAVE + p) === VERSION; } catch { return false; } };
  const marcar = () => { try { localStorage.setItem(CLAVE + pista, VERSION); } catch { /* navegación privada */ } };
  // La que toca según dónde está la persona, o nada si ya la oyó.
  const pendiente = () => { const p = enMotor ? 'motor' : 'saludo'; return oida(p) ? null : p; };
  // 'wheel' y 'touchmove' son desplazamientos hechos por la persona; 'scroll' no sirve porque la página también se mueve sola.
  const gestos = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown', 'wheel', 'touchmove'];
  let intentando = false, callada = false;

  // Al terminar la presentación aparece el botón de WhatsApp y se queda.
  const escribenos = document.getElementById('voz-escribenos');
  const invitar = () => { if (invita) invita.hidden = !(enMotor && !callada && !oida('motor') && audio.paused); };
  const pintar = () => {
    const suena = !audio.paused && !audio.ended;
    btn.classList.toggle('sonando', suena);
    const texto = suena ? 'Silenciar la voz' : 'Escuchar la voz';
    btn.setAttribute('aria-label', texto);
    btn.title = texto;
    invitar();
    document.dispatchEvent(new CustomEvent('flexgo-voz'));
  };
  const sonar = (p) => {
    if (audio.getAttribute('src') !== PISTAS[p]) audio.src = PISTAS[p];
    pista = p;
    audio.currentTime = 0;
    return audio.play();
  };
  const probar = () => {
    const p = pendiente();
    if (callada || !p || intentando || document.hidden) return;
    if (!audio.paused && !audio.ended) return; // primero termina lo que está sonando
    intentando = true;
    // Si el navegador todavía no lo permite, se espera el siguiente gesto.
    sonar(p).catch(() => {}).finally(() => { intentando = false; invitar(); });
  };
  function alPrimerGesto(e) {
    if (e.target instanceof Node && (btn.contains(e.target) || (invita && invita.contains(e.target)))) return; // lo atiende su botón
    probar();
  }
  const escuchar = () => { callada = false; sonar(enMotor ? 'motor' : 'saludo').catch(() => {}); };

  btn.addEventListener('click', () => {
    if (!audio.paused && !audio.ended) { callada = true; marcar(); audio.pause(); }
    else escuchar();
  });
  if (invita) invita.addEventListener('click', escuchar);
  audio.addEventListener('timeupdate', () => { if (audio.currentTime > (pista === 'motor' ? 3 : 2)) marcar(); });
  ['play', 'pause', 'ended'].forEach((n) => audio.addEventListener(n, pintar));
  audio.addEventListener('ended', () => {
    if (pista === 'motor') { if (escribenos) escribenos.hidden = false; }
    else probar();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (!audio.paused) audio.pause(); }
    else probar();
  });
  if (motor && 'IntersectionObserver' in window) {
    // Cuenta como «llegó» cuando la sección cruza la parte central de la pantalla.
    new IntersectionObserver(([en]) => {
      enMotor = en.isIntersecting;
      // Si el saludo seguía sonando al llegar, se corta para dar paso a la presentación.
      if (enMotor && !oida('motor') && pista === 'saludo' && !audio.paused) audio.pause();
      invitar();
      probar();
    }, { rootMargin: '-35% 0px -35% 0px' }).observe(motor);
  }
  gestos.forEach((g) => addEventListener(g, alPrimerGesto, { capture: true, passive: true }));
  probar(); // intento al entrar
  pintar();
})();
