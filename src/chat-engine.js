export const limits = { welcome: 3, followUp: 2, typed: 1, message: 500 };
export const labels = { services: 'Nos services', contact: 'Nous contacter', clarify: 'Poser une question', price: 'Voir les tarifs', quote: 'Demander un devis' };
export const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function closeWord(a, b) {
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 4 || Math.abs(a.length - b.length) > 1) return false;
  let pos = 0;
  while (a[pos] === b[pos]) pos++;
  if (a.length === b.length) return a.slice(pos + 1) === b.slice(pos + 1)
    || (a[pos] === b[pos + 1] && a[pos + 1] === b[pos] && a.slice(pos + 2) === b.slice(pos + 2));
  return a.length > b.length ? a.slice(pos + 1) === b.slice(pos) : b.slice(pos + 1) === a.slice(pos);
}

export function createEngine(data) {
  const { services, faq } = data;
  const catalog = new Map();
  const page = (key, label) => ({ path: data.pages[key].file.replace(/index\.html$/, ''), label });
  const phone = { href: 'tel:' + data.phone.replaceAll(' ', ''), label: 'Appeler le cabinet' };
  const add = (key, text, next = [], action, service) => catalog.set(key, { key, text, next, action, service });
  add('services', 'Nos prestations couvrent ' + Object.values(services).map(s => s.name.toLocaleLowerCase('fr')).join(', ') + '. Quel domaine vous intéresse ?', ['price','quote']);
  add('about', data.about, ['services','contact']);
  add('contact', 'Vous pouvez joindre le cabinet au ' + data.phone + '. Notre équipe reçoit aussi vos demandes par e-mail.', [], phone);
  add('phone', 'Vous pouvez appeler le cabinet au ' + data.phone + '. Le numéro mobile est le ' + data.mobile + '.', [], phone);
  add('email', 'Vous pouvez écrire à ' + data.email + '. Indiquez la prestation qui vous intéresse.', [], {href:'mailto:' + data.email,label:'Écrire un e-mail'});
  add('address', 'Le cabinet se trouve à cette adresse : ' + data.address + '. Vous pouvez ouvrir l’itinéraire pour préparer votre visite.', [], {href:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(data.address),label:'Itinéraire'});
  add('hours', data.hours || 'Le site ne précise pas les heures d’ouverture. Appelez le cabinet pour convenir de votre visite.', [], phone);
  add('privacy', data.pages.privacy.summary, [], page('privacy','Lire la politique de confidentialité'));
  add('price', 'Pour quelle prestation souhaitez-vous connaître le tarif ?');
  add('duration', 'Pour quelle prestation souhaitez-vous connaître le délai ?');
  add('unknown', 'Le site ne précise pas cette information. Le cabinet peut vous renseigner directement.', ['contact']);
  add('outside', 'Je réponds aux questions sur la fiduciaire et ses prestations. Pour quel service puis-je vous aider ?');
  add('greeting', 'Je suis l’assistant de '+data.name+'. Je peux vous renseigner sur nos prestations ou vous aider à préparer une demande de rendez-vous. Comment puis-je vous aider ?');
  add('clarify', 'Que souhaitez-vous savoir sur la fiduciaire ?');
  add('quote', 'À quel nom souhaitez-vous préparer votre demande de devis ?');
  add('appointment', 'À quel nom souhaitez-vous préparer votre demande de rendez-vous ?');
  for (const [id,s] of Object.entries(services)) {
    const action = page(s.page,'Consulter la page '+s.name);
    if (s.anchor) action.path += '#'+s.anchor;
    add(id,s.description,['price','quote'],action,id);
    for (const field of ['price','duration']) {
      const value = s[field];
      const text = typeof value === 'object' && value ? faq[value.faq].answer : value;
      const missing = field === 'price' ? 'de tarif' : 'de durée';
      add(field+'.'+id,text || 'Le site ne donne pas '+missing+' pour la prestation « '+s.name+' ». Le cabinet peut vous renseigner sur votre dossier.', ['quote','contact'],undefined,id);
    }
  }
  for (const [id,f] of Object.entries(faq)) add('faq.'+id,f.answer,[],page(services[f.service].page,'Voir la prestation'),f.service);

  function match(message, previous, pending) {
    const q = normalize(message), words = q.split(' ');
    if (/^(bonjour|bonsoir|salut|coucou|hello)( a (vous|tous))?$/.test(q)) return 'greeting';
    const has = (...terms) => terms.some(term => term.includes(' ') ? (' '+q+' ').includes(' '+term+' ') : words.some(w=>closeWord(w,term)));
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
  return {catalog,match};
}
