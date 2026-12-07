(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
      document.body.classList.toggle('menu-open', !open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open');
    }));
  }
  const current = (document.body.dataset.page || '').toLowerCase();
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === current) link.classList.add('active');
  });
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let observer;
  function observeReveals() {
    if (reduceMotion) { document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible')); return; }
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible')); return; }
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => observer.observe(el));
  }
  window.refreshReveals = observeReveals;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', observeReveals); else observeReveals();
})();
