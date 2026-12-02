import heroPhoto from '../assets/img_entretien.jpg';
import planningPhoto from '../assets/img_droit_des_affaires.jpg';
import structureIcon from '../assets/salaires-rh/icons/conseils-rh.svg';
import documentsIcon from '../assets/salaires-rh/icons/documents.svg';
import complianceIcon from '../assets/salaires-rh/icons/conformite.svg';
import financeIcon from '../assets/salaires-rh/icons/gestion-salaires.svg';
import insuranceIcon from '../assets/salaires-rh/icons/assurances-sociales.svg';
import followupIcon from '../assets/salaires-rh/icons/absences.svg';
import { exchangeRates, tariffsConfirmed, offers, formatOfferPrice } from './creation-offres.js';
import './styles/creation-entreprise.scss';

const benefits = [
  ['Choisir la bonne structure', 'Comparez les formes juridiques selon votre activité, vos objectifs, vos associés et votre situation.'],
  ['Simplifier les démarches', 'Appuyez-vous sur un interlocuteur pour préparer le dossier et coordonner les principales formalités de constitution.'],
  ['Préparer l’avenir', 'Anticipez les besoins comptables, fiscaux, administratifs et sociaux de votre future entreprise.'],
];

const services = [
  [structureIcon, 'Conseil et choix de la forme juridique', ['Analyse de votre projet et de votre activité', 'Présentation des formes juridiques, de leurs avantages et de leurs contraintes', 'Orientation selon vos objectifs']],
  [documentsIcon, 'Préparation du dossier de constitution', ['Accompagnement dans le choix de la raison sociale', 'Collecte des informations et préparation ou coordination des documents selon le mandat', 'Coordination avec les interlocuteurs concernés']],
  [complianceIcon, 'Formalités administratives', ['Préparation du dossier pour le Registre du commerce', 'Coordination avec le notaire lorsqu’il doit intervenir', 'Suivi des formalités et accompagnement jusqu’à l’inscription selon le mandat']],
  [financeIcon, 'Capital et démarches bancaires', ['Présentation des exigences de capital', 'Accompagnement dans les démarches liées au compte de consignation', 'Coordination des étapes de libération du capital']],
  [insuranceIcon, 'Mise en place administrative et fiscale', ['Orientation sur l’assujettissement à la TVA', 'Informations sur les assurances sociales et les obligations administratives et fiscales', 'Conseils pour organiser les premières étapes de gestion']],
  [followupIcon, 'Accompagnement après la création', ['Mise en place de la comptabilité et du suivi administratif', 'Accompagnement en salaires et gestion RH', 'Suivi comptable et fiscal selon vos besoins']],
];

const companyTypes = [
  { title: 'Entreprise individuelle', capital: 'Aucun', facts: ['Un seul propriétaire et des formalités de constitution simples.', 'L’entrepreneur engage sa responsabilité personnelle.', 'Inscription au Registre du commerce lorsque les conditions légales sont remplies, notamment selon le seuil de chiffre d’affaires applicable.'] },
  { title: 'Société à responsabilité limitée', short: 'Sàrl', capital: 'CHF 20’000', facts: ['Un ou plusieurs associés.', 'Capital social entièrement libéré à la constitution.', 'Responsabilité en principe limitée au patrimoine de la société.', 'Acte authentique et inscription au Registre du commerce.'] },
  { title: 'Société anonyme', short: 'SA', capital: 'CHF 100’000', facts: ['Un ou plusieurs actionnaires.', 'Au moins CHF 50’000 libérés à la constitution, avec au moins 20 % de la valeur nominale de chaque action.', 'Structure par actions.', 'Acte authentique et inscription au Registre du commerce.'] },
];

const stages = [
  ['Échange et analyse du projet', 'Nous examinons votre activité, vos objectifs et vos besoins pour identifier la structure adaptée.'],
  ['Préparation du dossier', 'Nous rassemblons les informations nécessaires, préparons les documents et coordonnons les démarches convenues.'],
  ['Constitution et formalités', 'Nous vous accompagnons dans la constitution, les démarches notariales nécessaires et l’inscription au Registre du commerce.'],
  ['Démarrage de votre activité', 'Nous pouvons vous aider à organiser le suivi comptable, fiscal et administratif après la constitution.'],
];

