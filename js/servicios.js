// R-470 · Un solo interruptor para todo FlexGo. La fuente es la consola madre (Logrin, servicios_visibles()).
// Uso: <script src="js/servicios.js" data-app="normago"></script> en el <head>. data-app = servicio dueño de la página.
// · Apagado («Oculto»): desaparecen sus enlaces, tarjetas y menús. Quien ya tiene cuenta sigue entrando.
// · Deshabilitado totalmente: la página de ese servicio queda tapada con el aviso de actualización.
// Si la consulta falla se usa lo último visto y, sin eso, los valores de abajo. Sin claves secretas (solo la pública).
(() => {
  'use strict';
  const URL_BASE = 'https://owtweebqlmoarbsvtiau.supabase.co';
  const CLAVE_PUBLICA = 'sb_publishable_YvFAhbXHG1UxlXDnUny5Uw_sRVWE0Wv';
  const GUARDADO = 'flexgo-servicios';
  // data-solo-host: en index.html de Logrin (la misma página sirve la consola) solo actúa en ese dominio.
  const yo = document.currentScript?.dataset || {};
  if (yo.soloHost && location.hostname !== yo.soloHost) return;
  // WOW Market vive en la dirección de Logrin con «?mercadito».
  const APP = yo.app === 'logrin' && /[?&](mercadito|wow)(&|=|$)/.test(location.search) ? 'mercadito' : (yo.app || '');
  // Lo apagado al publicar (26-dic): solo se usa la primera visita si la consulta falla.
  const RESPALDO = ['creago', 'kipugo', 'eleva', 'redes', 'asesoria'].map((id) => ({ id, visible: false, bloqueado: false }));
  // Enlaces que delatan a cada servicio, aunque no tengan data-sv.
  const ENLACES = {
    logrin: ['logrin.flexgogroup.com/"', 'logrin.html', 'logrin-restaurantes', 'logrin-hoteles', 'logrin-consultorios'],
    kivo: ['kivo.html', 'kivo-restaurantes', 'kivo-hoteles', 'kivo-consultorios'],
    creago: ['creago.html', 'creago.flexgogroup.com'],
    elio: ['elio.html', 'elio.flexgogroup.com'],
    normago: ['normago.flexgogroup.com'],
    kipugo: ['kipugo.flexgogroup.com'],
    mercadito: ['?mercadito', '?wow', '/wow/', 'wow-market'],
    eleva: ['eleva.html', 'eleva.flexgogroup.com'],
    webs: ['paginas-web.html'],
    redes: ['redes-y-campanas.html'],
  };
  const NOMBRES = {
    logrin: /Logrin/, kivo: /\bKivo\b/, creago: /CreaGo/, elio: /\bElio\b/, normago: /NormaGo/,
    kipugo: /Kipu(Go)?\b/, mercadito: /WOW Market|Mi Mercadito/, eleva: /\bEleva\b/,
  };
  const selector = (id) => {
    const partes = [`[data-sv="${id}"]`, `[data-servicio="${id}"]`];
    // En la app de Logrin no se toca «WOW Market»: son los enlaces de la tienda del cliente.
    if (id !== APP && !(APP === 'logrin' && id === 'mercadito')) {
      (ENLACES[id] || []).forEach((t) => {
        // «…com/"» significa «la portada de ese sitio»: termina ahí.
        const a = t.endsWith('"') ? `a[href$="${t.slice(0, -1)}"]` : `a[href*="${t}"]`;
        partes.push(a, `li:has(>${a}:only-child)`);
      });
    }
    return partes.join(',');
  };

  const valido = (l) => Array.isArray(l) && l.length > 0 && l.every((x) => x && /^[a-z0-9-]{1,40}$/.test(x.id));
  const leer = () => { try { const d = JSON.parse(localStorage.getItem(GUARDADO) || 'null'); return valido(d) ? d : null; } catch { return null; } };

  let hoja = null;
  try { hoja = new CSSStyleSheet(); document.adoptedStyleSheets = [...document.adoptedStyleSheets, hoja]; } catch { hoja = null; }

  let tapa = null;
  let pedida = false;
  const bloquear = (si) => {
    if (!si) { if (tapa) location.reload(); else pedida = false; return; }
    if (pedida) return;
    pedida = true;
    const poner = () => {
      if (!pedida) return;
      tapa = document.createElement('div');
      tapa.setAttribute('role', 'alertdialog');
      tapa.setAttribute('aria-modal', 'true');
      Object.assign(tapa.style, { position: 'fixed', inset: '0', zIndex: '2147483647', background: '#0a1530', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '24px', font: '16px/1.5 system-ui, sans-serif' });
      const h = document.createElement('h1');
      h.textContent = 'Actualización del sistema neuronal en proceso';
      Object.assign(h.style, { font: '700 26px/1.3 system-ui, sans-serif', maxWidth: '22em', margin: '0 0 12px', color: '#fff' });
      const p = document.createElement('p');
      p.textContent = 'Estamos trabajando para ti. Vuelve a ingresar más tarde.';
      p.style.margin = '0';
      tapa.append(h, p);
      [...document.body.children].forEach((e) => { e.inert = true; });
      document.documentElement.style.overflow = 'hidden';
      document.documentElement.append(tapa);
    };
    if (document.body) poner(); else document.addEventListener('DOMContentLoaded', poner, { once: true });
  };

  let fuera = [];
  const aplicar = (datos) => {
    fuera = datos.filter((x) => x.visible === false || x.bloqueado === true).map((x) => x.id);
    // data-sin="id": la misma frase sin el servicio apagado (va en el HTML con «hidden»).
    if (hoja) hoja.replaceSync(fuera.map((id) => `${selector(id)}{display:none!important}\n[data-sin="${id}"]{display:inline!important}`).join('\n'));
    else document.querySelectorAll(fuera.map(selector).join(',') || 'x-nada').forEach((e) => e.style.setProperty('display', 'none', 'important'));
    // Las listas desplegables no obedecen al estilo en todos los navegadores.
    const opciones = () => document.querySelectorAll('select option').forEach((o) => {
      const si = fuera.some((id) => NOMBRES[id]?.test(o.textContent));
      if (si) o.dataset.apagada = '1';
      if (si || o.dataset.apagada) { o.hidden = si; o.disabled = si; }
    });
    // Solo en páginas públicas: dentro de una app, una opción puede ser un dato del cliente («Eleva» como proveedor).
    if (!APP) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', opciones, { once: true }); else opciones(); }
    bloquear(Boolean(APP) && datos.some((x) => x.id === APP && x.bloqueado === true));
  };

  const rpc = (nombre, cuerpo, signal) => fetch(`${URL_BASE}/rest/v1/rpc/${nombre}`, {
    method: 'POST', signal, cache: 'no-store',
    headers: { 'Content-Type': 'application/json', apikey: CLAVE_PUBLICA, Authorization: `Bearer ${CLAVE_PUBLICA}` },
    body: JSON.stringify(cuerpo),
  });

  // Vigilante: si algo apagado todavía se lee en pantalla, avisa a la consola (página y servicio, nada de la visita).
  const revisar = () => {
    const host = location.hostname;
    if (!/(^|\.)flexgogroup\.com$/.test(host) || /legal|privacidad|terminos|libro-reclamaciones/.test(location.pathname)) return;
    const texto = document.body?.innerText || '';
    fuera.filter((id) => id !== APP && NOMBRES[id]?.test(texto)).forEach((id) => {
      rpc('servicio_rastro_reportar', { p_servicio: id, p_pagina: `${host}${location.pathname}`.slice(0, 120) }).catch(() => {});
    });
  };

  const traer = () => {
    const corte = new AbortController();
    const reloj = setTimeout(() => corte.abort(), 4000);
    return rpc('servicios_visibles', {}, corte.signal)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d) => {
        if (!valido(d)) return;
        try { localStorage.setItem(GUARDADO, JSON.stringify(d)); } catch { /* sin almacenamiento */ }
        aplicar(d);
      })
      .catch(() => {})
      .finally(() => clearTimeout(reloj));
  };

  aplicar(leer() || RESPALDO);
  traer().then(() => {
    if (document.readyState === 'complete') setTimeout(revisar, 1500);
    else window.addEventListener('load', () => setTimeout(revisar, 1500), { once: true });
  });
  // Una pestaña abierta se entera sola de un cambio en la consola.
  setInterval(() => { if (!document.hidden) traer(); }, 60000);
})();
