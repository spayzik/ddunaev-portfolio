const button = document.querySelector('.language');
const nodes = [...document.querySelectorAll('[data-en]')];
const original = nodes.map(node => node.textContent);
function setLanguage(lang) {
  const en = lang === 'en';
  document.documentElement.lang = lang;
  document.title = (en ? 'Daniil Dunaev' : 'Даниил Дунаев') + ' — AI Solutions Engineer';
  nodes.forEach((node, i) => { node.textContent = en ? node.dataset.en : original[i]; });
  button.textContent = en ? 'RU' : 'EN';
  button.setAttribute('aria-label', en ? 'Переключить на русский' : 'Switch to English');
  document.querySelector('.brand').setAttribute('aria-label', en ? 'Daniil Dunaev' : 'Даниил Дунаев'); try { localStorage.setItem('portfolio-language', lang); } catch {}
  document.querySelector('nav').setAttribute('aria-label', en ? 'Navigation' : 'Навигация');
}
button.addEventListener('click', () => setLanguage(document.documentElement.lang === 'ru' ? 'en' : 'ru'));
let stored = 'ru'; try { stored = localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'ru'; } catch {}
setLanguage(stored);
button.hidden = false;
