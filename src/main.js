import siteData from '../site-data.json';
import navbarLogo from '../assets/logo_bg_blanc.png';
import heroTeamPhoto from '../assets/img_heros.jpeg';
import trustPhoto from '../assets/echec.jpg';
import contactPhoto from '../assets/2patron.jpeg';
import testimonialPhoto from '../assets/temoignage/img_section_temoignage.jpg';
import salaryPhoto from '../assets/img_salaire.jpg';
import accountingPhoto from '../assets/img_comptabilité.jpg';
import taxPhoto from '../assets/fiscalite/conseil.jpg';
import legalPhoto from '../assets/img_droit_des_affaires.jpeg';
import auditPhoto from '../assets/fiscalite/analyse.jpg';
import billingPhoto from '../assets/img_facturation.jpg';
import controlsPhoto from '../assets/gestion-analyse.webp';
import bexioLogo from '../assets/outils/img_bexio.png';
import cresusLogo from '../assets/outils/img_cresus.jpg';
import odooLogo from '../assets/outils/img_odoo.png';
import swissSalaryDocsLogo from '../assets/outils/img_suisse_doc.png';
import winbizLogo from '../assets/outils/img_winbiz.png';
import businessCentralLogo from '../assets/outils/bss_central.png';
import sebastienTestimonialPhoto from '../assets/temoignage/img_sebastien.jpg';
import carlosTestimonialPhoto from '../assets/temoignage/img_carlos.jpg';
import sophieTestimonialPhoto from '../assets/temoignage/img_sophie.jpg';
import './styles/main.scss';
import { renderSalaryPage } from './salaires-rh.js';
import { setupCantonSelect } from './canton-select.js';
import { setupLanguageSwitcher } from './language-switcher.js';
import { setupContactWidget } from './contact-widget.js';
import './styles/chatbot.scss';
import { newsletterMarkup, setupPrivacyFeatures } from './privacy-features.js';
import { createServiceTranslator } from './service-language.js';

const siteBase = import.meta.env.BASE_URL;
const isContactPage = /\/contact\/?$/.test(window.location.pathname);
const isSalaryPage = /\/salaires-rh(?:\.html)?\/?$/.test(window.location.pathname);
const isTaxPage = document.body.dataset.page === 'fiscalite';
const isTaxReturnPage = document.body.dataset.page === 'declaration-impot';
const isAccountingPage = document.body.dataset.page === 'comptabilite';
const isAuditPage = document.body.dataset.page === 'audit';
const isCreationPage = document.body.dataset.page === 'creation-entreprise';
const isDomiciliationPage = document.body.dataset.page === 'domiciliation';
const isAboutPage = document.body.dataset.page === 'a-propos';
const isGestionPage = document.body.dataset.page === 'gestion';
const isMarketingPage = document.body.dataset.page === 'marketing';
const isBlogPage = document.body.dataset.page === 'blog';
const isBlogArticle = document.body.dataset.page === 'blog-independant-avs';
const isStaticPage = isDomiciliationPage || isAboutPage || isGestionPage || isMarketingPage
  || isBlogPage || isBlogArticle || document.body.dataset.page === 'politique-de-confidentialite';
const isServicePage = isSalaryPage || isTaxPage || isTaxReturnPage || isAccountingPage || isAuditPage;
const contactPageUrl = `${siteBase}contact/`;
const homepageOffices = ['Lausanne', 'Crissier', 'Genève']
  .map(city => siteData.offices.find(office => office.city === city))
  .filter(Boolean);
const emphasizePresenceLead = (copy) => {
  const colonIndex = copy.indexOf(':');
  return colonIndex < 0 ? copy : `<strong>${copy.slice(0, colonIndex + 1)}</strong>${copy.slice(colonIndex + 1)}`;
};
const salaryPageUrl = `${siteBase}salaires-rh.html`;
const taxPageUrl = `${siteBase}fiscalite/`;
const taxReturnPageUrl = `${siteBase}declaration-impot/`;
const accountingPageUrl = `${siteBase}comptabilite/`;
const auditPageUrl = `${siteBase}audit/`;
const creationPageUrl = `${siteBase}creation-entreprise/`;
let translateServicePage;

const facebookLinkMarkup = `
  <a class="pf-facebook-link" href="https://share.google/hjp2CLOCj6ywocZeA" target="_blank" rel="noopener noreferrer">
    <svg width="20" height="20" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="8" fill="#fff" />
      <path fill="#0866ff" d="M16 8.049c0-4.446-3.582-8.05-8-8.05S0 3.603 0 8.05c0 4.017 2.925 7.347 6.75 7.951v-5.625H4.719V8.05H6.75V6.275c0-2.017 1.194-3.131 3.022-3.131.875 0 1.791.157 1.791.157V5.28h-1.01c-.994 0-1.303.62-1.303 1.257v1.51h2.219l-.355 2.326H9.25V16c3.825-.604 6.75-3.934 6.75-7.951" />
    </svg>
    <span>Facebook</span>
  </a>`;

const iconPaths = {
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  phone: '<path d="M7 3H5a2 2 0 0 0-2 2c0 8.84 7.16 16 16 16a2 2 0 0 0 2-2v-2l-5-2-2 3a14 14 0 0 1-8-8l3-2-2-5Z"/>',
  calculator: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M8 7h8M8 11h2m4 0h2M8 15h2m4 0h2M8 18h2m4 0h2"/>',
  chart: '<path d="M4 19V5M4 19h16M8 15l3-4 3 2 5-7"/><path d="M16 6h3v3"/>',
  document: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v6h5M10 13h6M10 17h6"/>',
  people: '<path d="M16 20v-1.5a4.5 4.5 0 0 0-4.5-4.5h-3A4.5 4.5 0 0 0 4 18.5V20"/><circle cx="10" cy="7" r="4"/><path d="M16 4.2a4 4 0 0 1 0 7.6M17 14h1a4 4 0 0 1 4 4v2"/>',
};

const icon = (name) => `
  <svg class="pf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    ${iconPaths[name]}
  </svg>
`;

