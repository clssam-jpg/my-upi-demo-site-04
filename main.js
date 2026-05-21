// ────────────────────────────────────────────────────────────────
// UNIANG · PRECISION
// ────────────────────────────────────────────────────────────────

// Reveal-on-scroll
(() => {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || !els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-revealed');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
  els.forEach(el => obs.observe(el));
})();

// Rail scroll progress
(() => {
  const bar = document.querySelector('.rail-progress');
  if (!bar) return;
  const update = () => {
    const h = document.documentElement;
    const pct = (h.scrollTop || document.body.scrollTop) /
                (h.scrollHeight - h.clientHeight) * 100;
    bar.style.height = Math.min(100, Math.max(0, pct)) + '%';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// Live coordinate display in rail (updates with scroll position)
(() => {
  const coord = document.querySelector('.rail-coord-live');
  if (!coord) return;
  const update = () => {
    const pct = Math.round(
      (document.documentElement.scrollTop || document.body.scrollTop) /
      (document.documentElement.scrollHeight - document.documentElement.clientHeight) * 100
    );
    coord.textContent = String(pct).padStart(3, '0') + '%';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
