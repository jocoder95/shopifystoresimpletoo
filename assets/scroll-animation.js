/* Scroll reveal for .scroll-animate, .scroll-left, .scroll-right and .scroll-zoom.
   Skipped entirely under reduced motion or without IntersectionObserver; anything already
   on screen at load is shown at once, and a 3 s fallback shows whatever is still waiting. */
(() => {
  const SELECTOR = '.scroll-animate, .scroll-left, .scroll-right, .scroll-zoom';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const start = () => {
    const elements = [...document.querySelectorAll(SELECTOR)];
    if (!elements.length) return;

    const inView = (el) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    };
    elements.forEach((el) => { if (inView(el)) el.classList.add('is-visible'); });
    document.documentElement.classList.add('scroll-anim');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((el) => { if (!el.classList.contains('is-visible')) observer.observe(el); });

    setTimeout(() => elements.forEach((el) => el.classList.add('is-visible')), 3000);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