const values = [
  ['Conseil personnalisé', 'Des recommandations adaptées à votre projet et à votre situation.'],
  ['Accompagnement structuré', 'Une vision claire des démarches et des prochaines étapes.'],
  ['Transparence', 'Des prestations et des frais précisés dans votre devis.'],
  ['Continuité', 'Un suivi comptable, fiscal et administratif possible après la création.'],
];

const questions = [
  ['Combien coûte la création d’une entreprise en Suisse ?', 'Le coût dépend de la forme juridique, de la complexité du projet et des formalités. Aux honoraires d’accompagnement peuvent s’ajouter les frais du notaire, du Registre du commerce, de la banque ou d’autres tiers.'],
  ['Quel capital faut-il pour créer une entreprise ?', 'L’entreprise individuelle n’a pas de capital minimum. La Sàrl requiert CHF 20’000 entièrement libérés. La SA requiert CHF 100’000 de capital-actions, dont au moins CHF 50’000 doivent être libérés à la constitution, avec au moins 20 % de la valeur nominale de chaque action.'],
  ['Combien de temps faut-il pour créer une société ?', 'Le délai varie selon la forme juridique, l’état du dossier, les démarches bancaires, les disponibilités du notaire et le traitement au Registre du commerce. Nous pouvons établir un calendrier indicatif après un premier échange.'],
  ['Puis-je créer une entreprise si je découvre les démarches administratives ?', 'Oui. Nous pouvons vous expliquer les étapes, vous aider à réunir les pièces et coordonner les démarches liées à votre projet.'],
  ['Les frais de notaire et du Registre du commerce sont-ils compris ?', 'Les frais externes sont précisés dans le devis. Leur montant dépend notamment de la forme juridique et de votre dossier.'],
  ['Pouvez-vous également gérer la comptabilité après la création ?', 'Oui. Selon le mandat convenu, le cabinet peut vous accompagner dans le suivi comptable, fiscal et administratif de votre activité.'],
  ['Puis-je consulter les tarifs dans une autre devise ?', 'Le sélecteur affiche une conversion indicative des prix de référence en CHF vers l’EUR ou l’USD. Le devis confirme les honoraires définitifs.'],
];

const currencies = [
  ['CHF', 'Franc suisse'], ['EUR', 'Euro'], ['USD', 'Dollar américain'],
];

const exchangeDate = new Intl.DateTimeFormat('fr-CH', {
  dateStyle: 'long', timeZone: 'UTC',
}).format(new Date(exchangeRates.date));

const renderList = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
const renderBenefits = (items) => items.map(([title, text]) => `<article><h3>${title}</h3><p>${text}</p></article>`).join('');

const renderOffer = (offer) => `
  <article class="pf-creation-offer${offer.id === 'sarl' ? ' pf-creation-offer--featured' : ''}${offer.chf === null ? ' pf-creation-offer--custom' : ''}">
    <div class="pf-creation-offer__intro">
      <p class="pf-creation-offer__profile">${offer.profile}</p>
      <h3>${offer.name}</h3>
      ${offer.chf === null ? '<p class="pf-creation-offer__price"><strong>Sur devis</strong></p>' : `
        <p class="pf-creation-offer__price"><span>Dès</span> <strong data-price="${offer.id}">${formatOfferPrice(offer.chf, 'CHF')}</strong></p>
        <p class="pf-creation-offer__reference" data-price-reference hidden><span>Référence</span> : ${formatOfferPrice(offer.chf, 'CHF')}</p>`}
      <p>${offer.description}</p>
    </div>
    <div class="pf-creation-offer__details">
      ${renderList(offer.items.slice(0, 3))}
      <details class="pf-creation-details">
        <summary>Voir les détails <span aria-hidden="true"></span></summary>
        ${renderList(offer.items.slice(3))}
      </details>
      <small>${offer.chf === null ? 'Prestations à définir. Frais externes précisés dans le devis.' : 'Honoraires indicatifs. Frais externes et capital à prévoir séparément, selon le devis.'}</small>
    </div>
    <a class="btn pf-button ${offer.id === 'sarl' ? 'pf-button--primary' : 'pf-creation-outline'}" href="#demande-devis" data-choose-offer="${offer.id}" aria-label="${offer.chf === null ? 'Demander un devis sur mesure' : 'Choisir l’offre ' + offer.name}">${offer.chf === null ? 'Demander un devis' : 'Choisir cette offre'}</a>
  </article>
`;

