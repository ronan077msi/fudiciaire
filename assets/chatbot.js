const topics = {
  tax: {
    label: 'Déclaration d’impôt',
    keywords: /\b(declaration|impots?|checklist|justificatifs?|certificat de salaire)\b/,
    reply: 'La fiduciaire prépare les déclarations d’impôt des particuliers et des entreprises. La checklist vous aide à réunir les justificatifs qui correspondent à votre situation.',
    path: 'declaration-impot/#checklist-fiscale',
    action: 'Ouvrir la checklist fiscale',
    related: ['fiscal', 'contact'],
  },
  fiscal: {
    label: 'Fiscalité et TVA',
    keywords: /\b(fiscalite|tva|reclamations?|administration fiscale|taxation)\b/,
    reply: 'La fiduciaire vous accompagne pour la TVA, les réclamations et la représentation auprès de l’administration fiscale.',
    path: 'fiscalite/',
    action: 'Voir les prestations fiscales',
    related: ['tax', 'contact'],
  },
  accounting: {
    label: 'Comptabilité',
    keywords: /\b(compta|comptabilite|comptable|comptables|bilan|factures?|shopify|twint|sumup|uber eats|controles? officiels?)\b/,
    reply: 'La fiduciaire tient vos comptes et prépare vos comptes annuels. Elle peut relier vos outils d’encaissement, comme Shopify, TWINT ou SumUp, à votre comptabilité et vous accompagner lors de contrôles officiels.',
    path: 'comptabilite/',
    action: 'Voir les services comptables',
    related: ['management', 'contact'],
  },
  payroll: {
    label: 'Salaires et RH',
    keywords: /\b(salaires?|paie|payroll|rh|personnel|avs|lpp)\b/,
    reply: 'La fiduciaire prend en charge la gestion salariale, les obligations sociales et l’administration du personnel.',
    path: 'salaires-rh.html',
    action: 'Voir les services Salaires et RH',
    related: ['accounting', 'contact'],
  },
  audit: {
    label: 'Audit et financement',
    keywords: /\b(audit|patrimoine|hypotheques?|financement|banques? privees?)\b/,
    reply: 'La page Audit présente l’audit fiscal et patrimonial gratuit, l’analyse de gestion au tarif horaire et l’accompagnement pour le financement ou le renouvellement d’une hypothèque.',
    path: 'audit/',
    action: 'Voir les prestations d’audit',
    related: ['management', 'contact'],
  },
  management: {
    label: 'Gestion d’entreprise',
    keywords: /\b(gestion|budget|tresorerie|rentabilite|couts)\b/,
    reply: 'La fiduciaire vous aide à suivre vos résultats, vos charges et votre trésorerie, et à préparer vos prévisions.',
    path: 'gestion/',
    action: 'Voir les services de gestion',
    related: ['accounting', 'contact'],
  },
  creation: {
    label: 'Création d’entreprise',
    keywords: /\b(creation|creer|constituer|constitution|sarl|raison individuelle|startup)\b/,
    reply: 'La fiduciaire vous accompagne dans la constitution de votre entreprise en Suisse.',
    path: 'creation-entreprise/',
    action: 'Voir l’accompagnement à la création',
    related: ['domiciliation', 'contact'],
  },
  domiciliation: {
    label: 'Domiciliation',
    keywords: /\b(domiciliation|domicilier|siege social|adresse professionnelle)\b/,
    reply: 'La fiduciaire propose une adresse professionnelle à Lausanne. La page Domiciliation présente les prestations proposées selon le mandat.',
    path: 'domiciliation/',
    action: 'Voir la domiciliation',
    related: ['creation', 'contact'],
  },
  contact: {
    label: 'Prendre rendez-vous',
    keywords: /\b(rendez vous|rdv|contact|contacter|telephone|appeler|email|adresse|lausanne|prix|tarifs?|devis|horaires?)\b/,
    reply: 'Le cabinet se trouve au chemin de la Vallombreuse 5, 1004 Lausanne. Vous pouvez appeler le +41 21 218 41 18 ou passer par la page Contact pour un rendez-vous, un devis ou une question sur votre dossier.',
    path: 'contact/',
    action: 'Contacter la fiduciaire',
    related: ['tax', 'accounting'],
  },
};

