'use strict';

(() => {
  const picture = document.getElementById('govals-preview-image');
  const title = document.getElementById('govals-preview-title');
  const caption = document.getElementById('govals-preview-caption');
  const rows = [...document.querySelectorAll('.govals-service-row')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let request = 0;
  if (!picture || !title || !caption || !rows.length) return;

  function preview(row) {
    const ticket = ++request;
    if (row.classList.contains('is-previewed')) return;
    const next = new Image();
    next.onload = () => {
      if (ticket !== request) return;
      rows.forEach(item => item.classList.toggle('is-previewed', item === row));
      picture.src = row.dataset.previewImage;
      picture.alt = `${row.dataset.previewTitle}. Imagen ilustrativa del servicio.`;
      picture.classList.toggle('is-cover', row.dataset.previewFit === 'cover');
      picture.style.objectPosition = row.dataset.previewPosition || '50% 50%';
      title.textContent = row.dataset.previewTitle;
      caption.textContent = row.dataset.previewCaption;
      if (!reduced.matches && typeof picture.animate === 'function') {
        picture.getAnimations().forEach(animation => animation.cancel());
        picture.animate([{opacity:.4},{opacity:1}], {duration:250,easing:'ease-out'});
      }
    };
    next.src = row.dataset.previewImage;
  }

  rows.forEach(row => {
    row.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' || event.pointerType === 'pen') preview(row);
    });
    row.addEventListener('focusin', () => preview(row));
    row.addEventListener('pointerdown', event => {
      if (event.pointerType === 'touch') preview(row);
    });
  });
})();