export const renderCreationPage = (contactPageUrl, { accountingPageUrl, taxPageUrl, salaryPageUrl }) => `
  <main class="pf-creation">
    <section class="pf-creation-hero" aria-labelledby="pf-creation-title">
      <div class="container pf-container pf-creation-split">
        <div>
          <p class="pf-eyebrow"><span></span> Création d’entreprise</p>
          <h1 id="pf-creation-title">Donnez vie à votre projet entrepreneurial en Suisse</h1>
          <p class="pf-creation-lead">De la première idée à l’inscription de votre entreprise, nous vous accompagnons dans les démarches essentielles pour créer votre activité sur des bases solides. Bénéficiez de conseils adaptés à votre situation et d’un suivi à chaque étape.</p>
          <ul class="pf-creation-hero__points"><li>Un accompagnement personnalisé</li><li>Des démarches structurées</li><li>Des solutions adaptées à votre projet</li></ul>
          <div class="pf-creation-actions">
            <a class="btn pf-button pf-button--primary" href="#demande-devis">Créer mon entreprise</a>
            <a class="pf-text-link" href="#tarifs-creation">Découvrir nos tarifs <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure class="pf-creation-photo"><img src="${heroPhoto}" alt="Deux professionnelles échangent sur un dossier lors d’un rendez-vous" width="740" height="493" fetchpriority="high" /></figure>
      </div>
    </section>

    <section class="pf-creation-section" aria-labelledby="pf-creation-start">
      <div class="container pf-container pf-creation-reveal">
        <div class="pf-creation-split pf-creation-intro">
          <h2 id="pf-creation-start">Créer une entreprise ne devrait pas être un parcours compliqué</h2>
          <div>
            <p>Choisir la structure, réunir les pièces, organiser le capital et accomplir les formalités sont des décisions qui influencent la gestion de votre future entreprise.</p>
            <p>Nous vous aidons à mesurer les conséquences administratives, financières et fiscales de vos choix. Vous avancez avec un plan clair, gagnez du temps et pouvez vous concentrer sur le développement de votre activité.</p>
          </div>
        </div>
        <div class="pf-creation-rule-grid pf-creation-rule-grid--three">${renderBenefits(benefits)}</div>
      </div>
    </section>

    <section class="pf-creation-section pf-creation-ivory" aria-labelledby="pf-creation-services">
      <div class="container pf-container pf-creation-reveal">
        <div class="pf-creation-heading"><h2 id="pf-creation-services">Un accompagnement complet, de votre idée à votre lancement</h2></div>
        <div class="pf-creation-rule-grid pf-creation-rule-grid--three pf-creation-services">
          ${services.map(([icon, title, items]) => `<article>
            <img src="${icon}" width="32" height="32" alt="" loading="lazy" />
            <h3>${title}</h3>${renderList(items)}
          </article>`).join('')}
        </div>
        <p class="pf-creation-note">Le devis précise le périmètre de chaque mandat. Le suivi après création peut faire l’objet d’une prestation distincte. Les actes authentiques relèvent du notaire, et la caisse de compensation décide de la reconnaissance du statut d’indépendant.</p>
      </div>
    </section>

    <section class="pf-creation-section" aria-labelledby="pf-creation-legal">
      <div class="container pf-container pf-creation-reveal">
        <div class="pf-creation-heading">
          <h2 id="pf-creation-legal">Quelle forme juridique choisir pour votre entreprise ?</h2>
          <p>La forme juridique influence le capital nécessaire, la responsabilité des fondateurs, la fiscalité et les obligations administratives. Le choix dépend de votre activité, de votre situation et de vos ambitions.</p>
        </div>
        <div class="pf-creation-legal-grid">
          ${companyTypes.map(({ title, short, capital, facts }) => `<article>
            <h3>${title}${short ? ' (' + short + ')' : ''}</h3>
            <p>Capital minimum <strong>${capital}</strong></p>
            ${renderList(facts)}
          </article>`).join('')}
        </div>
        <div class="pf-creation-actions">
          <a class="btn pf-button pf-button--primary" href="#demande-devis">Être conseillé sur le choix de ma structure</a>
          <a class="pf-text-link" href="https://www.kmu.admin.ch/fr/forme-juridique-selectionner-la-bonne-forme-juridique">Comparer les formes juridiques sur le Portail PME <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>

    <section id="tarifs-creation" class="pf-creation-section pf-creation-pricing pf-creation-ivory" aria-labelledby="pf-creation-pricing">
      <div class="container pf-container">
        <div class="pf-creation-pricing__header">
          <div class="pf-creation-heading">
            <h2 id="pf-creation-pricing">Des offres transparentes pour concrétiser votre projet</h2>
            <p>De l’activité indépendante à la constitution d’une société, comparez le périmètre de chaque formule et échangez avec nous sur les besoins de votre projet.</p>
          </div>
          <fieldset class="pf-creation-currencies">
            <legend>Devise d’affichage</legend>
            <div>${currencies.map(([code, name]) => `<label><input type="radio" name="creation-currency" value="${code}" aria-label="${code} – ${name}"${code === 'CHF' ? ' checked' : ''} /><span>${code}</span></label>`).join('')}</div>
          </fieldset>
        </div>
        ${tariffsConfirmed ? '' : '<p class="pf-creation-pricing__draft">Tarifs et périmètres proposés à titre de maquette, à valider par le cabinet avant publication.</p>'}
        <p id="pf-creation-currency-status" class="visually-hidden" role="status"></p>
        <div class="pf-creation-offers">${offers.map(renderOffer).join('')}</div>
        <div class="pf-creation-pricing__notes">
          <p><strong>Honoraires et frais externes.</strong> Les tarifs sont des honoraires indicatifs d’accompagnement. Les frais de notaire, du Registre du commerce, les frais bancaires, le capital social ou le capital-actions et les autres frais administratifs ou prestations de tiers ne sont pas automatiquement compris. Le montant final dépend du dossier et figure dans le devis personnalisé.</p>
          <p>Les montants en EUR et USD sont des conversions indicatives des tarifs de référence en CHF. Le montant définitif de la prestation et de la facturation est confirmé dans le devis.</p>
          <p>Taux de référence du <time datetime="${exchangeRates.date}">${exchangeDate}</time>. <a href="${exchangeRates.source}">Banque centrale européenne</a></p>
        </div>
      </div>
    </section>

    <section class="pf-creation-section" aria-labelledby="pf-creation-stages">
      <div class="container pf-container pf-creation-reveal">
        <div class="pf-creation-heading"><h2 id="pf-creation-stages">Votre entreprise, étape par étape</h2></div>
        <ol class="pf-creation-stages">
          ${stages.map(([title, text], index) => `<li><span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><div><h3>${title}</h3><p>${text}</p></div></li>`).join('')}
        </ol>
      </div>
    </section>

    <section class="pf-creation-section pf-creation-ivory" aria-labelledby="pf-creation-values">
      <div class="container pf-container pf-creation-split pf-creation-reveal">
        <figure class="pf-creation-photo pf-creation-values-photo"><img src="${planningPhoto}" alt="Examen de relevés et préparation d’un dossier à l’aide d’une calculatrice" width="740" height="493" loading="lazy" decoding="async" /></figure>
        <div>
          <h2 id="pf-creation-values">Un partenaire de confiance pour entreprendre en Suisse</h2>
          <p>Le choix de votre structure et l’organisation du démarrage préparent les prochaines étapes de votre activité. Chez Fiduciaire Pfister et Fiduciaire A – Z Solutions sàrl, nous privilégions les échanges directs et un accompagnement adapté à vos priorités.</p>
          <div class="pf-creation-rule-grid">${renderBenefits(values)}</div>
        </div>
      </div>
    </section>

    <section class="pf-creation-section" aria-labelledby="pf-creation-faq">
      <div class="container pf-container pf-creation-faq pf-creation-reveal">
        <h2 id="pf-creation-faq">Questions fréquentes</h2>
        <div>${questions.map(([question, answer]) => `<details class="pf-creation-details"><summary>${question}<span aria-hidden="true"></span></summary><p>${answer}</p></details>`).join('')}</div>
      </div>
    </section>

    <section id="demande-devis" class="pf-creation-section pf-creation-ivory" aria-labelledby="pf-creation-request">
      <div class="container pf-container pf-creation-form-layout">
        <div>
          <h2 id="pf-creation-request">Décrivez votre projet</h2>
          <p>Indiquez les premières informations sur votre activité. Vous pourrez vérifier et envoyer la demande depuis votre messagerie.</p>
        </div>
        <form class="pf-creation-form row g-3" id="pfCreationForm" aria-describedby="pf-creation-email-note">
          <div class="col-sm-6"><label class="form-label" for="pf-creation-name">Nom et prénom</label><input class="form-control" id="pf-creation-name" name="name" autocomplete="name" required maxlength="120" /></div>
          <div class="col-sm-6"><label class="form-label" for="pf-creation-email">Adresse e-mail</label><input class="form-control" type="email" id="pf-creation-email" name="email" autocomplete="email" required maxlength="254" /></div>
          <div class="col-sm-6"><label class="form-label" for="pf-creation-phone">Téléphone (facultatif)</label><input class="form-control" type="tel" id="pf-creation-phone" name="phone" autocomplete="tel" maxlength="35" /></div>
          <div class="col-sm-6"><label class="form-label" for="pf-creation-type">Forme juridique envisagée</label><select class="form-select" id="pf-creation-type" name="structure" required><option value="">Choisir</option><option value="individuelle">Entreprise individuelle</option><option value="sarl">Sàrl</option><option value="sa">SA</option><option value="sur-mesure">Autre / Je ne sais pas encore</option></select></div>
          <div class="col-sm-6"><label class="form-label" for="pf-creation-activity">Activité envisagée</label><input class="form-control" id="pf-creation-activity" name="activity" required maxlength="160" /></div>
          <div class="col-sm-6"><label class="form-label" for="pf-creation-canton">Canton d’implantation</label><input class="form-control" id="pf-creation-canton" name="canton" placeholder="Ex. Vaud ou à définir" required maxlength="45" /></div>
          <div class="col-12"><label class="form-label" for="pf-creation-message">Message complémentaire (facultatif)</label><textarea class="form-control" id="pf-creation-message" name="message" rows="4" maxlength="1000"></textarea></div>
          <div hidden><label for="pf-creation-website">Site web</label><input id="pf-creation-website" name="website" tabindex="-1" autocomplete="off" /></div>
          <div class="col-12">
            <p id="pf-creation-email-note">L’envoi se fait depuis votre application de messagerie.</p>
            <button type="submit" class="btn pf-button pf-button--primary">Préparer ma demande de devis</button>
            <p class="pf-creation-form__status" id="pf-creation-form-status" role="status"></p>
            <a id="pf-creation-email-link" class="pf-text-link" hidden>Ouvrir de nouveau le brouillon d’e-mail</a>
          </div>
        </form>
      </div>
    </section>

    <nav class="pf-creation-related" aria-label="Prestations complémentaires">
      <div class="container pf-container">
        <a class="pf-text-link" href="${accountingPageUrl}">Comptabilité <span aria-hidden="true">→</span></a>
        <a class="pf-text-link" href="${taxPageUrl}">Fiscalité <span aria-hidden="true">→</span></a>
        <a class="pf-text-link" href="${salaryPageUrl}">Salaires &amp; RH <span aria-hidden="true">→</span></a>
      </div>
    </nav>

    <section class="pf-creation-section pf-creation-cta" aria-labelledby="pf-creation-final">
      <div class="container pf-container pf-creation-split">
        <div>
          <h2 id="pf-creation-final">Votre projet commence aujourd’hui. Construisons-le ensemble.</h2>
          <p>Présentez-nous votre projet. Nous échangerons sur vos besoins et vous orienterons vers les démarches et la formule d’accompagnement les mieux adaptées.</p>
        </div>
        <div class="pf-creation-actions">
          <a class="btn pf-button pf-button--light" href="#demande-devis">Parler de mon projet</a>
          <a class="btn pf-button pf-creation-outline" href="${contactPageUrl}">Nous contacter</a>
        </div>
      </div>
    </section>
  </main>
`;