// Specific requests take precedence over the broader service keywords.
const questions = {
  documents: {
    parent: 'tax', label: 'Quels documents préparer ?',
    keywords: /\b(documents?|papiers?|pieces|justificatifs?|apporter|rassembler)\b/,
    reply: 'Pour votre déclaration, commencez par la déclaration et l’avis de taxation de l’année précédente. La checklist détaille ensuite les pièces selon vos revenus, votre logement et votre situation familiale.',
  },
  childcare: {
    parent: 'tax', label: 'Et pour les frais de garde ?',
    keywords: /\b(creche|frais de garde|garde des enfants|parascolaire)\b/,
    reply: 'Pour la garde des enfants, la checklist prévoit les factures et justificatifs de crèche, de maman de jour ou d’accueil parascolaire. Vous les trouverez dans la rubrique « Enfants et famille ».',
  },
  sales: {
    parent: 'accounting', label: 'Puis-je relier ma caisse ?',
    keywords: /\b(caisse|encaissements?|shopify|twint|sumup|uber eats|ressaisir|ventes en ligne)\b/,
    reply: 'Oui. La fiduciaire relie notamment Shopify, TWINT, SumUp et Uber Eats à votre comptabilité dans son Cloud sécurisé. Vos ventes alimentent ainsi le suivi comptable.',
  },
  inspection: {
    parent: 'accounting', label: 'Qui m’accompagne en cas de contrôle ?',
    keywords: /\b(inspection|controle|controles|commission paritaire)\b/,
    reply: 'En cas de contrôle officiel, le cabinet prépare votre dossier et vous représente auprès de l’autorité concernée, notamment pour une inspection du travail dans le canton de Vaud ou une révision TVA.',
  },
  mortgage: {
    parent: 'audit', label: 'Mon hypothèque arrive à échéance',
    keywords: /\b(hypotheques?|hypothecaire|pret immobilier)\b/,
    reply: 'Si votre hypothèque arrive à échéance dans les 18 prochains mois, la fiduciaire peut vous mettre en relation avec des banques privées suisses pour préparer son renouvellement.',
  },
  payrollSlip: {
    parent: 'payroll', label: 'Pouvez-vous préparer les fiches de paie ?',
    keywords: /\b(fiches? de (paie|paye|salaire)|bulletins? de (paie|salaire)|premier (salarie|employe)|embauche|paye)\b/,
    reply: 'Le cabinet prend en charge les fiches de salaire et le suivi des obligations sociales. La page Salaires et RH présente aussi les prestations d’administration du personnel.',
  },
  launchBusiness: {
    parent: 'creation', label: 'Comment lancer mon entreprise ?',
    keywords: /\b(lancer|monter|ouvrir|fonder|demarrer)\b.*\b(activite|boite|entreprise|societe|commerce)\b|mettre a mon compte/,
    reply: 'Le cabinet vous accompagne dans le choix de la forme juridique et les démarches de constitution. La page Création d’entreprise décrit les étapes pour démarrer en Suisse.',
  },
  dispute: {
    parent: 'fiscal', label: 'Comment contester ma taxation ?',
    keywords: /\b(contester|contestation|reclamation|reclamations)\b/,
    reply: 'Le cabinet vous accompagne pour préparer une réclamation et vous représenter auprès de l’administration fiscale. Pour faire examiner une décision reçue, contactez l’équipe.',
  },
  email: {
    parent: 'contact', label: 'À quelle adresse écrire ?',
    keywords: /\b(e mail|email|mail|courriel|ecrire|messagerie)\b/,
    reply: 'Vous pouvez écrire au cabinet à info@fiduciairepfister.ch. La page Contact propose aussi un formulaire pour préparer votre demande.',
  },
  hours: {
    parent: 'contact', label: 'Quand puis-je passer ?',
    keywords: /\b(horaires?|ouvert|ouverts|ouverture|quand puis je passer)\b/,
    reply: 'Pour convenir d’une heure de visite au cabinet de Lausanne, appelez le +41 21 218 41 18.',
  },
};

