import siteData from '../site-data.json';
export { default as locales } from './creation-entreprise-locales.json' with { type: 'json' };
import heroPhoto from '../assets/parle.jpeg';
import planningPhoto from '../assets/gestion-analyse.webp';
import structureIcon from '../assets/salaires-rh/icons/conseils-rh.svg';
import documentsIcon from '../assets/salaires-rh/icons/documents.svg';
import complianceIcon from '../assets/salaires-rh/icons/conformite.svg';
import financeIcon from '../assets/salaires-rh/icons/gestion-salaires.svg';
import insuranceIcon from '../assets/salaires-rh/icons/assurances-sociales.svg';
import followupIcon from '../assets/salaires-rh/icons/absences.svg';
import { exchangeRates, tariffsConfirmed, offers, formatOfferPrice } from './creation-offres.js';
import './styles/creation-entreprise.scss';

const benefits = [
  ['Choisir la bonne structure', 'Nous comparons avec vous les formes juridiques selon votre activité, vos objectifs, vos associés et votre situation.'],
  ['Simplifier les démarches', 'Votre interlocuteur prépare le dossier avec vous et coordonne les principales formalités de constitution.'],
  ['Préparer l’avenir', 'Anticipez les besoins comptables, fiscaux, administratifs et sociaux de votre future entreprise.'],
];

const services = [
  [structureIcon, 'Conseil et choix de la forme juridique', ['Analyse de votre projet et de votre activité', 'Présentation des formes juridiques, de leurs avantages et de leurs contraintes', 'Orientation selon vos objectifs']],
  [documentsIcon, 'Préparation du dossier de constitution', ['Accompagnement dans le choix de la raison sociale', 'Collecte des informations et préparation ou coordination des documents selon le mandat', 'Coordination avec les interlocuteurs concernés']],
  [complianceIcon, 'Formalités administratives', ['Préparation du dossier pour le Registre du commerce', 'Coordination avec le notaire lorsqu’il doit intervenir', 'Suivi des formalités et accompagnement jusqu’à l’inscription selon le mandat']],
  [financeIcon, 'Capital et démarches bancaires', ['Présentation des exigences de capital', 'Accompagnement dans les démarches liées au compte de consignation', 'Coordination des étapes de libération du capital']],
  [insuranceIcon, 'Mise en place administrative et fiscale', ['Orientation sur l’assujettissement à la TVA', 'Informations sur les assurances sociales et les obligations administratives et fiscales', 'Nous vous indiquons comment organiser les premières étapes de votre gestion.']],
  [followupIcon, 'Accompagnement après la création', ['Mise en place de la comptabilité et du suivi administratif', 'Accompagnement en salaires et gestion RH', 'Suivi comptable et fiscal selon vos besoins']],
];

const companyTypes = [
  { title: 'Entreprise individuelle', capital: 'Aucun', facts: ['Un seul propriétaire et des formalités de constitution simples.', 'L’entrepreneur engage sa responsabilité personnelle.', 'Inscription au Registre du commerce lorsque les conditions légales sont remplies, notamment selon le seuil de chiffre d’affaires applicable.'] },
  { title: 'Société à responsabilité limitée', short: 'Sàrl', capital: 'CHF 20’000', facts: ['Un ou plusieurs associés.', 'Capital social entièrement libéré à la constitution.', 'Responsabilité en principe limitée au patrimoine de la société.', 'Acte authentique et inscription au Registre du commerce.'] },
  { title: 'Société anonyme', short: 'SA', capital: 'CHF 100’000', facts: ['Un ou plusieurs actionnaires.', 'Au moins CHF 50’000 libérés à la constitution, avec au moins 20 % de la valeur nominale de chaque action.', 'Structure par actions.', 'Acte authentique et inscription au Registre du commerce.'] },
];

const stages = [
  ['Échange et analyse du projet', 'Nous examinons votre activité, vos objectifs et vos besoins pour vous orienter vers la structure adaptée.'],
  ['Préparation du dossier', 'Nous rassemblons les informations nécessaires, préparons les documents et coordonnons les démarches convenues.'],
  ['Constitution et formalités', 'Nous coordonnons avec vous les démarches de constitution, les formalités notariales nécessaires et l’inscription au Registre du commerce.'],
  ['Démarrage de votre activité', 'Après la constitution, nous organisons avec vous le suivi comptable, fiscal et administratif si cette prestation est prévue dans le mandat.'],
];

const values = [
  ['Conseil personnalisé', 'Des recommandations adaptées à votre projet et à votre situation.'],
  ['Accompagnement structuré', 'Une vision claire des démarches et des prochaines étapes.'],
  ['Transparence', 'Des prestations et des frais précisés dans votre devis.'],
  ['Continuité', 'Un suivi comptable, fiscal et administratif possible après la création.'],
];

const questions = Object.values(siteData.faq)
  .filter(item => item.pageFaq && item.service === 'creation')
  .map(({ question, answer }) => [question, answer]);

