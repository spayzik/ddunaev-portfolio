const nav = document.querySelector('.site-header');
if (nav) {
  const update = () => nav.toggleAttribute('data-scrolled', window.scrollY > 24);
  update();
  window.addEventListener('scroll', update, {passive: true});
  window.addEventListener('pageshow', update);
}
