'use strict';

// Mejora progresiva: no modifica datos comerciales, enlaces ni envía solicitudes.
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const header = document.querySelector('.header');
  const progress = document.querySelector('.reading-progress');
  const backToTop = document.getElementById('volver-arriba');
  let scrollScheduled = false;

  function updateScrollDetails() {
    const distance = Math.max(0, root.scrollHeight - root.clientHeight);
    const percent = distance ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
    progress.style.transform = `scaleX(${percent})`;
    header.classList.toggle('is-scrolled', window.scrollY > 32);
    const showBack = window.scrollY > 650;
    backToTop.hidden = false;
    backToTop.classList.toggle('is-visible', showBack);
    backToTop.tabIndex = showBack ? 0 : -1;
    backToTop.setAttribute('aria-hidden', String(!showBack));
    scrollScheduled = false;
  }

  function scheduleScrollDetails() {
    if (scrollScheduled) return;
    scrollScheduled = true;
    requestAnimationFrame(updateScrollDetails);
  }

  window.addEventListener('scroll', scheduleScrollDetails, {passive:true});
  window.addEventListener('resize', scheduleScrollDetails, {passive:true});
  window.addEventListener('load', scheduleScrollDetails, {once:true});
  document.getElementById('ver-productos').addEventListener('click', scheduleScrollDetails);
  document.querySelectorAll('.faq details').forEach(item => item.addEventListener('toggle', scheduleScrollDetails));
  updateScrollDetails();

  backToTop.addEventListener('click', () => {
    window.scrollTo({top:0, behavior:reducedMotion.matches ? 'instant' : 'smooth'});
    document.querySelector('.header .brand').focus({preventScroll:true});
  });

  function addInk(button, x, y) {
    if (reducedMotion.matches) return;
    button.querySelector('.button-ink')?.remove();
    const bounds = button.getBoundingClientRect();
    const size = Math.hypot(bounds.width, bounds.height) * 2;
    const ink = document.createElement('span');
    ink.className = 'button-ink';
    ink.setAttribute('aria-hidden', 'true');
    ink.style.width = `${size}px`;
    ink.style.height = `${size}px`;
    ink.style.left = `${x - size / 2}px`;
    ink.style.top = `${y - size / 2}px`;
    button.append(ink);
    ink.addEventListener('animationend', () => ink.remove(), {once:true});
    // También limpia el efecto si la preferencia de movimiento cambia a mitad.
    window.setTimeout(() => ink.remove(), 850);
  }

  document.querySelectorAll('.button').forEach(button => {
    button.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      const bounds = button.getBoundingClientRect();
      addInk(button, event.clientX - bounds.left, event.clientY - bounds.top);
    });
    button.addEventListener('click', event => {
      if (event.detail !== 0) return;
      const bounds = button.getBoundingClientRect();
      addInk(button, bounds.width / 2, bounds.height / 2);
    });
  });

  document.getElementById('planes-selector').addEventListener('change', () => {
    scheduleScrollDetails();
    if (reducedMotion.matches) return;
    const panel = document.querySelector('.plan-detail');
    if (typeof panel.animate === 'function') {
      panel.animate(
        [{opacity:.55,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:260,easing:'cubic-bezier(.22,1,.36,1)'}
      );
    }
  });

  let entranceObserver;
  const visited = new WeakSet();
  const entranceTargets = [...document.querySelectorAll(
    '.section-heading,.service-card,.govals-heading,.govals-feature,.govals-services article,' +
    '.about-visual,.about-copy,.plans-layout,.process-grid article,.product-card,.delivery-banner,' +
    '.appointment-copy,.appointment-form,.faq-grid>div,.contact-grid,.footer-main'
  )];

  function updateMotionPreference() {
    root.classList.toggle('motion-enabled', !reducedMotion.matches);
    entranceObserver?.disconnect();
    if (reducedMotion.matches) {
      document.querySelectorAll('.motion-enter,.button-ink').forEach(item => {
        if (item.classList.contains('button-ink')) item.remove();
        else item.classList.remove('motion-enter');
      });
      document.querySelector('.plan-detail').getAnimations?.().forEach(animation => animation.cancel());
      return;
    }
    if (!('IntersectionObserver' in window)) return;
    entranceObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const item = entry.target;
        if (!visited.has(item)) {
          visited.add(item);
          item.classList.add('motion-enter');
        }
        entranceObserver.unobserve(item);
      });
    }, {threshold:0, rootMargin:'0px 0px 40px 0px'});

    entranceTargets.forEach(item => {
      if (visited.has(item)) return;
      const bounds = item.getBoundingClientRect();
      // El contenido que ya está a la vista nunca se oculta al iniciar.
      if (bounds.height > 0 && bounds.top < window.innerHeight && bounds.bottom > 0) {
        visited.add(item);
        return;
      }
      if (item.matches('.service-card,.product-card,.process-grid article,.govals-services article')) {
        const siblings = [...item.parentElement.children];
        item.style.setProperty('--reveal-delay', `${(siblings.indexOf(item) % 3) * 65}ms`);
      }
      entranceObserver.observe(item);
    });
  }

  reducedMotion.addEventListener('change', updateMotionPreference);
  updateMotionPreference();
})();
