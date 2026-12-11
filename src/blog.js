const input = document.querySelector('#publicationQuery');
const status = document.querySelector('#publicationStatus');
const normalize = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('’', "'").toLowerCase();
const publications = [...document.querySelectorAll('[data-publication]')].map((element) => ({
  element,
  text: normalize(element.textContent),
}));

function filterPublications() {
  const words = normalize(input.value).trim().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const { element, text } of publications) {
    const matches = words.every((word) => text.includes(word));
    element.hidden = !matches;
    if (matches) count += 1;
  }
  if (words.length === 0) {
    status.textContent = '';
  } else {
    status.textContent = count === 0
      ? 'Aucun guide trouvé. Essayez « AVS », « TVA » ou « IOSS ».'
      : `${count} guide${count > 1 ? 's' : ''}`;
  }
}

input.addEventListener('input', filterPublications);
document.documentElement.classList.add('pf-blog-search-ready');
filterPublications();