const welcomeNavItem = { label: 'Bienvenue', href: siteBase, current: !isContactPage && !isServicePage && !isCreationPage && !isStaticPage, i18nKey: 'nav.welcome' };
const accountingNavItem = { label: 'Comptabilité', href: accountingPageUrl, current: isAccountingPage, i18nKey: 'nav.accounting' };
const taxNavItem = { label: 'Fiscalité', href: taxPageUrl, current: isTaxPage, i18nKey: 'nav.tax' };
const taxReturnNavItem = { label: "Déclaration d'impôt", href: taxReturnPageUrl, current: isTaxReturnPage, i18nKey: 'nav.taxReturn' };
const payrollNavItem = { label: 'Salaires RH', href: salaryPageUrl, current: isSalaryPage, i18nKey: 'nav.payroll' };
const auditNavItem = { label: 'Audit', href: auditPageUrl, current: isAuditPage, i18nKey: 'nav.audit' };
const domiciliationNavItem = { label: 'Domiciliation', href: `${siteBase}${siteData.pages.domiciliation.file}`, current: isDomiciliationPage };
const managementNavItem = { label: 'Gestion', href: `${siteBase}${siteData.pages.gestion.file}`, current: isGestionPage };
const marketingNavItem = { label: 'Marketing', href: `${siteBase}${siteData.pages.marketing.file}`, current: isMarketingPage };
const creationNavItem = { label: 'Création et Modification', href: creationPageUrl, current: isCreationPage, i18nKey: 'nav.formation' };
const blogNavItem = { label: 'Blog', href: `${siteBase}${siteData.pages.blog.file}`, current: isBlogPage || isBlogArticle, currentType: isBlogArticle ? 'location' : 'page', i18nKey: 'nav.blog' };
const europeNavItem = { label: 'Vendre en Europe', href: `${blogNavItem.href}#${siteData.pages.blog.europeGuide.fragment}`, i18nKey: 'nav.sellInEurope' };
const avsGuideUrl = `${siteBase}${siteData.pages.blogIndependantAvs.file}`;
const aboutNavItem = { label: 'À propos de nous', href: `${siteBase}a-propos/`, current: isAboutPage, i18nKey: 'nav.about' };
const contactNavItem = { label: 'Contact', href: contactPageUrl, current: isContactPage, i18nKey: 'nav.contact' };
const portalNavItem = { label: 'Espace client', href: `${siteBase}portail/` };
const offersNavItem = { label: 'Nos offres', href: `${siteBase}#expertises`, id: 'offres', i18nKey: 'nav.offers' };
const accountingPages = [accountingNavItem, taxNavItem, auditNavItem, domiciliationNavItem, managementNavItem];
const navigationItems = [
  welcomeNavItem,
  creationNavItem,
  { ...payrollNavItem, label: 'Salaire' },
  { ...accountingNavItem, id: 'comptabilite', children: accountingPages, current: accountingPages.some(item => item.current) },
  { ...taxReturnNavItem, label: 'Déclaration d’impôt' },
  { label: 'Partenariat', id: 'cabinet', href: aboutNavItem.href, children: [marketingNavItem, blogNavItem], current: isAboutPage || marketingNavItem.current || blogNavItem.current },
  contactNavItem,
  portalNavItem,
];
const footerNavigationItems = [
  welcomeNavItem,
  creationNavItem,
  { ...offersNavItem, children: [accountingNavItem, taxNavItem, taxReturnNavItem, payrollNavItem, auditNavItem, domiciliationNavItem, managementNavItem] },
  aboutNavItem,
  marketingNavItem,
  contactNavItem,
  portalNavItem,
  blogNavItem,
  europeNavItem,
];

const currentPageAttribute = (item) => item.current ? ` aria-current="${item.currentType ?? 'page'}"` : '';
const footerI18nAttribute = (item) => item.i18nKey ? ` data-salary-i18n="${item.i18nKey}"` : '';

const menuToggleMarkup = `
  <button class="navbar-toggler pf-menu-toggle" type="button"
    aria-controls="pfNavigation" aria-expanded="false" aria-label="Ouvrir le menu">
    <span class="pf-menu-toggle__icon" aria-hidden="true"><span></span><span></span><span></span></span>
  </button>`;

const navigationMarkup = navigationItems.map((item) => {
  if (!item.children) {
    return `<li class="nav-item"><a class="nav-link pf-nav-link${item.current ? ' active' : ''}" href="${item.href}"${currentPageAttribute(item)}>${item.label}</a></li>`;
  }

  const submenuId = `pf-submenu-${item.id}`;
  const children = item.children.map((child) => `
    <li><a href="${child.href}"${child.current ? ' aria-current="page"' : ''}>${child.label}</a></li>
  `).join('');

  return `
    <li class="nav-item pf-nav-item--has-submenu">
      <div class="pf-nav-parent">
        <a class="nav-link pf-nav-link${item.current ? ' active' : ''}" href="${item.href}">${item.label}</a>
        <button class="pf-submenu-toggle" type="button" aria-expanded="false"
          aria-haspopup="true" aria-controls="${submenuId}"
          aria-label="Afficher les pages ${item.label}">
          <span aria-hidden="true"></span>
        </button>
      </div>
      <ul class="pf-submenu" id="${submenuId}">${children}</ul>
    </li>
  `;
}).join('');

const footerNavigationMarkup = footerNavigationItems.map((item) => `
  <li class="pf-footer__nav-item${item.children ? ' pf-footer__nav-item--has-submenu' : ''}">
    <div class="pf-footer__nav-parent">
      <a href="${item.href}"${footerI18nAttribute(item)}${currentPageAttribute(item)}>${item.label}</a>
      ${item.children ? `<button class="pf-submenu-toggle pf-footer-submenu-toggle" type="button" aria-expanded="false" aria-controls="pf-footer-submenu-${item.id}" aria-label="Afficher les pages ${item.label}"><span aria-hidden="true"></span></button>` : ''}
    </div>
    ${item.children ? `<ul class="pf-footer__sublinks" id="pf-footer-submenu-${item.id}">${item.children.map((child) => `<li><a href="${child.href}"${footerI18nAttribute(child)}${child.current ? ' aria-current="page"' : ''}>${child.label}</a></li>`).join('')}</ul>` : ''}
  </li>
`).join('');
const footerOfficeLinksMarkup = homepageOffices.map((office) => `
  <li><address><a href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(office.address)}" target="_blank" rel="noreferrer">${office.displayAddress}</a></address></li>
`).join('');
const footerCoverageMarkup = `<p class="pf-footer__coverage">${emphasizePresenceLead(siteData.presence.collection)}</p>`;

const services = [
  {
    title: 'Salaires',
    image: salaryPhoto,
    text: 'Nous calculons les salaires, préparons les décomptes pour les assurances sociales et établissons les certificats de salaire.',
  },
  {
    title: 'Comptabilité',
    image: accountingPhoto,
    href: accountingPageUrl,
    linkLabel: 'Découvrir la comptabilité',
    text: 'Nous saisissons vos opérations et suivons les échéances et paiements fournisseurs. Nous contrôlons et clôturons vos comptes.',
  },
  {
    title: 'Fiscalité',
    image: taxPhoto,
    imageClass: 'pf-service-art--portrait',
    href: taxPageUrl,
    linkLabel: 'Découvrir la fiscalité',
    text: 'Nous préparons les déclarations des personnes physiques et morales ainsi que les décomptes de TVA. Nous traitons les réclamations et vous représentons auprès de l’administration fiscale selon le mandat.',
  },
  {
    title: 'Droit des affaires',
    image: legalPhoto,
    text: siteData.services.legal.description,
  },
  {
    title: 'Audit et comptabilité analytique',
    image: auditPhoto,
    href: auditPageUrl,
    linkLabel: 'Découvrir nos prestations d’audit',
    text: 'Nous analysons vos données financières et vous expliquons ce qui pèse sur vos résultats. Vous disposez de repères pour piloter votre entreprise.',
  },
  {
    title: 'Facturation & administration',
    image: billingPhoto,
    text: siteData.services.billing.description,
  },
  {
    title: 'Accompagnement & Sérénité lors de vos contrôles officiels',
    image: controlsPhoto,
    imageAlt: 'Des graphiques financiers imprimés à côté d’un ordinateur portable',
    href: `${accountingPageUrl}#controles-officiels`,
    linkLabel: 'Découvrir notre accompagnement',
    text: 'En cas de contrôle cantonal ou fédéral, nous préparons vos dossiers, vous représentons et défendons vos intérêts auprès des autorités compétentes.',
  },
];

const serviceArtwork = (service) => `
  <figure class="pf-service-art${service.imageClass ? ` ${service.imageClass}` : ''}">
    <img src="${service.image}" alt="${service.imageAlt ?? `Illustration du service ${service.title}`}" loading="lazy" />
  </figure>
`;