for (const [key, question] of Object.entries(questions)) {
  const service = topics[question.parent];
  topics[key] = { ...service, ...question, related: [question.parent, ...service.related].slice(0, 3) };
}
topics.tax.related = ['documents', 'childcare', 'contact'];
topics.documents.related = ['childcare', 'fiscal', 'contact'];
topics.accounting.related = ['sales', 'inspection', 'contact'];
topics.audit.related = ['mortgage', 'price', 'contact'];
topics.price = {
  ...topics.contact, label: 'Combien ça coûte ?',
  reply: 'Pour obtenir un tarif adapté à votre demande, indiquez au cabinet la prestation souhaitée dans le formulaire de contact.',
};
const suggested = ['documents', 'sales', 'launchBusiness'];
const pageTopics = {
  'declaration-impot': 'tax', fiscalite: 'fiscal', comptabilite: 'accounting',
  audit: 'audit', gestion: 'management', 'creation-entreprise': 'creation',
  domiciliation: 'domiciliation', contact: 'contact',
};

function findTopic(question, previous) {
  const normalized = question.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim();
  if (/\b(rendez vous|rdv|contacter)\b/.test(normalized)) return 'contact';
  const detail = Object.keys(questions).find(key => key !== 'documents' && questions[key].keywords.test(normalized));
  const service = Object.values(pageTopics)
    .concat('payroll').find(key => key !== 'contact' && topics[key].keywords.test(normalized));
  const subject = questions[previous]?.parent ?? previous;
  const activeService = questions[detail]?.parent ?? service ?? subject;
  if (activeService === 'creation' && /\b(temps|delai|duree|semaines?)\b/.test(normalized)) return 'creationTime';
  if (/\b(combien|prix|tarifs?|coute|cout|gratuit|payant|devis)\b/.test(normalized)) {
    if (activeService === 'creation') return 'creationPrice';
    return activeService === 'audit' ? 'auditPrice' : 'price';
  }
  if (detail) return detail;
  if (questions.documents.keywords.test(normalized)) {
    const documentService = service ?? subject;
    if (documentService === 'creation') return 'creationDocs';
    if (!documentService || documentService === 'tax' || documentService === 'documents') return 'documents';
    return documentService;
  }
  if (/\btva\b/.test(normalized)) return 'fiscal';
  if (/\b(vous trouver|situes?|coordonnees|joindre|numero|venir|situe le cabinet)\b/.test(normalized)) return 'contact';
  if (/^(et )?(comment (faire|commencer|ca marche)|par ou commencer|plus de details)$/.test(normalized)) return subject;
  return service ?? (topics.contact.keywords.test(normalized) ? 'contact' : undefined);
}

topics.auditPrice = {
  ...topics.audit, parent: 'audit', label: 'Quel est le tarif de l’audit ?',
  reply: 'L’audit fiscal et patrimonial est gratuit. Pour une analyse de gestion et d’optimisation des coûts, le cabinet facture au tarif horaire. Contactez-le pour obtenir le montant applicable à votre mandat.',
};
topics.creationPrice = {
  ...topics.creation, parent: 'creation', label: 'Quels frais prévoir ?',
  reply: 'Le coût dépend de la forme juridique et des formalités. Le devis précise les honoraires et les frais externes, comme ceux du notaire ou du Registre du commerce.',
};
topics.creationTime = {
  ...topics.creation, parent: 'creation', label: 'Combien de temps faut-il ?',
  reply: 'Le cabinet établit un calendrier après le premier échange. Il dépend notamment de la forme juridique, des pièces déjà réunies et des démarches auprès de la banque, du notaire et du Registre du commerce.',
};
topics.creationDocs = {
  ...topics.creation, parent: 'creation', label: 'Comment préparer mon dossier ?',
  reply: 'Commencez par décrire votre activité, la structure envisagée et le nom souhaité. Le cabinet vous aide ensuite à réunir les pièces et à préparer les documents de constitution.',
};
topics.creation.related = topics.launchBusiness.related = ['creationDocs', 'creationTime', 'creationPrice'];

