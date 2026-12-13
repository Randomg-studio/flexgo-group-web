// Secciones de la portada (R-279): la consola madre las enciende u oculta y la web obedece.
// Lee la función pública de Logrin portada_secciones() → [{ id, visible }] y la guarda 5 minutos en sessionStorage
// («flexgo-secciones»). Las que nacen ocultas van con «hidden» en index.html: así no hay parpadeo, y si la consulta
// falla queda el estado inicial. En todas las páginas, un enlace a una sección oculta se esconde o lleva a otra
// página útil, y vuelve solo al encenderla.
// Va en el <head> (sin defer). data-portada: solo en index.html (ahí están las secciones).
// data-sin-consulta: páginas cuya CSP no deja consultar Logrin (usan lo guardado o el estado inicial).
(() => {
  'use strict';
  const guion = document.currentScript;
  const PORTADA = guion.hasAttribute('data-portada');
  const CONSULTA = !guion.hasAttribute('data-sin-consulta');
  const RAIZ = new URL('../', guion.src);
  const CLAVE = 'flexgo-secciones';
  const VIDA = 5 * 60 * 1000;
  // Lista cerrada, con el estado inicial de cada sección
  const INICIAL = {
    'todas-las-soluciones': true, servicios: true, resenas: true, ecosistema: false, nosotros: false,
    soluciones: false, preguntas: true, contacto: true, proceso: false,
  };
  const IDS = Object.keys(INICIAL);
  // A dónde lleva un enlace mientras su sección está oculta. Las que no están aquí esconden el enlace.
  const DESTINO = { servicios: 'contacto.html', ecosistema: 'contacto.html', nosotros: 'nosotros.html', soluciones: 'contacto.html', contacto: 'contacto.html' };

  const limpiar = (lista) => {
    const r = {};
    (Array.isArray(lista) ? lista : []).forEach((x) => {
      if (x && IDS.includes(x.id) && typeof x.visible === 'boolean') r[x.id] = x.visible;
    });
    return Object.keys(r).length ? r : null;
  };
  const leer = () => {
    try {
      const g = JSON.parse(sessionStorage.getItem(CLAVE) || 'null');
      return g && limpiar(g.lista) ? { t: Number(g.t) || 0, datos: limpiar(g.lista) } : null;
    } catch { return null; }
  };
  const guardar = (lista) => { try { sessionStorage.setItem(CLAVE, JSON.stringify({ t: Date.now(), lista })); } catch { /* sin almacenamiento */ } };

  const guardado = leer();
  let estado = { ...INICIAL, ...guardado?.datos };

  // La CSP no deja crear <style> en línea: se usa una hoja construida (CSSOM). Actúa antes de pintar.
  let hoja = null;
  try { hoja = new CSSStyleSheet(); document.adoptedStyleSheets = [...document.adoptedStyleSheets, hoja]; } catch { hoja = null; }

  // Enlaces que apuntan a una sección de la portada
  const enlacesA = (id) => `a[href$="index.html#${id}"]${PORTADA ? `,a[href="#${id}"]` : ''}`;

  const estilos = () => {
    const reglas = [];
    IDS.filter((id) => !estado[id]).forEach((id) => {
      if (PORTADA) reglas.push(`main > section#${id}`);
      if (!DESTINO[id]) reglas.push(enlacesA(id));
    });
    hoja?.replaceSync(reglas.length ? `${reglas.join(',')}{display:none!important}` : '');
  };

  // Cambia el primer texto del botón («Ver soluciones →» no sirve si lleva a Contacto)
  const rotulo = (a, texto) => { if (a.firstChild?.nodeType === 3) a.firstChild.textContent = texto; };

  const aplicar = () => {
    estilos();
    // 1) Enlaces: primero se devuelven a como estaban y luego se desvían los de secciones ocultas
    document.querySelectorAll('a[data-href0]').forEach((a) => {
      a.setAttribute('href', a.dataset.href0);
      if (a.dataset.texto0 !== undefined) rotulo(a, a.dataset.texto0);
      delete a.dataset.href0;
      delete a.dataset.texto0;
      a.style.removeProperty('display');
    });
    IDS.filter((id) => !estado[id]).forEach((id) => {
      document.querySelectorAll(enlacesA(id)).forEach((a) => {
        a.dataset.href0 = a.getAttribute('href');
        if (!DESTINO[id]) { if (!hoja) a.style.setProperty('display', 'none', 'important'); return; }
        a.setAttribute('href', new URL(DESTINO[id], RAIZ).href);
        if (id === 'soluciones' && a.classList.contains('button') && a.firstChild?.nodeType === 3) {
          a.dataset.texto0 = a.firstChild.textContent;
          rotulo(a, 'Consultar ');
        }
      });
    });
    if (!PORTADA) return;
    // 2) Secciones. «resenas» no se toca aquí: js/resenas.js decide si hay reseñas que mostrar.
    let cambio = false;
    let llegada = null;
    IDS.filter((id) => id !== 'resenas' || (!hoja && !estado[id])).forEach((id) => { // sin hoja (navegador antiguo) se oculta aquí
      const s = document.querySelector(`main > section#${id}`);
      if (!s || s.hidden === !estado[id]) return;
      s.hidden = !estado[id];
      cambio = true;
      if (!s.hidden && location.hash === `#${id}` && scrollY < 50) llegada = s;
    });
    if (cambio) window.dispatchEvent(new Event('resize')); // js/escenas.js vuelve a medir
    // Si se llegó con la dirección de una sección recién encendida, se baja hasta ella (con todas ya puestas)
    llegada?.scrollIntoView({ behavior: 'instant' });
  };

  const traer = () => {
    if (!CONSULTA || (guardado && Date.now() - guardado.t < VIDA)) return;
    const L = window.FLEXGO?.kivo;
    if (!L?.url || !L?.clave) return;
    const corte = new AbortController();
    const reloj = setTimeout(() => corte.abort(), 4000);
    fetch(`${L.url}/rest/v1/rpc/portada_secciones`, {
      method: 'POST', signal: corte.signal,
      headers: { 'Content-Type': 'application/json', apikey: L.clave, Authorization: `Bearer ${L.clave}` },
      body: '{}',
    }).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((lista) => {
        const datos = limpiar(lista);
        if (!datos) return;
        guardar(lista);
        estado = { ...INICIAL, ...datos };
        aplicar();
      })
      .catch(() => { /* falla: queda como está */ })
      .finally(() => clearTimeout(reloj));
  };

  estilos();
  const empezar = () => { aplicar(); traer(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', empezar, { once: true });
  else empezar();
})();