const serviceCards = services.map((service) => `
  <div class="col-md-6 col-lg-4">
    <article class="pf-expertise-card h-100">
      ${serviceArtwork(service)}
      <div class="pf-expertise-card__content">
        <h3>${service.title}</h3>
        <p>${service.text}</p>
        <a class="pf-text-link" href="${service.href || '#contact'}">${service.linkLabel || 'Parlons de ce service'}</a>
      </div>
    </article>
  </div>
`).join('');

const toolLogos = [
  { name: 'bexio', image: bexioLogo },
  { name: 'Crésus', image: cresusLogo },
  { name: 'Odoo', image: odooLogo },
  { name: 'SwissSalary Docs', image: swissSalaryDocsLogo },
  { name: 'Winbiz', image: winbizLogo },
  { name: 'Microsoft Dynamics 365 Business Central', image: businessCentralLogo },
];

const toolLogoGroup = (isDuplicate = false) => `
  <div class="pf-tools__group"${isDuplicate ? ' aria-hidden="true"' : ''}>
    ${toolLogos.map((logo) => `
      <img ${logo.image === swissSalaryDocsLogo ? 'class="pf-tools__swisssalary"' : ''} src="${logo.image}" alt="${isDuplicate ? '' : logo.name}" loading="lazy" />
    `).join('')}
  </div>
`;

const toolsCarouselMarkup = `
  <section class="pf-tools pf-section pf-tools--service" aria-label="Nos outils">
    <div class="container pf-container">
      <div class="pf-tools__marquee" role="region" aria-label="Logos des outils logiciels">
        <div class="pf-tools__track">
          ${toolLogoGroup()}
          ${toolLogoGroup(true)}
        </div>
      </div>
    </div>
  </section>
`;

const testimonials = [
  {
    quote: 'Ma paie gérée pour moins cher qu’un salarié à temps partiel. Enfin, je me concentre sur mon métier !',
    featured: true,
    body: [
      'Avant, le 28 du mois, c’était la course folle. Avec ma secrétaire, on souffrait : calculer les heures, les absences, déclarer les cas de maladie, les accidents, les allocations… sans parler des salaires et des cotisations sociales. Une journée entière de perdue chaque mois, avec le stress permanent de faire une erreur.',
      'Votre fiduciaire a été la solution à tous ces problèmes. Désormais, tout est géré avec une précision et une sérénité totale. Je retrouve du temps pour mon entreprise et mes clients.',
      'Pour toute question, j’ai une réponse rapide et claire, les questions urgentes sont résolues le jour même.',
      'Une écoute rare et une capacité à anticiper : Mon conseiller ne se contente pas de répondre il anticipe mes besoins et me guide dans mes décisions.',
    ],
    image: sebastienTestimonialPhoto,
    author: 'Sebastien',
  },
  {
    quote: 'La rencontre avec Fiduciaire Pfister a été une libération.',
    body: [
      'Pendant des années, j’ai géré ma compta moi-même avec ma femme. C’était une source de stress permanente : peur de me tromper, angoisse devant un courrier des impôts, paperasse qui s’accumulait… Je perdais un temps fou que je n’accordais pas à mon entreprise.',
      'On avait une fiduciaire, mais sans communication ni soutien.',
      'Dès le premier audit, ils ont identifié des optimisations que j’ignorais totalement. Leur approche est simple : ils parlent un langage clair, sans jargon incompréhensible.',
      'Aujourd’hui, je dors serein. Je reçois des rapports clairs et réguliers sur la santé de mon entreprise. Ma conseillère, Madame Pfister, est toujours réactive et, surtout, proactive : c’est elle qui me contacte pour me proposer des stratégies.',
    ],
    image: carlosTestimonialPhoto,
    author: 'Carlos',
    detail: 'Restaurateur',
  },
  {
    quote: 'Ils ont su se rendre indispensables, au-delà de la simple tenue des comptes.',
    body: [
      'Quand j’ai créé mon agence, ma passion, c’était le digital, pas la comptabilité. J’avais besoin de quelqu’un pour gérer l’administratif, mais surtout pour me guider dans mes décisions stratégiques.',
      'L’équipe de Fiduciaire Pfister a été incroyable. Ils ont su se rendre indispensables au-delà de la simple tenue des comptes. Ils m’ont aidée à construire mon business plan, à choisir le statut le plus adapté, et m’ont même orientée sur des décisions d’investissement.',
    ],
    image: sophieTestimonialPhoto,
    author: 'Sophie',
    detail: 'Fondatrice d’une agence digitale',
  },
];

const testimonialCards = testimonials.map((testimonial) => `
  <article class="pf-testimonial${testimonial.featured ? ' pf-testimonial--featured' : ''}">
    <blockquote>
      <p class="pf-testimonial__quote">${testimonial.quote}</p>
      ${testimonial.body ? `
        <details class="pf-testimonial__details">
          <summary>Lire le témoignage complet</summary>
          <div>${testimonial.body.map((paragraph) => `<p>${paragraph}</p>`).join('')}</div>
        </details>
      ` : ''}
    </blockquote>
    <footer>
      <img class="pf-testimonial__avatar" src="${testimonial.image}" alt="" loading="lazy" />
      <div class="pf-testimonial__person">
        <cite>${testimonial.author}</cite>
        ${testimonial.detail ? `<span>${testimonial.detail}</span>` : ''}
      </div>
    </footer>
  </article>
`).join('');

const appRoot = document.querySelector('#app');