export function setupChatbot(siteBase) {
  const root = document.createElement('div');
  root.className = 'pf-chat';
  root.lang = 'fr';
  root.innerHTML = `
    <button class="pf-chat__launch" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="pf-chat-dialog">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2.2-4.4A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9 10h7M9 14h5"/>
      </svg>
      Assistant
    </button>
    <dialog class="pf-chat__dialog" id="pf-chat-dialog" aria-labelledby="pf-chat-title">
      <header class="pf-chat__header">
        <h2 id="pf-chat-title" tabindex="-1">Assistant Fiduciaire Pfister</h2>
        <button class="pf-chat__close" type="button" aria-label="Fermer l’assistant">×</button>
      </header>
      <div class="pf-chat__body">
        <div class="pf-chat__messages" role="log" aria-label="Conversation"></div>
        <div class="pf-chat__choices" role="group" aria-label="Sujets proposés"></div>
      </div>
      <form class="pf-chat__form">
        <input aria-label="Votre question" aria-describedby="pf-chat-note" name="question" placeholder="Écrivez votre question…" maxlength="300" autocomplete="off" required>
        <button class="btn pf-button pf-button--primary" type="submit">Envoyer</button>
      </form>
      <p class="pf-chat__note" id="pf-chat-note">Assistant automatique. Gardez vos données personnelles et fiscales pour un échange avec le cabinet.</p>
    </dialog>`;
  document.body.append(root);

  const launch = root.querySelector('.pf-chat__launch');
  const dialog = root.querySelector('dialog');
  const heading = dialog.querySelector('h2');
  const body = dialog.querySelector('.pf-chat__body');
  const messages = dialog.querySelector('.pf-chat__messages');
  const choices = dialog.querySelector('.pf-chat__choices');
  const form = dialog.querySelector('form');
  const input = form.elements.question;
  let previous = pageTopics[document.body.dataset.page];

  function addMessage(text, type, topic) {
    const bubble = document.createElement('div');
    bubble.className = `pf-chat__message pf-chat__message--${type}`;
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    bubble.append(paragraph);
    if (topic) {
      const link = document.createElement('a');
      link.href = siteBase + topic.path;
      link.textContent = topic.action;
      bubble.append(link);
    }
    messages.append(bubble);
    return bubble;
  }

  function renderChoices(keys) {
    choices.replaceChildren();
    for (const key of keys) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = topics[key].label;
      button.addEventListener('click', () => respond(topics[key].label, key, true));
      choices.append(button);
    }
  }

  function respond(question, key, fromChoice = false) {
    addMessage(question, 'user');
    const topic = topics[key];
    if (topic && key !== 'price') previous = topic.parent ?? key;
    const answer = addMessage(topic?.reply ?? 'Choisissez un sujet ci-dessous ou contactez le cabinet pour une question sur votre situation.', 'answer', topic ?? topics.contact);
    renderChoices(topic?.related ?? suggested);
    if (fromChoice) answer.querySelector('a').focus({ preventScroll: true });
    body.scrollTop += answer.getBoundingClientRect().top - body.getBoundingClientRect().top - 12;
  }

  launch.addEventListener('click', () => {
    if (!messages.children.length) {
      const current = pageTopics[document.body.dataset.page]
        ?? (/\/salaires-rh\.html$/.test(location.pathname) ? 'payroll' : undefined);
      addMessage('Bonjour ! Que souhaitez-vous préparer avec la fiduciaire ? Écrivez votre question ou choisissez un exemple.', 'answer');
      renderChoices(current ? [current, ...topics[current].related].slice(0, 3) : suggested);
    }
    dialog.showModal();
    launch.setAttribute('aria-expanded', 'true');
    heading.focus();
  });

  dialog.querySelector('.pf-chat__close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    launch.setAttribute('aria-expanded', 'false');
    launch.focus({ preventScroll: true });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = '';
    respond(question, findTopic(question, previous));
    input.focus({ preventScroll: true });
  });
}
