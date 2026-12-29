/* Creación multimedia: si la persona pidió reducir movimiento, el video queda quieto y ella decide si lo ve. */
(() => {
  const video = document.querySelector('.pz-cine');
  if (!video || !matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  video.removeAttribute('autoplay');
  video.controls = true;
  video.pause();
})();
