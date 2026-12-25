// Libro de Reclamaciones de FlexGo Group (mismo servidor que el de Elio)
(() => {
  const C = { SUPABASE_URL: 'https://dpipmmocrooizngopayz.supabase.co', SUPABASE_KEY: 'sb_publishable_sN1BFTi0lGSGaQO4aw5UGg_KddEbewg' }, $ = (id) => document.getElementById(id);
  const rpc = (fn, body) => fetch(C.SUPABASE_URL + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: C.SUPABASE_KEY, Authorization: 'Bearer ' + C.SUPABASE_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });
  const poner = (id, v) => { if (v) { $(id).textContent = v; $(id).classList.remove('pend'); } };
  const de = new URLSearchParams(location.search).get('de');
  const elegido = [...$('bien_detalle').options].find((o) => o.dataset.de === de);
  if (elegido) elegido.selected = true;
  $('imprimir').addEventListener('click', () => window.print());
  $('menor').addEventListener('change', () => $('caja-apod').classList.toggle('oculto', !$('menor').checked));
  $('bien_detalle').addEventListener('change', () => $('caja-otro').classList.toggle('oculto', $('bien_detalle').value !== 'otro'));
  const MOTIVOS = { DATOS: 'Revisa los campos con asterisco: falta algún dato o es muy corto.', CORREO: 'Revisa tu correo electrónico.', DOCUMENTO: 'Revisa el número de documento (DNI: 8 dígitos; RUC: 11 dígitos).', APODERADO: 'Escribe el nombre de tu madre, padre o apoderado.', MONTO: 'Escribe el monto solo con números, por ejemplo 56.99.', LIMITE: 'Ya registraste varias hojas hoy. Si necesitas algo más, escríbenos a reclamos@flexgogroup.com.' };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  $('f').addEventListener('submit', async (e) => {
    e.preventDefault();
    const aviso = $('aviso'); aviso.textContent = '';
    if (!$('bien_detalle').value) { aviso.textContent = 'Elige qué contrataste.'; return; }
    if (!$('acepto').checked) { aviso.textContent = 'Marca la casilla de declaración para enviar.'; return; }
    const otro = $('bien_detalle').value === 'otro';
    const d = {
      tipo: document.querySelector('input[name=tipo]:checked').value, nombre: $('nombre').value, tipo_doc: $('tipo_doc').value, num_doc: $('num_doc').value,
      domicilio: $('domicilio').value, telefono: $('telefono').value, correo: $('correo').value, menor: $('menor').checked, apoderado: $('apoderado').value,
      bien: document.querySelector('input[name=bien]:checked').value, bien_detalle: otro ? $('otro').value : $('bien_detalle').value,
      monto: $('monto').value.replace(',', '.').trim(), detalle: $('detalle').value, pedido: $('pedido').value, web: $('web').value,
    };
    $('enviar').disabled = true;
    try {
      const r = await rpc('elio_libro_registrar', { d });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { const m = String(j.message || ''); aviso.textContent = MOTIVOS[Object.keys(MOTIVOS).find((k) => m.includes(k))] || 'No se pudo registrar. Inténtalo de nuevo o escríbenos a reclamos@flexgogroup.com.'; return; }
      const f = (x) => new Date(x).toLocaleString('es-PE', { timeZone: 'America/Lima', dateStyle: 'long', timeStyle: 'short' });
      $('l-codigo').textContent = j.codigo; $('l-fecha').textContent = f(j.fecha);
      $('l-vence').textContent = new Date(j.vence + 'T12:00:00').toLocaleDateString('es-PE', { dateStyle: 'long' }); $('l-correo').textContent = j.correo;
      if (j.copia === false) $('l-copia').textContent = 'Hoy no pudimos enviarte la copia por correo. Guarda o imprime esta página: es tu constancia. La respuesta igual te llegará a ' + j.correo + '.';
      $('l-resumen').innerHTML = (j.proveedor ? '<p><b>Proveedor:</b> ' + esc([j.proveedor.razon_social || j.proveedor.nombre_comercial, j.proveedor.ruc && 'RUC ' + j.proveedor.ruc, j.proveedor.domicilio].filter(Boolean).join(' · ')) + '</p>' : '') + '<p><b>Consumidor:</b> ' + esc(d.nombre) + ' · ' + esc(d.tipo_doc) + ' ' + esc(d.num_doc) + '<br>Domicilio: ' + esc(d.domicilio) + '<br>Teléfono: ' + esc(d.telefono || '—') + ' · Correo: ' + esc(d.correo) + (d.menor ? '<br>Menor de edad. Madre, padre o apoderado: ' + esc(d.apoderado) : '') + '</p><p><b>' + (d.tipo === 'reclamo' ? 'Reclamo' : 'Queja') + ':</b> ' + esc(d.detalle) + '</p><p><b>Pedido:</b> ' + esc(d.pedido) + '</p><p><b>Bien:</b> ' + esc(d.bien_detalle) + (d.monto ? ' · S/ ' + esc(d.monto) : '') + '</p>';
      $('f').classList.add('oculto'); $('listo').classList.remove('oculto'); window.scrollTo(0, 0);
    } catch { aviso.textContent = 'Sin conexión. Revisa tu internet e inténtalo de nuevo.'; }
    finally { $('enviar').disabled = false; }
  });
})();
