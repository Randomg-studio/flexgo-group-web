(() => {
  const D = window.FLEXGO;
  const $ = (s) => document.querySelector(s);
  const chat = $('#chat');
  const boton = $('#chat-boton');
  const mensajes = $('#chat-mensajes');
  const rapidas = $('#chat-rapidas');
  const texto = $('#chat-texto');
  let saludado = false;

  const pinta = (t, { yo = false } = {}) => {
    const p = document.createElement('p');
    if (yo) p.className = 'yo';
    p.append(t);
    mensajes.append(p);
    mensajes.scrollTop = mensajes.scrollHeight;
    return p;
  };

  // La conversación sigue en el WhatsApp de la empresa: se abre con el texto ya escrito.
  // window.open va dentro del mismo toque del usuario para que el navegador no lo bloquee;
  // el enlace queda en el chat por si igual no se abre.
  const enviar = (t) => {
    const url = `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(t)}`;
    pinta(t, { yo: true });
    window.open(url, '_blank', 'noopener,noreferrer');
    const p = pinta('Sigamos en WhatsApp: pulsa «enviar» allí. Si no se abrió, ');
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = 'toca aquí';
    p.append(a, '.');
    mensajes.parentElement.scrollTop = mensajes.parentElement.scrollHeight;
  };

  ['¿Qué servicios ofrecen?', '¿Cómo empiezo con Logrin Negocio?', '¿Cuánto cuestan sus servicios?', '¿Cómo los contacto y cuál es su horario?'].forEach((t) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = t.replace(/^¿|\?$/g, '');
    b.addEventListener('click', () => enviar(`Hola, tengo esta consulta: ${t}`));
    rapidas.append(b);
  });

  const saludar = () => {
    saludado = true;
    pinta('¡Hola! 👋 Soy Kivo, el asistente de FlexGo con tecnología neuronal. Escribe tu consulta y seguimos por WhatsApp.');
  };

  // En el celular el chat ocupa toda la pantalla: el botón «atrás» lo minimiza.
  const enCelular = () => window.matchMedia('(max-width: 720px)').matches;
  const abrir = (si, { foco = true } = {}) => {
    chat.hidden = !si;
    boton.hidden = si;
    boton.setAttribute('aria-expanded', String(si));
    document.documentElement.classList.toggle('chat-abierto', si);
    if (si) {
      if (enCelular() && !history.state?.kivoChat) {
        try { history.pushState({ ...(history.state || {}), kivoChat: true }, ''); } catch { /* sin historial */ }
      }
      if (!saludado) saludar();
      mensajes.parentElement.scrollTop = mensajes.parentElement.scrollHeight;
      if (foco) texto.focus();
    } else {
      if (foco) boton.focus();
    }
  };
  const minimizar = () => {
    if (history.state?.kivoChat) history.back();
    else abrir(false);
  };
  window.addEventListener('popstate', () => {
    if (!chat.hidden && !history.state?.kivoChat) abrir(false);
  });

  const cerrarBtn = $('#chat-cerrar');
  cerrarBtn.setAttribute('aria-label', 'Minimizar el chat de Kivo');
  cerrarBtn.title = 'Minimizar';

  boton.addEventListener('click', () => abrir(true));
  cerrarBtn.addEventListener('click', minimizar);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !chat.hidden) minimizar();
  });

  $('#chat-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const t = texto.value.trim();
    if (!t) return;
    texto.value = '';
    enviar(t);
  });
})();
