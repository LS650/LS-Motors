'use strict';

(() => {
  const picture = document.getElementById('govals-preview-image');
  const title = document.getElementById('govals-preview-title');
  const caption = document.getElementById('govals-preview-caption');
  const rows = [...document.querySelectorAll('.govals-service-row')];
  const controls = [...document.querySelectorAll('[data-gallery-index]')];
  const position = document.getElementById('govals-preview-position');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let request = 0;
  if (!picture || !title || !caption || !rows.length) return;
  document.querySelector('.gallery-switcher')?.removeAttribute('hidden');

  function preview(row) {
    const ticket = ++request;
    if (row.classList.contains('is-previewed')) return;
    const next = new Image();
    next.onload = () => {
      if (ticket !== request) return;
      rows.forEach(item => item.classList.toggle('is-previewed', item === row));
      const index = rows.indexOf(row);
      controls.forEach(control => control.setAttribute('aria-pressed', String(Number(control.dataset.galleryIndex) === index)));
      if (position) position.textContent = String(index + 1).padStart(2, '0');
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
  controls.forEach(control => {
    control.addEventListener('click', () => {
      const row = rows[Number(control.dataset.galleryIndex)];
      if (row) preview(row);
    });
  });
})();
