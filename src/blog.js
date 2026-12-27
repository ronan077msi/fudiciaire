import dictionary from './blog-locales.json';
import { createContentTranslator } from './service-language.js';

const input = document.querySelector('#publicationQuery');
const status = document.querySelector('#publicationStatus');
const normalize = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('’', "'").toLowerCase();
const publications = [...document.querySelectorAll('[data-publication]')];
const { translate } = createContentTranslator(status, dictionary);
const t = text => translate(document.documentElement.lang.split('-')[0], text);

function filterPublications() {
  const words = normalize(input.value).trim().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const element of publications) {
    const text = normalize(element.textContent);
    const matches = words.every((word) => text.includes(word));
    element.hidden = !matches;
    if (matches) count += 1;
  }
  if (words.length === 0) {
    status.textContent = '';
  } else {
    status.textContent = count === 0
      ? t('Aucun guide trouvé.')
      : `${t('Guides trouvés')} : ${count}`;
  }
}

document.addEventListener('pf:language-change', filterPublications);
input.addEventListener('input', filterPublications);
document.documentElement.classList.add('pf-blog-search-ready');
filterPublications();