export function setupCreationPage(translate) {
  const page = document.querySelector('.pf-creation');
  const form = page.querySelector('#pfCreationForm');
  const status = form.querySelector('#pf-creation-form-status');
  const emailLink = form.querySelector('#pf-creation-email-link');
  const structure = form.elements.namedItem('structure');
  const currencyStatus = page.querySelector('#pf-creation-currency-status');
  const prices = page.querySelectorAll('[data-price]');
  const references = page.querySelectorAll('[data-price-reference]');
  let language = 'fr';
  let currency = 'CHF';
  let formMessage = '';
  let currencyAnnounced = false;

  function updateMessages() {
    if (currencyAnnounced) {
      const template = translate(language, currency === 'CHF'
        ? 'Tarifs de référence affichés en CHF.'
        : 'Conversions indicatives affichées en {currency}.');
      currencyStatus.textContent = template.replace(/\{[^{}]+\}/, currency);
    }
    status.textContent = formMessage ? translate(language, formMessage) : '';
  }

  document.addEventListener('pf:language-change', (event) => {
    language = event.detail.language;
    updateMessages();
  });

  page.querySelector('.pf-creation-currencies').addEventListener('change', (event) => {
    currency = event.target.value;
    prices.forEach((price) => {
      const offer = offers.find(({ id }) => id === price.dataset.price);
      price.textContent = formatOfferPrice(offer.chf, currency);
    });
    references.forEach((reference) => { reference.hidden = currency === 'CHF'; });
    currencyAnnounced = true;
    updateMessages();
  });

  page.querySelectorAll('[data-choose-offer]').forEach((link) => {
    link.addEventListener('click', () => {
      structure.value = link.dataset.chooseOffer;
      form.elements.namedItem('name').focus({ preventScroll: true });
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    if (fields.get('website')) return;
    const get = (key) => String(fields.get(key) ?? '').trim();
    const blanks = ['name', 'activity', 'canton'].filter((key) => !get(key));
    if (blanks.length) {
      form.elements.namedItem(blanks[0]).focus();
      formMessage = 'Complétez les champs obligatoires.';
      updateMessages();
      return;
    }
    const offer = offers.find(({ id }) => id === get('structure'));
    const subject = `Demande de devis – ${offer.name}`;
    const body = [
      'Bonjour,', '', 'Je souhaite échanger au sujet de mon projet de création d’entreprise.', '',
      `Nom et prénom : ${get('name')}`, `Adresse e-mail : ${get('email')}`,
      ...(get('phone') ? [`Téléphone : ${get('phone')}`] : []),
      `Forme juridique envisagée : ${offer.name}`,
      `Activité : ${get('activity')}`, `Canton : ${get('canton')}`,
      ...(get('message') ? ['', get('message')] : []),
    ].join('\n');
    const mailto = `mailto:info@fiduciairepfister.ch?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    emailLink.href = mailto;
    emailLink.hidden = false;
    formMessage = 'Brouillon préparé. Vérifiez le message et envoyez-le depuis votre messagerie.';
    updateMessages();
    window.location.href = mailto;
  });
}