if (isContactPage) {
  appRoot.innerHTML = `
    <header class="pf-header">
      <nav class="navbar navbar-expand-xl navbar-dark" aria-label="Navigation principale">
        <div class="container pf-container">
          <a class="pf-brand pf-brand--navbar" href="${siteBase}" aria-label="Fiduciaire Pfister, accueil">
            <img src="${navbarLogo}" alt="Fiduciaire Pfister" width="498" height="410" />
          </a>
          ${menuToggleMarkup}
          <div class="collapse navbar-collapse" id="pfNavigation">
            <ul class="navbar-nav ms-auto align-items-xl-center">${navigationMarkup}
              <li class="nav-item pf-language-item">
                <label class="visually-hidden" for="pfLanguage">Changer de langue</label>
                <select class="pf-language-select" id="pfLanguage" aria-label="Changer de langue">
                  <option value="fr">Français</option><option value="en">English</option><option value="de">Deutsch</option><option value="it">Italiano</option><option value="es">Español</option><option value="pt">Português</option><option value="ru">Русский</option>
                </select>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
    <main class="pf-contact-page">
      <section class="pf-contact-page__intro">
        <div class="container pf-container">
          <p class="pf-eyebrow pf-contact-page__eyebrow">À votre écoute</p>
          <h1 class="pf-contact-page__title">Parlons de votre situation</h1>
          <p class="pf-contact-page__lead">Présentez votre demande à notre équipe. Nous faisons le point sur vos besoins lors d’un premier entretien.</p>
        </div>
      </section>
      <section class="container pf-container pf-contact-page__content" aria-label="Formulaire et coordonnées de contact">
        <div class="row g-4 align-items-stretch">
          <div class="col-lg-7">
            <form class="pf-contact-form" id="pfContactForm">
              <div class="pf-contact-form__heading">
                <h2>Envoyez-nous un message</h2>
                <p>Les champs marqués d’un astérisque sont obligatoires.</p>
              </div>
              <div class="row g-3">
                <div class="col-md-6"><label for="contactName">Nom et prénom *</label><input id="contactName" name="name" autocomplete="name" required maxlength="120" /></div>
                <div class="col-md-6"><label for="contactEmail">Adresse e-mail *</label><input id="contactEmail" type="email" name="email" autocomplete="email" required maxlength="160" /></div>
                <div class="col-md-6"><label for="contactPhone">Téléphone</label><input id="contactPhone" type="tel" name="phone" autocomplete="tel" maxlength="40" /></div>
                <div class="col-md-6"><label for="contactService">Sujet de votre demande *</label>
                  <select id="contactService" name="service" required>
                    <option value="">Choisissez un sujet</option>
                    <option>Salaires</option><option>Comptabilité</option><option>Fiscalité</option>
                    <option>Droit des affaires</option><option>Audit et comptabilité analytique</option><option>Facturation et administration</option><option>Autre demande</option>
                    <option data-topic="affiliation-avs">Affiliation AVS des indépendants</option>
                    <option data-topic="tva-ecommerce">TVA e-commerce dans l’Union européenne</option>
                    <option data-topic="audit-acquisition">Audit d’acquisition – Nexus Marketing Digital</option>
                    <option data-topic="automatisation">Automatisation des tâches – Nexus Marketing Digital</option>
                    <option data-topic="collecte">Collecte de documents</option>
                  </select>
                </div>
                <div class="col-md-6"><label for="contactCanton">Canton</label><select id="contactCanton" name="canton"></select></div>
                <div class="col-12"><label for="contactMessage">Votre message *</label><textarea id="contactMessage" name="message" rows="6" required minlength="10" maxlength="5000"></textarea></div>
                <div class="col-12"><label class="pf-contact-form__consent"><input type="checkbox" name="consent" required /><span>J’accepte que les informations saisies soient utilisées pour traiter ma demande. *</span></label></div>
                <div class="col-12 d-flex flex-column flex-sm-row align-items-sm-center gap-3">
                  <button class="btn pf-button pf-button--primary" type="submit">Préparer mon message</button>
                  <p class="pf-contact-form__note">Votre application de messagerie s’ouvrira avec votre demande prête à envoyer.</p>
                </div>
                <div class="col-12"><p class="pf-contact-form__status" id="contactStatus" role="status" aria-live="polite"></p></div>
              </div>
            </form>
          </div>
          <div class="col-lg-5">
            <aside class="pf-contact-details" id="bureaux">
              <div class="pf-contact-details__copy">
                <p class="pf-eyebrow">Coordonnées</p>
                <h2>Nos bureaux</h2>
                <div class="pf-office-list">
                  ${siteData.offices.map(office => `
                    <div><h3>${office.city}</h3><address>${office.address.replace(' (VD)', '')}</address>
                      <a class="pf-contact-details__directions" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(office.address)}" target="_blank" rel="noreferrer">Itinéraire vers ${office.city}</a>
                    </div>`).join('')}
                </div>
                <a href="mailto:${siteData.email}">${siteData.email}</a>
                <a href="tel:${siteData.mobile.replaceAll(' ', '')}">${siteData.mobile}</a>
                <a href="tel:${siteData.phone.replaceAll(' ', '')}">${siteData.phone}</a>
                ${facebookLinkMarkup}
                <p>Nous accompagnons nos clients dans les cantons romands et alémaniques.</p>
                <p class="pf-contact-details__cantons"><strong>Cantons desservis</strong><br />VD, GE, NE, JU, FR, VS, BE, ZH, BS, BL, AG, SO, LU, ZG, SZ, UR, OW, NW, GL, SH, AR, AI, SG, GR, TG</p>
              </div>
              <div class="pf-contact-map">
                <iframe title="Carte Google Maps – Fiduciaire Pfister à Lausanne" data-map-src="https://www.google.com/maps?q=Chemin+de+la+Vallombreuse+5%2C+1004+Lausanne%2C+Suisse&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen hidden></iframe>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
    <footer class="pf-footer">
      <div class="container pf-container">
        <div class="row gy-4 align-items-start">
          <div class="col-12 col-lg-3 pf-footer__identity"><a class="pf-brand pf-brand--footer" href="${siteBase}" aria-label="Fiduciaire Pfister, accueil"><img src="${navbarLogo}" alt="Fiduciaire Pfister" width="498" height="410" loading="lazy" /></a><p class="pf-footer__tagline">Fiduciaire Pfister depuis 2017<br />Fiduciaire A – Z Solutions sàrl</p></div>
          <div class="col-12 col-md-6 col-lg-3"><h2>Navigation</h2><ul class="pf-footer__links">${footerNavigationMarkup}</ul></div>
          <div class="col-12 col-md-6 col-lg-3"><h2>Nos bureaux</h2><ul class="pf-footer__addresses">${footerOfficeLinksMarkup}</ul>${footerCoverageMarkup}</div>
          <div class="col-12 col-md-6 col-lg-3"><h2>Contact</h2><ul class="pf-footer__links"><li><a href="tel:${siteData.phone.replaceAll(' ', '')}">${siteData.phone}</a></li><li><a href="tel:${siteData.mobile.replaceAll(' ', '')}">${siteData.mobile}</a></li><li>${facebookLinkMarkup}</li></ul></div>
        </div>
        <div class="pf-footer__bottom"><span>© ${new Date().getFullYear()} Fiduciaire Pfister</span><a href="${siteBase}">Retour à l’accueil ↑</a></div>
      </div>
    </footer>
  `;
} else if (isServicePage || isCreationPage || isStaticPage) {
  const staticContent = isStaticPage ? appRoot.querySelector('main') : null;
  const taxOverviewPage = isTaxPage ? await import('./tax-overview.js') : null;
  const taxReturnPage = isTaxReturnPage ? await import('./fiscalite.js') : null;
  const accountingPage = isAccountingPage ? await import('./comptabilite.js') : null;
  const auditPage = isAuditPage ? await import('./audit.js') : null;
  const creationPage = isCreationPage ? await import('./creation-entreprise.js') : null;
  const renderServicePage = creationPage?.renderCreationPage ?? auditPage?.renderAuditPage ?? taxOverviewPage?.renderTaxOverviewPage ?? taxReturnPage?.renderTaxPage ?? accountingPage?.renderAccountingPage ?? renderSalaryPage;
  appRoot.innerHTML = `
    ${isStaticPage ? '<a class="visually-hidden-focusable pf-dom-skip" href="#contenu">Aller au contenu</a>' : ''}
    <header class="pf-header">
      <nav class="navbar navbar-expand-xl navbar-dark" aria-label="Navigation principale">
        <div class="container pf-container">
          <a class="pf-brand pf-brand--navbar" href="${siteBase}" aria-label="Fiduciaire Pfister, accueil">
            <img src="${navbarLogo}" alt="Fiduciaire Pfister" width="498" height="410" />
          </a>
          ${menuToggleMarkup}
          <div class="collapse navbar-collapse" id="pfNavigation">
            <ul class="navbar-nav ms-auto align-items-xl-center">${navigationMarkup}
              <li class="nav-item pf-language-item">
                <label class="visually-hidden" for="pfLanguage">Changer de langue</label>
                <select class="pf-language-select" id="pfLanguage" aria-label="Changer de langue">
                  <option value="fr">Français</option><option value="en">English</option><option value="de">Deutsch</option><option value="it">Italiano</option><option value="es">Español</option><option value="pt">Português</option><option value="ru">Русский</option>
                </select>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
    ${isStaticPage ? '<div id="pfStaticContent"></div>' : renderServicePage(contactPageUrl, {
      toolsCarouselMarkup,
      accountingPageUrl,
      taxPageUrl,
      taxReturnPageUrl,
      salaryPageUrl,
      avsGuideUrl,
      europeGuideUrl: europeNavItem.href,
    })}
    <footer class="pf-footer">
      <div class="container pf-container">
        <div class="row gy-4 align-items-start">
          <div class="col-12 col-lg-3 pf-footer__identity"><a class="pf-brand pf-brand--footer" href="${siteBase}" aria-label="Fiduciaire Pfister, accueil"><img src="${navbarLogo}" alt="Fiduciaire Pfister" width="498" height="410" loading="lazy" /></a><p class="pf-footer__tagline">Fiduciaire Pfister depuis 2017<br />Fiduciaire A – Z Solutions sàrl</p></div>
          <div class="col-12 col-md-6 col-lg-3"><h2>Navigation</h2><ul class="pf-footer__links">${footerNavigationMarkup}</ul></div>
          <div class="col-12 col-md-6 col-lg-3"><h2>Nos bureaux</h2><ul class="pf-footer__addresses">${footerOfficeLinksMarkup}</ul>${footerCoverageMarkup}</div>
          <div class="col-12 col-md-6 col-lg-3"><h2>Contact</h2><ul class="pf-footer__links"><li><a href="tel:${siteData.phone.replaceAll(' ', '')}">${siteData.phone}</a></li><li><a href="tel:${siteData.mobile.replaceAll(' ', '')}">${siteData.mobile}</a></li><li><a href="mailto:${siteData.email}">${siteData.email}</a></li><li>${facebookLinkMarkup}</li></ul></div>
        </div>
        <div class="pf-footer__bottom"><span>© ${new Date().getFullYear()} Fiduciaire Pfister</span><a href="${siteBase}">Retour à l’accueil ↑</a></div>
      </div>
    </footer>
  `;
  if (staticContent) appRoot.querySelector('#pfStaticContent').replaceWith(staticContent);
  if (isDomiciliationPage && staticContent) {
    const { setupDomiciliationPricing } = await import('./domiciliation-offres.js');
    setupDomiciliationPricing(staticContent);
  }
  taxReturnPage?.setupTaxChecklist();
  taxOverviewPage?.setupTaxOverviewChecklist();
  const localeFiles = {
    fiscalite: () => import('./tax-overview-locales.json'),
    'declaration-impot': () => import('./fiscalite-locales.json'),
    comptabilite: () => import('./comptabilite-locales.json'),
    domiciliation: () => import('./domiciliation-locales.json'),
    'a-propos': () => import('./a-propos-locales.json'),
    gestion: () => import('./gestion-locales.json'),
    marketing: () => import('./marketing-locales.json'),
    blog: () => import('./blog-locales.json'),
    'blog-independant-avs': () => import('./guide-avs-locales.json'),
    'politique-de-confidentialite': () => import('./confidentialite-locales.json'),
  };
  const page = document.body.dataset.page;
  const dictionary = auditPage?.locales ?? creationPage?.locales ?? (await localeFiles[page]?.())?.default;
  if (dictionary) {
    const translator = createServiceTranslator(appRoot.querySelector('main'), dictionary);
    translateServicePage = staticContent ? (language) => {
      translator.apply(language);
      staticContent.lang = document.documentElement.lang;
    } : translator.apply;
    creationPage?.setupCreationPage(translator.translate);
  }
} else {
appRoot.innerHTML = `
  <header class="pf-header">
    <nav class="navbar navbar-expand-xl navbar-dark" aria-label="Navigation principale">
      <div class="container pf-container">
        <a class="pf-brand pf-brand--navbar" href="${siteBase}" aria-label="Fiduciaire Pfister, accueil">
          <img src="${navbarLogo}"
            alt="Fiduciaire Pfister" width="498" height="410" />
        </a>
        ${menuToggleMarkup}
        <div class="collapse navbar-collapse" id="pfNavigation">
          <ul class="navbar-nav ms-auto align-items-xl-center">${navigationMarkup}
            <li class="nav-item pf-language-item">
              <label class="visually-hidden" for="pfLanguage">Changer de langue</label>
              <select class="pf-language-select" id="pfLanguage" aria-label="Changer de langue">
                <option value="fr">Français</option>
                <option value="en">English</option>
                <option value="de">Deutsch</option>
                <option value="it">Italiano</option>
                <option value="es">Español</option>
                <option value="pt">Português</option>
                <option value="ru">Русский</option>
              </select>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>

  <main>
    <section class="pf-hero" id="accueil" aria-label="Accueil">
      <div class="pf-hero__panel">
        <div class="container pf-container">
          <div class="pf-hero__content">
            <h1 id="pf-home-title" class="pf-hero__lead"><strong>Depuis 2017,</strong> nos spécialistes accompagnent les indépendants et PME à Lausanne, Crissier et Genève.</h1>
            <p class="pf-hero__detail"><span class="pf-hero__team-title">Une équipe expérimentée et multidisciplinaire</span> : <span class="pf-hero__team-copy">Comptables, gestionnaires de salaires et fiscalistes travaillent main dans la main sous un même toit. Vous bénéficiez d'un interlocuteur dédié appuyé par une équipe complète de spécialistes qui assurent la continuité et la précision de votre dossier en toute circonstance.</span></p>
            <div class="pf-hero__actions">
              <a class="btn pf-button pf-button--primary" href="${contactPageUrl}">Prendre rendez-vous</a>
            </div>
          </div>
        </div>
      </div>
      <figure class="pf-hero__photo">
        <img src="${heroTeamPhoto}"
          width="1281" height="679"
          alt="Photo de groupe dans les bureaux de la Fiduciaire Pfister"
          fetchpriority="high" />
      </figure>
    </section>

    <section class="pf-commitments pf-section" aria-labelledby="pf-commitments-title">
      <div class="container pf-container">
        <div class="pf-commitments__heading">
          <h2 id="pf-commitments-title">Nos engagements pour votre tranquillité d'esprit</h2>
        </div>
        <div class="pf-commitments__collection">
          <article class="pf-commitments__collection-intro">
            <h3>La solution clé en main pour votre comptabilité : arrêtez de trier vos papiers !</h3>
            <p>Ne perdez plus vos soirées ou vos week-ends à ranger vos justificatifs avant de les envoyer à la fiduciaire. Mettez tout en vrac dans un carton, un classeur ou une enveloppe : nous nous occupons du reste.</p>
            <p>Un service exclusif réservé à nos clients pour vous faire gagner un temps précieux et éviter tout retard dans la gestion de votre comptabilité.</p>
          </article>
          <article class="pf-commitments__collection-steps">
            <h3>Comment ça marche ?</h3>
            <ol>
              <li><h4>Collecte sécurisée à votre convenance</h4><p>Contactez-nous simplement pour fixer le jour et l'heure de passage qui vous arrangent. Nous récupérons vos cartons, classeurs ou enveloppes contre signature pour une sécurité totale.</p></li>
              <li><h4>Préparation, numérisation et archivage en Suisse dès CHF 15.– / mois</h4><p>Nous retirons les agrafes, numérisons et classons l'ensemble de vos documents à partir de CHF 15.– / mois (facturation au temps réel à CHF 45.– / heure).</p></li>
              <li><h4>Prise en charge comptable</h4><p>Une fois vos documents préparés, notre service comptable prend immédiatement le relais pour traiter votre dossier dans les meilleurs délais.</p></li>
            </ol>
            <div class="pf-commitments__collection-assurances">
              <p><strong>Suisse alémanique &amp; toute la Suisse :</strong> Gestion 100 % digitale (FR / DE) via nos outils sécurisés (Winbiz, Crésus, SwissSalary, Microsoft Dynamics 365 Business Central, parmi d'autres).</p>
              <p><strong>Sécurité &amp; Confidentialité :</strong> Stockage physique et digital uniquement en Suisse.</p>
            </div>
          </article>
        </div>
        <ul class="pf-commitments__list">
          <li>
            <h3>Conseil et soutien total en cas de contrôle (TVA, fiscal, AVS, travail &amp; CCT)</h3>
            <p>Vous n'êtes jamais seul face aux administrations. Nous maîtrisons les normes légales suisses et les Conventions Collectives de Travail (CCT), et nous vous assistons activement avant, pendant et après chaque contrôle.</p>
          </li>
          <li>
            <h3>Proximité et approche humaine</h3>
            <p>Nous privilégions l'écoute, la disponibilité et des explications claires, sans jargon inutile, pour bâtir une relation de confiance durable avec chaque dirigeant.</p>
          </li>
          <li>
            <h3>Réactivité et respect des délais</h3>
            <p>Vos bouclements, décomptes TVA et déclarations sont livrés à temps, sans relance de votre part. Zéro retard, zéro pénalité.</p>
          </li>
          <li>
            <h3>Service exclusif clients — Collecte, scannage &amp; classement (CHF 45.– / heure au lieu de CHF 90.–)</h3>
            <p>Plus besoin de sacrifier vos soirées ou vos week-ends pour préparer vos dossiers, ni de risquer des amendes pour retard. Afin de vous aider concrètement, nous collectons vos classeurs et tickets et mettons une personne dédiée à votre disposition pour le scannage et le classement automatique au tarif préférentiel de CHF 45.– / heure (au lieu de CHF 90.–). Avantage réservé exclusivement à nos clients comptabilité, salaires et fiscalité pour vous garantir une gestion sereine, sans rappel et sans retard.</p>
          </li>
          <li>
            <h3>Pilotage, analyse financière et optimisation des coûts</h3>
            <p>Pour aller plus loin, nous analysons vos charges, identifions les économies possibles et mettons en place une comptabilité analytique afin d'améliorer votre rentabilité et votre trésorerie.</p>
          </li>
          <li>
            <h3>Une gestion sans frontières à travers les cantons suisses</h3>
            <p>Que vous soyez à proximité de nos bureaux (Lausanne, Crissier, Genève) ou basés en Suisse alémanique (Zurich, Bâle, Berne, Argovie, Zoug...), nous maîtrisons les spécificités cantonales et assurons un suivi fluide sur place ou à distance.</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="pf-expertise pf-section" id="expertises" aria-labelledby="pf-expertise-title">
      <div class="container pf-container">
        <div class="pf-section-heading text-center">
          <h2 id="pf-expertise-title">Nos services</h2>
        </div>
        <div class="row g-3 g-xl-4">${serviceCards}</div>
      </div>
    </section>

    <section class="pf-tools pf-section" aria-label="Nos outils">
      <div class="container pf-container">
        <div class="pf-section-heading text-center">
          <p>Quel que soit votre canton, vous pouvez nous transmettre vos pièces et échanger avec notre équipe à distance, en français ou en allemand. Selon votre activité, nous travaillons notamment avec Winbiz, Crésus, SwissSalary et Microsoft Dynamics 365 Business Central.</p>
        </div>
        <div class="pf-tools__marquee" role="region" aria-label="Logos des outils logiciels">
          <div class="pf-tools__track">
            ${toolLogoGroup()}
            ${toolLogoGroup(true)}
          </div>
        </div>
        <ul class="pf-tools__capabilities" aria-label="Services numériques">
          <li>${icon('calculator')}<span>Comptabilité digitale</span></li>
          <li>${icon('document')}<span>Factures QR</span></li>
          <li>${icon('people')}<span>Gestion RH</span></li>
          <li class="pf-tools__more">Et bien plus !</li>
        </ul>
      </div>
    </section>

    <section class="pf-trust" aria-labelledby="pf-trust-quote">
      <div class="container pf-container">
        <div class="pf-trust__card">
          <figure class="pf-trust__photo">
            <img src="${trustPhoto}" alt="" loading="lazy" />
          </figure>
          <div class="pf-trust__content">
            <p id="pf-trust-quote" class="pf-trust__quote">En finance comme aux échecs, la chance n’existe pas. Seule la stratégie gagne</p>
          </div>
        </div>
      </div>
    </section>

    <section class="pf-testimonials pf-section" aria-labelledby="pf-testimonials-title">
      <div class="container pf-container">
        <div class="pf-testimonials__panel">
          <div class="pf-testimonials__layout">
            <div class="pf-testimonials__intro">
              <div class="pf-testimonials__heading">
                <p class="pf-eyebrow"><span></span> Témoignages clients</p>
                <h2 id="pf-testimonials-title">La confiance de nos clients, <em>notre plus belle référence.</em></h2>
              </div>
              <figure class="pf-testimonials__photo">
                <img src="${testimonialPhoto}" alt="Illustration de la section témoignages" loading="lazy" />
              </figure>
            </div>
            <div class="pf-testimonials__list">${testimonialCards}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="pf-section" id="nos-bureaux" aria-labelledby="pf-offices-title">
      <div class="container pf-container">
        <div class="pf-section-heading text-center">
          <h2 id="pf-offices-title">Nos bureaux à Lausanne, Crissier et Genève</h2>
          <p>Fiduciaire Pfister – Fiduciaire A – Z Solutions sàrl</p>
        </div>
        <div class="row g-4">
          ${homepageOffices.map(office => `
            <div class="col-md-4">
              <article class="pf-home-office h-100 border rounded-3 p-4 d-flex flex-column">
                <address>${office.displayAddress}</address>
                ${office.parking ? `<p class="pf-home-office__access">${office.parking}</p>` : ''}
                <a class="pf-text-link mt-auto" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(office.address)}" target="_blank" rel="noreferrer">Itinéraire vers ${office.city}</a>
              </article>
            </div>`).join('')}
        </div>
        <div class="pf-office-presence" aria-labelledby="pf-office-presence-title">
          <h3 id="pf-office-presence-title">${siteData.presence.heading}</h3>
          <div class="pf-office-presence__details">
            <p>${emphasizePresenceLead(siteData.presence.collection)}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="pf-cta" id="contact" aria-labelledby="pf-cta-title">
      <div class="container pf-container">
        <div class="row g-0">
          <div class="col-lg-7">
            <div class="pf-cta__content">
              <h2 id="pf-cta-title">PARLONS ENSEMBLE DE VOS PROJETS</h2>
              <p class="pf-cta__intro">Présentez-nous votre projet. Nous examinons vos besoins et précisons avec vous le suivi à prévoir.</p>
              <div class="pf-cta__actions" aria-label="Nous contacter">
                <a class="btn pf-button pf-button--champagne" href="tel:${siteData.mobile.replaceAll(' ', '')}" aria-label="Appeler le +41 78 401 20 89">${icon('phone')}<span>${siteData.mobile}</span></a>
                <a class="btn pf-button pf-button--champagne" href="tel:${siteData.phone.replaceAll(' ', '')}" aria-label="Appeler le +41 21 218 41 18">${icon('phone')}<span>${siteData.phone}</span></a>
                <a class="btn pf-button pf-button--light" href="mailto:${siteData.email}">${icon('mail')}<span>Nous écrire</span></a>
              </div>
            </div>
          </div>
          <div class="col-lg-5">
            <div class="pf-cta__photo"><img src="${contactPhoto}" alt="" loading="lazy" /></div>
          </div>
        </div>
      </div>
    </section>
    ${newsletterMarkup}
  </main>

  <footer class="pf-footer">
    <div class="container pf-container">
      <div class="row gy-4 align-items-start">
        <div class="col-12 col-lg-3 pf-footer__identity">
          <a class="pf-brand pf-brand--footer" href="${siteBase}" aria-label="Fiduciaire Pfister, accueil">
            <img src="${navbarLogo}"
              alt="Fiduciaire Pfister" width="498" height="410" loading="lazy" />
          </a>
          <p class="pf-footer__tagline">Fiduciaire Pfister depuis 2017<br />Fiduciaire A – Z Solutions sàrl</p>
        </div>
        <div class="col-12 col-md-6 col-lg-3">
          <h2>Navigation</h2>
          <ul class="pf-footer__links">${footerNavigationMarkup}</ul>
        </div>
        <div class="col-12 col-md-6 col-lg-3">
          <h2>Nos bureaux</h2>
          <ul class="pf-footer__addresses">${footerOfficeLinksMarkup}</ul>
          ${footerCoverageMarkup}
        </div>
        <div class="col-12 col-md-6 col-lg-3">
          <h2>Contact</h2>
          <ul class="pf-footer__links">
              <li><a href="tel:${siteData.phone.replaceAll(' ', '')}">${siteData.phone}</a></li>
            <li><a href="tel:${siteData.mobile.replaceAll(' ', '')}">${siteData.mobile}</a></li>
            <li>${facebookLinkMarkup}</li>
          </ul>
        </div>
      </div>
      <div class="pf-footer__bottom"><span>© ${new Date().getFullYear()} Fiduciaire Pfister</span><a href="#accueil">Retour en haut ↑</a></div>
    </div>
  </footer>
`;
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const cardSelector = [
    'main article:not(.pf-blog-article)',
    'main [data-motion-intro] > figure',
    'main [data-motion-reveal]',
    '.pf-audit-rule-grid > div',
    '.pf-audit-commitments > div',
    '.pf-accounting-services__list > li',
    '.pf-contact-form',
    '.pf-contact-details',
  ].join(',');
  const revealSelector = isContactPage || isStaticPage ? null : isCreationPage ? '.pf-creation-reveal' : isAuditPage ? '.pf-audit-reveal' : isAccountingPage ? '.pf-accounting-reveal' : isTaxPage || isTaxReturnPage ? '.pf-tax-reveal' : isSalaryPage ? '.pf-salary-reveal' : [
    '.pf-trust__photo',
    '.pf-trust__content',
    '.pf-section-heading',
    '.pf-tools__marquee',
    '.pf-tools__capabilities li',
    '.pf-testimonials__intro',
    '.pf-cta__content',
    '.pf-cta__photo',
  ].join(',');
  const revealTargets = revealSelector
    ? Array.from(document.querySelectorAll(revealSelector)).filter((target) =>
      !target.matches(cardSelector) && !target.querySelector(cardSelector))
    : [];

  document.documentElement.classList.add('pf-motion-ready');
  if (!isContactPage && !isStaticPage && !isServicePage && !isCreationPage) document.documentElement.classList.add('pf-home-motion');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

    document.querySelectorAll(cardSelector).forEach((card) => {
      card.classList.add('pf-card-reveal');
      revealObserver.observe(card);
    });
    revealTargets.forEach((target) => {
      target.classList.add('pf-reveal');
      revealObserver.observe(target);
    });
  } else {
    revealTargets.forEach((target) => target.classList.add('is-visible'));
  }
}

