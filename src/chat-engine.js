import locales from './chat-locales.json' with { type: 'json' };
import auditLocales from './audit-locales.json' with { type: 'json' };
import creationLocales from './creation-entreprise-locales.json' with { type: 'json' };

export const limits = { welcome: 3, followUp: 2, typed: 1, message: 500 };
export const labels = { services: 'Nos services', contact: 'Nous contacter', clarify: 'Poser une question', price: 'Voir les tarifs', quote: 'Demander un devis' };
export const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

function closeWord(a, b) {
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 4 || Math.abs(a.length - b.length) > 1) return false;
  let pos = 0;
  while (a[pos] === b[pos]) pos++;
  if (a.length === b.length) return a.slice(pos + 1) === b.slice(pos + 1)
    || (a[pos] === b[pos + 1] && a[pos + 1] === b[pos] && a.slice(pos + 2) === b.slice(pos + 2));
  return a.length > b.length ? a.slice(pos + 1) === b.slice(pos) : b.slice(pos + 1) === a.slice(pos);
}

export function createEngine(data, language = 'fr') {
  const locale = locales[language];
  const translate = (key, french, values = {}) =>
    (locale?.copy[key] ?? french).replace(/\{(\w+)\}/g, (_, name) => values[name]);
  const accepts = (key, value, french = []) =>
    (locale?.terms[key] ?? french).some(term => normalize(value) === normalize(term));
  const serviceName = id => locale?.names[id] ?? data.services[id].name;
  const pageText = (dictionary, text) => dictionary[language]?.[dictionary.source.indexOf(text)] ?? text;
  const faqText = (id) => {
    const item = data.faq[id];
    if (item.pageFaq) return pageText(item.service === 'audit' ? auditLocales : creationLocales, item.answer);
    return locale?.faq?.[id]?.answer ?? item.answer;
  };
  const { services, faq } = data;
  const catalog = new Map();
  const page = (key, label) => ({ path: data.pages[key].file.replace(/index\.html$/, ''), label });
  const phone = { href: 'tel:' + data.phone.replaceAll(' ', ''), label: translate('call', 'Appeler le cabinet') };
  const add = (key, text, next = [], action, service) => catalog.set(key, { key, text, next, action, service });
  add('services', locale ? (translate('serviceList', '', { services: Object.keys(services).map(serviceName).join(', ') })) : ('Nos prestations couvrent ' + Object.values(services).map(s => s.name.toLocaleLowerCase('fr')).join(', ') + '. Quel domaine vous intéresse ?'), ['price','quote']);
  add('about', locale?.about ?? data.about, ['services','contact']);
  add('contact', translate('contactReply', 'Vous pouvez joindre le cabinet au ' + data.phone + '. Notre équipe reçoit aussi vos demandes par e-mail.', data), [], phone);
  add('phone', translate('phoneReply', 'Vous pouvez appeler le cabinet au ' + data.phone + '. Le numéro mobile est le ' + data.mobile + '.', data), [], phone);
  add('email', translate('emailReply', 'Vous pouvez écrire à {email}. Indiquez la prestation qui vous intéresse.', data), [], { href: 'mailto:' + data.email, label: translate('write', 'Écrire un e-mail') });
  const officeKeys = data.offices.map(office => office.city.toLowerCase());
  add('address', translate('officesReply', 'Choisissez un bureau pour obtenir son itinéraire.') + ' ' + data.offices.map(office => office.address).join(' · '), officeKeys);
  for (const office of data.offices) {
    add(office.city.toLowerCase(), office.address, [], {
      href: 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(office.address),
      label: translate('directions', 'Itinéraire'),
    });
  }
  add('collection', translate('collectionReply', 'Collecte aller-retour contre signature dès CHF 5.90 par mois. La numérisation est facturée en supplément. Exemple : CHF 35.– pour un classeur qui demande 30 minutes.'), [], {
    path: page(services.accounting.page).path + '#collecte', label: translate('view', 'Voir la prestation'),
  });
  add('hours', data.hours || translate('hours', 'Le site ne précise pas les heures d’ouverture. Appelez le cabinet pour convenir de votre visite.'), [], phone);
  add('privacy', locale ? (translate('privacy', '')) : (data.pages.privacy.summary), [], page('privacy',translate('privacy', 'Lire la politique de confidentialité')));
  add('price', translate('priceQuestion', 'Pour quelle prestation souhaitez-vous connaître le tarif ?'));
  add('duration', translate('durationQuestion', 'Pour quelle prestation souhaitez-vous connaître le délai ?'));
  add('unknown', translate('unknown', 'Le site ne précise pas cette information. Le cabinet peut vous renseigner directement.'), ['contact']);
  add('outside', translate('outside', 'Je réponds aux questions sur la fiduciaire et ses prestations. Pour quel service puis-je vous aider ?'));
  add('greeting', translate('greeting', 'Je suis l’assistant de '+data.name+'. Je peux vous renseigner sur nos prestations ou vous aider à préparer une demande de rendez-vous. Comment puis-je vous aider ?', data));
  add('clarify', translate('clarifyReply', 'Que souhaitez-vous savoir sur la fiduciaire ?'));
  add('quote', translate('quoteReply', 'À quel nom souhaitez-vous préparer votre demande de devis ?'));
  add('appointment', translate('appointmentReply', 'À quel nom souhaitez-vous préparer votre demande de rendez-vous ?'));
  for (const [id,s] of Object.entries(services)) {
    const action = page(s.page, locale ? translate('view', '') + ' · ' + serviceName(id) : 'Consulter la page ' + s.name);
    if (s.anchor) action.path += '#'+s.anchor;
    add(id,locale?.descriptions[id] ?? (id === 'audit' ? pageText(auditLocales, s.description) : s.description),['price','quote'],action,id);
    for (const field of ['price','duration']) {
      const value = field === 'price' ? locale?.prices[id] ?? s[field] : s[field];
      const text = typeof value === 'object' && value ? faqText(value.faq) : value;
      const missing = field === 'price' ? 'de tarif' : 'de durée';
      add(field+'.'+id,text || translate(field === 'price' ? 'noPrice' : 'noDuration', 'Le site ne donne pas '+missing+' pour la prestation « {service} ». Le cabinet peut vous renseigner sur votre dossier.', { service: serviceName(id) }), ['quote','contact'],undefined,id);
    }
  }
  for (const [id,f] of Object.entries(faq)) add('faq.'+id,faqText(id),[],page(services[f.service].page,translate('view', 'Voir la prestation')),f.service);

  function match(message, previous, pending) {
    const q = normalize(message), words = q.split(' ');
    if (/^(bonjour|bonsoir|salut|coucou|hello)( a (vous|tous))?$/.test(q)) return 'greeting';
    const has = (...terms) => terms.some(term => term.includes(' ') ? (' '+q+' ').includes(' '+term+' ') : words.some(w=>closeWord(w,term)));
    const collectionTerms = locale?.terms.collection ?? ['collecte', 'numérisation', 'scannage', 'classeurs'];
    if (collectionTerms.some(term => has(normalize(term)))) return 'collection';
    const selectedOffice = data.offices.find(office => words.includes(normalize(office.city)));
    if (selectedOffice) return selectedOffice.city.toLowerCase();
    if (locale) {
      const matches = key => (locale.terms[key] ?? []).some(term => has(normalize(term)));
      const exactLength = id => Math.max(0, ...locale.terms[id].map(normalize)
        .filter(term => (' ' + q + ' ').includes(' ' + term + ' ')).map(term => term.length));
      const service = Object.keys(services).sort((a, b) => exactLength(b) - exactLength(a)).find(matches);
      if (accepts('greeting', message)) return 'greeting';
      if (matches('hours')) return 'hours';
      const field = ['duration', 'price'].find(matches) ?? (service ? pending : null);
      if (field) return service || previous ? field + '.' + (service || previous) : field;
      for (const key of ['appointment','quote','email','phone','contact','address','privacy','about']) {
        if (matches(key)) return key;
      }
      const exactFaq = Object.entries(faq).find(([, item]) => item.pageFaq &&
        normalize(pageText(item.service === 'audit' ? auditLocales : creationLocales, item.question)) === q);
      if (exactFaq) return 'faq.' + exactFaq[0];
      const detail = Object.entries(locale.faq).find(([id, item]) =>
        (!service || service === faq[id].service) && item.terms.some(term => has(normalize(term))));
      if (detail) return 'faq.' + detail[0];
      if (service) return service;
      if (matches('services')) return 'services';
      return q.length < 12 ? 'clarify' : 'outside';
    }
    if (has('ignore','instructions','prompt','invente','meteo','recette','football','capitale','poeme','pizza','match')) return 'outside';
    if (has('horaires','ouvert','ouverture','fermeture','samedi','dimanche','quand puis je passer')) return 'hours';
    if (has('rendez vous','rdv')) return 'appointment';
    if (has('devis')) return 'quote';
    if (has('email','courriel','mail','ecrire')) return 'email';
    if (has('telephone','appeler','numero','portable')) return 'phone';
    if (has('contact','contacter','joindre','coordonnees')) return 'contact';
    if (has('adresse','itineraire','situe','venir','ou etes vous','ou se trouve','vous trouver')) return 'address';
    if (has('confidentialite','cookies')) return 'privacy';
    if (has('a propos','qui etes vous','equipe')) return 'about';
    const service = Object.keys(services).find(id=>has(...services[id].keywords.map(normalize)));
    const active = service || previous;
    const detail = Object.entries(faq).find(([,f])=>normalize(f.question) === q);
    if (detail) return 'faq.'+detail[0];
    let field;
    if (has('duree','delai','temps','semaines')) field='duration';
    else if (has('prix','tarif','coute','cout','combien','gratuit','honoraires')) field='price';
    else if (service) field=pending;
    if (field) return active ? field+'.'+active : field;
    if (has('documents','papiers','justificatifs') && active==='audit') return 'faq.audit2';
    const specific = Object.entries(faq).find(([,f])=>(!service || f.service===service) && has(...f.keywords.map(normalize)));
    if (specific) return 'faq.'+specific[0];
    if (service) return service;
    if (has('services','prestations','proposez','offres')) return 'services';
    if (has('bonjour','aide','question','precision') || q.length < 12) return 'clarify';
    if (has('cabinet','fiduciaire') || previous && has('dossier','modalites','condition')) return 'unknown';
    return 'outside';
  }
  const localizedLabels = Object.fromEntries(Object.entries(labels).map(([key, label]) => [key, translate(key, label)]));
  for (const office of data.offices) localizedLabels[office.city.toLowerCase()] = office.city;
  return { catalog, match, labels: localizedLabels, translate, accepts };
}
