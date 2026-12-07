const nav = document.querySelector('.site-header');
if (nav) {
  const update = () => nav.toggleAttribute('data-scrolled', window.scrollY > 24);
  update();
  window.addEventListener('scroll', update, {passive: true});
  window.addEventListener('pageshow', update);
}
const hero = document.querySelector('.masthead');
if (hero && matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  let frame = 0;
  hero.addEventListener('pointermove', ({clientX, clientY, pointerType}) => {
    if (pointerType !== 'mouse') return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const area = hero.getBoundingClientRect();
      hero.style.setProperty('--x', 100 * (clientX - area.left) / area.width + '%');
      hero.style.setProperty('--y', 100 * (clientY - area.top) / area.height + '%');
    });
  }, {passive: true});
  hero.addEventListener('pointerleave', () => {
    cancelAnimationFrame(frame);
    hero.style.removeProperty('--x');
    hero.style.removeProperty('--y');
  });
}
