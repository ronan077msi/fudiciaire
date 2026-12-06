export function createContentTranslator(main, dictionary) {
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  const sources = new Map(dictionary.source.map((text, index) => [text, index]));
  const nodes = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.parentElement.closest('.pf-tax-category__count, #pf-tax-checked, [aria-hidden="true"]')) continue;
    const original = node.nodeValue;
    const text = original.trim();
    if (sources.has(text)) nodes.push({ node, original, text });
  }
  const attributes = [...main.querySelectorAll('[alt], [aria-label], [placeholder]')].flatMap((element) =>
    ['alt', 'aria-label', 'placeholder'].flatMap((attribute) => {
      const original = element.getAttribute(attribute);
      return sources.has(original) ? [{ element, attribute, original }] : [];
    })
  );
  const translate = (language, text) => dictionary[language]?.[sources.get(text)] ?? text;
  const apply = (language) => {
    const translated = (text) => translate(language, text);
    nodes.forEach(({ node, original, text }) => {
      node.nodeValue = original.replace(text, () => translated(text));
    });
    attributes.forEach(({ element, attribute, original }) => {
      element.setAttribute(attribute, translated(original));
    });
  };
  return { apply, translate };
}

export function createServiceTranslator(main, dictionary) {
  const { apply, translate } = createContentTranslator(main, dictionary);
  const title = document.title;
  const descriptionElement = document.querySelector('meta[name="description"]');
  const description = descriptionElement.content;

  return {
    translate,
    apply(language) {
      apply(language);
      document.title = translate(language, title);
      descriptionElement.content = translate(language, description);
    },
  };
}