setupPrivacyFeatures(siteBase);
setupLanguageSwitcher(translateServicePage);
setupCantonSelect();

// Keep links to sections of the previous tax page working after the route split.
const taxReturnAnchors = ['#services-fiscaux', '#particuliers', '#checklist-fiscale', '#entreprises'];
if (isTaxPage && taxReturnAnchors.includes(window.location.hash)) {
  window.location.replace(taxReturnPageUrl + window.location.search + window.location.hash);
}
if (isTaxReturnPage && window.location.hash) {
  document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
}
if (isAccountingPage && window.location.hash === '#controles-officiels') {
  document.getElementById('controles-officiels')?.scrollIntoView({ behavior: 'instant' });
}
setupContactWidget();
const loadChatbot = () => import('../assets/chatbot.js').then(({ setupChatbot }) => setupChatbot(siteBase));
if ((isBlogPage || isBlogArticle) && document.readyState !== 'complete') {
  window.addEventListener('load', loadChatbot, { once: true });
} else {
  void loadChatbot();
}

const contactForm = document.querySelector('#pfContactForm');
const marketingForm = document.querySelector('#pfMarketingForm');
if (marketingForm) {
  const hasWebsite = marketingForm.querySelector('#marketingHasWebsite');
  const websiteField = marketingForm.querySelector('#marketingWebsiteField');
  const websiteInput = marketingForm.elements.namedItem('website');
  const updateWebsiteField = () => {
    websiteField.hidden = websiteInput.disabled = !hasWebsite.checked;
  };
  marketingForm.querySelector('#marketingWebsiteToggle').hidden = false;
  hasWebsite.addEventListener('change', updateWebsiteField);
  window.addEventListener('pageshow', updateWebsiteField);
  updateWebsiteField();
}
const contactParams = new URLSearchParams(window.location.search);
if (contactForm) {
  const topic = contactForm.elements.namedItem('service');
  const requestedTopic = contactParams.get('sujet');
  if (requestedTopic === 'domiciliation') {
    const { getDomiciliationContactTopic } = await import('./domiciliation-offres.js');
    const label = getDomiciliationContactTopic(contactParams);
    topic.add(new Option(label, label, true, true));
  } else {
    const matchingOption = [...topic.options].find((option) => option.dataset.topic === requestedTopic);
    if (matchingOption) matchingOption.selected = true;
  }
}
const messageForm = contactForm ?? marketingForm;
messageForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!messageForm.reportValidity()) return;
  const fields = new FormData(messageForm);
  const language = document.documentElement.lang;
  const emailLabels = {
    fr: { subject: 'Demande de contact', name: 'Nom et prénom', email: 'Adresse e-mail', phone: 'Téléphone', missing: 'Non communiqué', service: 'Sujet', status: 'Votre application de messagerie va s’ouvrir avec votre demande préremplie. Vérifiez le message puis envoyez-le.' },
    en: { subject: 'Contact enquiry', name: 'Full name', email: 'Email address', phone: 'Telephone', missing: 'Not provided', service: 'Subject', status: 'Your email application will open with your enquiry ready. Review it, then send the message.' },
    de: { subject: 'Kontaktanfrage', name: 'Vor- und Nachname', email: 'E-Mail-Adresse', phone: 'Telefon', missing: 'Nicht angegeben', service: 'Betreff', status: 'Ihr E-Mail-Programm wird mit Ihrer vorbereiteten Anfrage geöffnet. Prüfen Sie die Nachricht und senden Sie sie anschliessend ab.' },
    it: { subject: 'Richiesta di contatto', name: 'Nome e cognome', email: 'Indirizzo e-mail', phone: 'Telefono', missing: 'Non indicato', service: 'Oggetto', status: 'Si aprirà la vostra applicazione di posta con la richiesta pronta. Verificate il messaggio e inviatelo.' },
    es: { subject: 'Consulta de contacto', name: 'Nombre y apellidos', email: 'Correo electrónico', phone: 'Teléfono', missing: 'No indicado', service: 'Asunto', status: 'Se abrirá su aplicación de correo con la consulta preparada. Revise el mensaje y envíelo.' },
    pt: { subject: 'Pedido de contacto', name: 'Nome completo', email: 'Endereço de e-mail', phone: 'Telefone', missing: 'Não indicado', service: 'Assunto', status: 'A sua aplicação de e-mail será aberta com o pedido preparado. Reveja a mensagem e envie-a.' },
    ru: { subject: 'Запрос на связь', name: 'Имя и фамилия', email: 'Электронная почта', phone: 'Телефон', missing: 'Не указан', service: 'Тема', status: 'Откроется ваша почтовая программа с подготовленным запросом. Проверьте сообщение и отправьте его.' },
  };
  const labels = emailLabels[language] ?? emailLabels.fr;
  const topic = fields.get('service') ?? 'Audit marketing et automatisation – Nexus Marketing Digital';
  const subject = `${labels.subject} — ${topic}`;
  const body = [
    `${labels.name} : ${fields.get('name')}`,
    `${labels.email} : ${fields.get('email')}`,
    ...(contactForm ? [`${labels.phone} : ${fields.get('phone') || labels.missing}`] : []),
    `${labels.service} : ${topic}`,
    ...(fields.get('canton') ? [messageForm.elements.canton.labels[0].textContent + ' : ' + messageForm.elements.canton.selectedOptions[0].textContent] : []),
    ...(fields.get('website') ? [`${messageForm.querySelector('label[for="marketingWebsite"]').textContent} : ${fields.get('website')}`] : []),
    '',
    String(fields.get('message')),
  ].join('\n');
  const mailto = `mailto:${siteData.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  messageForm.querySelector('[role="status"]').textContent = labels.status;
  window.location.href = mailto;
});

if (marketingForm) {
  document.addEventListener('pf:language-change', () => {
    marketingForm.querySelector('[role="status"]').textContent = '';
  });
}

const navigation = document.querySelector('#pfNavigation');
const menuToggle = document.querySelector('.pf-menu-toggle');
const header = document.querySelector('.pf-header');
const mobileNavigation = window.matchMedia('(max-width: 1199.98px)');
const supportsCssInert = CSS.supports('interactivity', 'inert');
const submenuToggles = [...navigation.querySelectorAll('.pf-submenu-toggle')];
const footerSubmenuToggles = [...document.querySelectorAll('.pf-footer-submenu-toggle')];
const navigationLabels = {
  fr: { open: 'Ouvrir le menu', close: 'Fermer le menu', show: 'Afficher les pages', hide: 'Masquer les pages' },
  en: { open: 'Open menu', close: 'Close menu', show: 'Show pages', hide: 'Hide pages' },
  de: { open: 'Menü öffnen', close: 'Menü schliessen', show: 'Seiten anzeigen', hide: 'Seiten ausblenden' },
  it: { open: 'Apri il menu', close: 'Chiudi il menu', show: 'Mostra le pagine', hide: 'Nascondi le pagine' },
  es: { open: 'Abrir menú', close: 'Cerrar menú', show: 'Mostrar páginas', hide: 'Ocultar páginas' },
  pt: { open: 'Abrir menu', close: 'Fechar menu', show: 'Mostrar páginas', hide: 'Ocultar páginas' },
  ru: { open: 'Открыть меню', close: 'Закрыть меню', show: 'Показать страницы', hide: 'Скрыть страницы' },
};
const currentNavigationLabels = () => navigationLabels[document.documentElement.lang] ?? navigationLabels.fr;

const closeSubmenus = () => {
  submenuToggles.forEach((toggle) => {
    const item = toggle.closest('.pf-nav-item--has-submenu');
    item.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', `${currentNavigationLabels().show} ${item.querySelector('.pf-nav-link').textContent.trim()}`);
  });
};

const updateHeaderOnScroll = () => {
  header.classList.toggle('is-scrolled', window.scrollY > 24);
};

updateHeaderOnScroll();
window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });

const isMobileMenuOpen = () => menuToggle.getAttribute('aria-expanded') === 'true';
const setMobileMenu = (expanded, restoreFocus = false) => {
  const labels = currentNavigationLabels();
  menuToggle.setAttribute('aria-expanded', String(expanded));
  menuToggle.setAttribute('aria-label', expanded ? labels.close : labels.open);
  if (restoreFocus) menuToggle.focus({ preventScroll: true });
  if (!supportsCssInert) navigation.inert = mobileNavigation.matches && !expanded;
  navigation.classList.toggle('show', expanded);
};

setMobileMenu(false);
mobileNavigation.addEventListener('change', () => {
  setMobileMenu(false, mobileNavigation.matches && navigation.contains(document.activeElement));
  closeSubmenus();
});

menuToggle.addEventListener('click', () => {
  const opening = !isMobileMenuOpen();
  if (opening) closeSubmenus();
  setMobileMenu(opening, !opening && navigation.contains(document.activeElement));
});

document.addEventListener('click', (event) => {
  if (isMobileMenuOpen() && !header.contains(event.target)) {
    setMobileMenu(false, navigation.contains(document.activeElement));
  }
});

header.addEventListener('focusout', (event) => {
  if (isMobileMenuOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) {
    setMobileMenu(false);
  }
});

submenuToggles.forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const item = toggle.closest('.pf-nav-item--has-submenu');
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    const labels = currentNavigationLabels();
    closeSubmenus();
    if (!isExpanded) {
      item.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', `${labels.hide} ${item.querySelector('.pf-nav-link').textContent.trim()}`);
    }
  });
});

footerSubmenuToggles.forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const item = toggle.closest('.pf-footer__nav-item');
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    const labels = currentNavigationLabels();
    footerSubmenuToggles.forEach((otherToggle) => {
      const otherItem = otherToggle.closest('.pf-footer__nav-item');
      otherItem.classList.remove('is-open');
      otherToggle.setAttribute('aria-expanded', 'false');
      otherToggle.setAttribute('aria-label', `${labels.show} ${otherItem.querySelector('.pf-footer__nav-parent > a').textContent.trim()}`);
    });
    if (!isExpanded) {
      item.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', `${labels.hide} ${item.querySelector('.pf-footer__nav-parent > a').textContent.trim()}`);
    }
  });
});

header.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const expandedToggle = navigation.contains(event.target)
    && submenuToggles.find((toggle) => toggle.getAttribute('aria-expanded') === 'true');
  if (expandedToggle) {
    event.preventDefault();
    closeSubmenus();
    expandedToggle.focus();
  } else if (isMobileMenuOpen()) {
    event.preventDefault();
    setMobileMenu(false, true);
  }
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    if (isMobileMenuOpen()) setMobileMenu(false, navigation.contains(document.activeElement));
    else closeSubmenus();
  });
});
