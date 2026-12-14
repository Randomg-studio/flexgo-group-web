// «Arma tu plan»: cotiza con los precios YA publicados (no cobra ni cambia nada).
// Si cambia un precio, cámbialo aquí, en kivo.html y en scripts/logrin-rubro/plantilla.html.
(() => {
  'use strict';
  const LOGRIN = [
    { id: 'esencial', n: 'Esencial', p: 99, d: 'Hasta 10 usuarios, 300 boletas y 500 respuestas de Kivo al mes' },
    { id: 'intermedio', n: 'Intermedio', p: 159, d: 'Hasta 30 usuarios, 1,000 boletas y 1,000 respuestas de Kivo al mes' },
    { id: 'pro', n: 'Pro', p: 249, d: 'Hasta 50 usuarios, 3,000 boletas y 1,000 respuestas de Kivo al mes' },
    { id: 'ultra', n: 'Ultra', p: 312, d: 'Hasta 80 usuarios, 3,000 boletas y 1,000 respuestas de Kivo al mes' },
  ];
  const KIVO = [
    { id: 'recurrente', n: 'Recurrente', p: 149, d: 'Atiende, califica de 0 a 100 y avisa de los listos para comprar' },
    { id: 'pro', n: 'Pro', p: 299, d: 'Con el nombre de tu empresa, citas y seguimiento' },
    { id: 'ultra', n: 'Ultra', p: 449, d: 'Todo lo de Pro, más análisis y cierre de ventas' },
  ];
  const RED = 69;
  const $ = (id) => document.getElementById(id);
  const form = $('atp-form');
  if (!form) return;
  const llenar = (sel, lista, vacio) => {
    sel.append(new Option(vacio, ''));
    lista.forEach((x) => sel.append(new Option(`${x.n} · S/ ${x.p} al mes`, x.id)));
  };
  llenar(form.elements.logrin, LOGRIN, 'Sin Logrin');
  llenar(form.elements.kivo, KIVO, 'Sin Kivo Agentes');

  const q = new URLSearchParams(location.search);
  ['rubro', 'logrin', 'kivo'].forEach((k) => {
    const s = form.elements[k], v = q.get(k);
    if (v && [...s.options].some((o) => o.value === v)) s.value = v;
  });
  if (!q.has('logrin') && !q.has('kivo')) form.elements.logrin.value = 'intermedio';

  const nodo = (tag, texto) => { const e = document.createElement(tag); e.textContent = texto; return e; };

  function calcular() {
    const l = LOGRIN.find((x) => x.id === form.elements.logrin.value);
    const k = KIVO.find((x) => x.id === form.elements.kivo.value);
    $('atp-redes').disabled = !k;
    const redes = k ? [...form.querySelectorAll('input[name=red]:checked')].map((c) => c.value) : [];
    const lineas = [];
    if (l) lineas.push([`Logrin ${l.n}`, l.p, l.d]);
    if (k) lineas.push([`Kivo Agentes ${k.n}`, k.p, k.d]);
    redes.forEach((r) => lineas.push([`Red extra: ${r}`, RED, 'Kivo Agentes atiende también aquí']));
    const total = lineas.reduce((s, x) => s + x[1], 0);
    $('atp-total').textContent = total ? `S/ ${total.toLocaleString('en-US')} al mes` : 'Elige un plan';
    $('atp-lineas').replaceChildren(...lineas.map(([n, p, d]) => {
      const li = document.createElement('li');
      li.append(nodo('b', n), nodo('span', `S/ ${p}`), nodo('small', d));
      return li;
    }));
    const notas = [];
    if (l?.id === 'intermedio') notas.push('Oferta: Logrin Intermedio a S/ 119 los 2 primeros meses, para los 5 primeros negocios.');
    if (l && k) notas.push('Cada servicio se paga a su precio. Logrin ya trae a Kivo en tu WhatsApp: te confirmamos cómo quedan juntos y si necesitas la Red extra.');
    if (l && redes.includes('WhatsApp')) notas.push('Ojo: tu plan de Logrin ya incluye atención en WhatsApp. Consúltanos antes de pagar una Red extra para el mismo número.');
    if (k && !l && !redes.includes('WhatsApp')) notas.push('Kivo Agentes atiende en tu web o enlace propio. Para tu WhatsApp, marca la Red extra.');
    $('atp-notas').replaceChildren(...notas.map((t) => nodo('p', t)));
    const rubro = form.elements.rubro.selectedOptions[0].textContent;
    const texto = total
      ? `Hola, quiero este plan para mi negocio (${rubro}): ${lineas.map((x) => `${x[0]} (S/ ${x[1]})`).join(' + ')}. Total: S/ ${total} al mes. ¿Me confirman?`
      : 'Hola, quiero ayuda para elegir un plan.';
    $('atp-wa').href = `https://wa.me/${window.FLEXGO?.whatsapp || '51917952528'}?text=${encodeURIComponent(texto)}`;
  }
  form.addEventListener('change', calcular);
  form.addEventListener('submit', (e) => e.preventDefault());
  calcular();
})();
