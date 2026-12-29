/* Arma tu plan: suma videos, flyers y marca, y arma el mensaje de WhatsApp. */
(() => {
  const caja = document.querySelector('.am-caja');
  if (!caja) return;
  const listas = [...caja.querySelectorAll('select')];
  const total = caja.querySelector('#am-total');
  const pedir = caja.querySelector('#am-pedir');
  const sumar = () => {
    const elegidas = listas.map((l) => l.selectedOptions[0]).filter((o) => Number(o.value) > 0);
    const suma = elegidas.reduce((n, o) => n + Number(o.value), 0);
    total.textContent = 'S/ ' + suma.toLocaleString('en-US');
    const detalle = elegidas.map((o) => o.dataset.pedido).join(', ');
    const texto = detalle ? `Hola, quiero pedir: ${detalle}. Total S/ ${suma}.` : 'Hola, quiero consultar por videos, flyers o marca para mi negocio.';
    pedir.href = 'https://wa.me/51917952528?text=' + encodeURIComponent(texto);
  };
  listas.forEach((l) => l.addEventListener('change', sumar));
  sumar();
})();