const liquidationPaths = [
  ['Entreprise individuelle ou société en nom collectif', 'Nous vous aidons à organiser la cessation d’activité, la radiation du Registre du commerce lorsqu’elle est requise et les démarches administratives, sociales et fiscales liées à votre situation.'],
  ['Sàrl ou SA', 'La dissolution est décidée par les associés ou actionnaires et constatée par acte authentique. Un ou plusieurs liquidateurs sont désignés, puis la dissolution est inscrite au Registre du commerce.'],
];

const liquidationStages = [
  ['Décision de dissolution et nomination du liquidateur', 'Nous préparons les éléments et coordonnons l’intervention du notaire pour l’acte authentique, selon le mandat.'],
  ['Inscription de la dissolution', 'Le liquidateur organise la réquisition au Registre du commerce et la publication de l’appel aux créanciers dans la FOSC.'],
  ['Opérations de liquidation', 'Les créances, actifs, dettes et engagements sont recensés, réalisés ou réglés. La comptabilité et les obligations fiscales se poursuivent pendant la procédure.'],
  ['Clôture et radiation', 'Après l’achèvement de la liquidation, les comptes finaux sont établis, le solde disponible est réparti s’il y a lieu, puis la radiation est demandée.'],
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
  <article class="pf-creation-offer${offer.chf === null ? ' pf-creation-offer--custom' : ''}">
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
    <a class="btn pf-button ${offer.id === 'sarl' ? 'pf-button--primary' : 'pf-creation-outline'}" href="#demande-devis" data-choose-service="creation" data-choose-offer="${offer.id}" aria-label="${offer.chf === null ? 'Demander un devis sur mesure' : 'Choisir l’offre ' + offer.name}">${offer.chf === null ? 'Demander un devis' : 'Choisir cette offre'}</a>
  </article>
`;

export const renderCreationPage = (contactPageUrl, { accountingPageUrl, taxPageUrl, salaryPageUrl, avsGuideUrl }) => `
  <main class="pf-creation">
    <section class="pf-creation-hero" aria-labelledby="pf-creation-title">
      <div class="container pf-container pf-creation-split">
        <div>
          <p class="pf-eyebrow"><span></span> Création d’entreprise</p>
          <h1 id="pf-creation-title">Créer ou liquider une entreprise en Suisse</h1>
          <p class="pf-creation-lead">Nous vous accompagnons de la préparation de votre projet à la création ou à la fermeture de votre entreprise. Nous clarifions les démarches et coordonnons les interlocuteurs selon le mandat convenu.</p>
          <ul class="pf-creation-hero__points"><li>Un accompagnement personnalisé</li><li>Des démarches structurées</li><li>Des solutions adaptées à votre projet</li></ul>
          <div class="pf-creation-actions">
            <a class="btn pf-button pf-button--primary" href="#demande-devis">Créer mon entreprise</a>
            <a class="pf-text-link" href="#tarifs-creation">Découvrir nos tarifs <span aria-hidden="true">↓</span></a>
            <a class="pf-text-link" href="#liquidation">Découvrir l’accompagnement à la liquidation <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure class="pf-creation-photo"><img src="${heroPhoto}" alt="Deux personnes discutent devant une baie vitrée" width="1376" height="768" fetchpriority="high" /></figure>
      </div>
    </section>

    <section class="pf-creation-section" aria-labelledby="pf-creation-start">
      <div class="container pf-container pf-creation-reveal">
        <div class="pf-creation-split pf-creation-intro">
          <h2 id="pf-creation-start">Les choix à faire avant de créer votre entreprise</h2>
          <div>
            <p>Choisir la structure, réunir les pièces, organiser le capital et accomplir les formalités sont des décisions qui influencent la gestion de votre future entreprise.</p>
            <p>Nous vous expliquons les conséquences administratives, financières et fiscales de vos choix. Vous avancez avec un plan clair et gagnez du temps pour développer votre activité.</p>
          </div>
        </div>
        <div class="pf-creation-rule-grid pf-creation-rule-grid--three">${renderBenefits(benefits)}</div>
      </div>
    </section>

    <section class="pf-creation-section pf-creation-ivory" aria-labelledby="pf-creation-services">
      <div class="container pf-container pf-creation-reveal">
        <div class="pf-creation-heading"><h2 id="pf-creation-services">Du choix de la structure aux formalités de constitution</h2></div>
        <div class="pf-creation-rule-grid pf-creation-rule-grid--three pf-creation-services">
          ${services.map(([icon, title, items]) => `<article>
            <img src="${icon}" width="32" height="32" alt="" loading="lazy" />
            <h3>${title}</h3>${renderList(items)}
          </article>`).join('')}
        </div>
        <p class="pf-creation-note">Le devis précise le périmètre de chaque mandat. Le suivi après création peut faire l’objet d’une prestation distincte. Les actes authentiques relèvent du notaire, et la caisse de compensation décide de la reconnaissance du statut d’indépendant.</p>
        <a class="pf-text-link" href="${avsGuideUrl}">Guide de l’affiliation AVS des indépendants</a>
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
            <p>Comparez les prestations prévues dans chaque formule, du lancement d’une activité indépendante à la constitution d’une société. Nous faisons le point avec vous sur les démarches propres à votre projet.</p>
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

    <section id="liquidation" class="pf-creation-section pf-creation-ivory pf-creation-liquidation" aria-labelledby="pf-creation-liquidation-title">
      <div class="container pf-container pf-creation-reveal">
        <div class="pf-creation-heading">
          <h2 id="pf-creation-liquidation-title">Fermer votre entreprise avec un accompagnement clair</h2>
          <p>Les démarches dépendent de la forme juridique. Pour une entreprise individuelle ou une société en nom collectif, la fermeture repose principalement sur la cessation de l’activité et les radiations nécessaires. Pour une Sàrl ou une SA, la dissolution et la liquidation suivent une procédure formelle.</p>
        </div>
        <div class="pf-creation-rule-grid pf-creation-liquidation__paths">${renderBenefits(liquidationPaths)}</div>
        <div class="pf-creation-liquidation__steps">
          <h3>Étapes habituelles pour une Sàrl ou une SA</h3>
          <ol class="pf-creation-stages">${liquidationStages.map(([title, text], index) => `<li><span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><div><h3>${title}</h3><p>${text}</p></div></li>`).join('')}</ol>
        </div>
        <p class="pf-creation-note">Le délai et les frais varient selon la forme juridique, les actifs, les dettes, les engagements et les formalités du dossier. Pour une SA ou une Sàrl, la radiation intervient généralement après le délai légal d’un an lié à l’appel aux créanciers et lorsque la liquidation est achevée. Nous confirmons le périmètre et les honoraires dans un devis. En cas de surendettement ou de faillite, la procédure est différente.</p>
        <div class="pf-creation-actions">
          <a class="btn pf-button pf-button--primary" href="#demande-devis" data-choose-service="liquidation">Demander un devis pour une liquidation</a>
        </div>
      </div>
    </section>

    <section class="pf-creation-section pf-creation-ivory" aria-labelledby="pf-creation-values">
      <div class="container pf-container pf-creation-split pf-creation-reveal">
        <figure class="pf-creation-photo pf-creation-values-photo"><img src="${planningPhoto}" alt="Des graphiques financiers imprimés à côté d’un ordinateur portable" width="880" height="880" loading="lazy" decoding="async" /></figure>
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
          <div class="col-sm-6"><label class="form-label" for="pf-creation-service">Type de mandat</label><select class="form-select" id="pf-creation-service" name="service" required><option value="">Choisir</option><option value="creation">Créer une entreprise</option><option value="liquidation">Liquider ou fermer une entreprise</option></select></div>
          <div class="col-sm-6"><label class="form-label" for="pf-creation-type">Forme juridique ou type d’entreprise</label><select class="form-select" id="pf-creation-type" name="structure" required><option value="">Choisir</option><option value="individuelle">Entreprise individuelle</option><option value="snc">Société en nom collectif</option><option value="sarl">Sàrl</option><option value="sa">SA</option><option value="sur-mesure">Autre / à préciser</option></select></div>
          <div class="col-sm-6"><label class="form-label" for="pf-creation-company">Nom de l’entreprise / société (facultatif)</label><input class="form-control" id="pf-creation-company" name="company" maxlength="160" /></div>
          <div class="col-sm-6"><label class="form-label" for="pf-creation-activity">Activité envisagée ou exercée</label><input class="form-control" id="pf-creation-activity" name="activity" required maxlength="160" /></div>
          <div class="col-sm-6"><label class="form-label" for="pf-creation-canton">Canton d’implantation ou du siège</label><select class="form-select" id="pf-creation-canton" name="canton" required></select></div>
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
          <p>Présentez-nous votre projet. Nous examinons vos besoins et vous indiquons les démarches et les prestations adaptées.</p>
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
  const service = form.elements.namedItem('service');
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

  page.querySelectorAll('[data-choose-service]').forEach((link) => {
    link.addEventListener('click', () => {
      service.value = link.dataset.chooseService;
      if (link.dataset.chooseOffer) structure.value = link.dataset.chooseOffer;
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
    const text = value => translate(language, value);
    const isLiquidation = get('service') === 'liquidation';
    const mandate = isLiquidation ? text('Liquidation d’entreprise') : form.elements.structure.selectedOptions[0].textContent;
    const subject = text('Demande de devis') + ' – ' + mandate;
    const body = [
      text('Bonjour,'), '', text(isLiquidation ? 'Je souhaite échanger au sujet de la liquidation de mon entreprise.' : 'Je souhaite échanger au sujet de mon projet de création d’entreprise.'), '',
      text('Nom et prénom') + ' : ' + get('name'), text('Adresse e-mail') + ' : ' + get('email'),
      ...(get('phone') ? [text('Téléphone') + ' : ' + get('phone')] : []),
      text('Type de mandat') + ' : ' + form.elements.service.selectedOptions[0].textContent,
      text('Forme juridique ou type d’entreprise') + ' : ' + form.elements.structure.selectedOptions[0].textContent,
      ...(get('company') ? [text('Nom de l’entreprise / société') + ' : ' + get('company')] : []),
      text('Activité') + ' : ' + get('activity'), text('Canton') + ' : ' + form.elements.canton.selectedOptions[0].textContent,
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
