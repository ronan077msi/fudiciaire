import heroPhoto from '../assets/fiscalite/entretien.avif';
import advicePhoto from '../assets/img_fiscalité.jpg';
import adviceDetail from '../assets/gestion-analyse.webp';
import personalPhoto from '../assets/fiscalite/particuliers.jpg';
import auditPhoto from '../assets/fiscalite/analyse.jpg';
import checklistPhoto from '../assets/gestion-conseil.webp';
import businessPhoto from '../assets/img_facturation.jpg';
import meetingPhoto from '../assets/salaires-rh/images/conformite-rh.avif';
import { taxChecklist } from './fiscalite-checklist.js';
import './styles/fiscalite.scss';

const paths = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  people: '<circle cx="10" cy="7" r="3"/><path d="M4 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-16a3 3 0 0 1 0 6m2 4a4 4 0 0 1 2 4v2"/>',
  document: '<path d="M6 3h8l4 4v14H6zm8 0v5h4M9 12h6m-6 4h6"/>',
  compliance: '<path d="M12 3 4 6v5.5c0 4.7 3.1 7.9 8 10.5 4.9-2.6 8-5.8 8-10.5V6zm-3.5 9 2.2 2.2 4.8-4.8"/>',
  building: '<path d="M3 21h18M5 21V9l7-5 7 5v12m-9 0v-5h4v5M9 11h.01m6 0h.01"/>',
  chart: '<path d="M4 4v16h16M8 15l4-4 3 2 5-7m-4 0h4v4"/>',
  calendar: '<rect x="4" y="6" width="16" height="15" rx="2"/><path d="M8 3v5m8-5v5M4 11h16m-12 4h3"/>',
  print: '<path d="M7 8V3h10v5M7 17H4V9h16v8h-3M7 14h10v7H7zm9-3h1"/>',
};

const icon = (name) => `<svg class="pf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;

const expertise = [
  {
    title: 'Défense de vos intérêts',
    items: ['Dépôt de réclamations et de recours.', 'Représentation auprès des autorités fiscales.', 'Négociations avec l’administration.', 'Assistance en procédure pénale fiscale.'],
  },
  {
    title: 'Planification et accompagnement',
    items: ['Planification de la retraite et optimisation de la prévoyance.', 'Conseils en sécurité sociale pour salariés, indépendants et personnes sans activité.', 'Conseil fiscal pour entrepreneurs, personnes physiques et actionnaires.'],
  },
];

const personalServices = [
  ['Prestation complète', 'Nous examinons vos justificatifs, préparons la déclaration et vérifions la taxation finale. Nous contrôlons les déductions applicables, notamment celles liées au 3e pilier, aux frais professionnels et à l’immobilier.'],
  ['Une approche adaptée à votre canton', 'Les règles et les démarches dépendent du canton de domicile et de l’année fiscale concernée.'],
  ['Un expert dédié', 'Nous confions votre dossier à un spécialiste selon votre canton de domicile. Il examine les règles applicables à votre situation.'],
];

const businessServices = [
  ['compliance', 'Conformité cantonale et fédérale', 'Déclarations fiscales des SA et des Sàrl, et traitement des revenus et de la fortune d’une entreprise individuelle dans la déclaration de son titulaire.'],
  ['chart', 'Gestion des provisions', 'Nous examinons vos provisions et planifions le traitement fiscal de vos investissements et amortissements.'],
  ['document', 'Clôture des comptes', 'Avant la clôture de l’exercice, nous analysons votre charge fiscale et les possibilités d’optimisation.'],
];

const itemCount = taxChecklist.reduce((total, category) => total + category.items.length, 0);
const checklistLabels = {
  fr: { items: (n) => n === 1 ? 'élément' : 'éléments', checked: (n) => n === 1 ? 'élément coché' : 'éléments cochés', of: 'sur' },
  en: { items: (n) => n === 1 ? 'item' : 'items', checked: (n) => n === 1 ? 'item checked' : 'items checked', of: 'of' },
  de: { items: (n) => n === 1 ? 'Punkt' : 'Punkte', checked: (n) => n === 1 ? 'Punkt abgehakt' : 'Punkte abgehakt', of: 'von insgesamt' },
  it: { items: (n) => n === 1 ? 'voce' : 'voci', checked: (n) => n === 1 ? 'voce selezionata' : 'voci selezionate', of: 'su' },
  es: { items: (n) => n === 1 ? 'elemento' : 'elementos', checked: (n) => n === 1 ? 'elemento marcado' : 'elementos marcados', of: 'de' },
  pt: { items: (n) => n === 1 ? 'item' : 'itens', checked: (n) => n === 1 ? 'item assinalado' : 'itens assinalados', of: 'de' },
  ru: {
    items: (n) => ({ one: 'пункт', few: 'пункта', many: 'пунктов' })[new Intl.PluralRules('ru').select(n)],
    checked: () => 'отмечено',
    of: 'из',
  },
};

const renderCategory = ({ id, title, icon: symbol, items, note }, index) => `
  <details class="pf-tax-category"${index === 0 ? ' open' : ''}>
    <summary>
      <span class="pf-tax-category__number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      <span class="pf-tax-category__icon">${icon(symbol)}</span>
      <span class="pf-tax-category__title">${title}</span>
      <span class="pf-tax-category__count">${items.length} ${items.length === 1 ? 'élément' : 'éléments'}</span>
      <span class="pf-tax-category__chevron">${icon('chevron')}</span>
    </summary>
    <ul class="pf-tax-category__items">
      ${items.map((item, itemIndex) => `
        <li><label><input class="form-check-input" type="checkbox" value="${id}-${itemIndex + 1}" />
          <span>${item}</span></label></li>
      `).join('')}
    </ul>
    ${note ? `<div class="pf-tax-category__note"><p>${note}</p><a href="https://www.ge.ch/demande-rectification-taxation-ordinaire-ulterieure">Consulter l’administration fiscale genevoise</a></div>` : ''}
  </details>
`;

export const renderTaxPage = (contactPageUrl) => `
  <main class="pf-tax-page">
    <section class="pf-tax-hero" aria-labelledby="pf-tax-title">
      <div class="container pf-container pf-tax-split pf-tax-hero__layout" data-motion-intro>
        <div class="pf-tax-hero__copy">
          <p class="pf-eyebrow"><span></span> Expertise fiscale</p>
          <h1 id="pf-tax-title">Déclaration d'impôt en Suisse</h1>
          <p class="pf-tax-lead">Nous préparons les déclarations des particuliers et accompagnons les entreprises dans leurs obligations fiscales en Suisse. Les démarches et les déductions dépendent de votre situation et de votre canton de domicile.</p>
          <div class="pf-tax-actions">
            <a class="btn pf-button pf-button--primary" href="#services-fiscaux">Nos services fiscaux ${icon('down')}</a>
            <a class="pf-text-link" href="${contactPageUrl}">Demander un accompagnement ${icon('arrow')}</a>
          </div>
        </div>
        <figure class="pf-tax-photo pf-tax-hero__photo">
          <img src="${heroPhoto}" alt="Poignée de main lors d’un rendez-vous au bureau" width="626" height="417" fetchpriority="high" />
        </figure>
      </div>
    </section>

    <div class="pf-tax-index">
      <nav class="container pf-container" aria-label="Accès rapide aux prestations fiscales">
        <a href="#services-fiscaux">Conseil fiscal</a>
        <a href="#particuliers">Particuliers</a>
        <a href="#checklist-fiscale">Checklist fiscale</a>
        <a href="#entreprises">Entreprises</a>
      </nav>
    </div>

    <section id="services-fiscaux" class="pf-tax-section" aria-labelledby="pf-tax-advice-title">
      <div class="container pf-container pf-tax-split pf-tax-reveal">
        <div class="pf-tax-photo-pair">
          <figure class="pf-tax-photo pf-tax-photo-pair__main">
            <img src="${advicePhoto}" alt="Des professionnels discutent pendant une séance de conseil" loading="lazy" decoding="async" />
          </figure>
          <figure class="pf-tax-photo pf-tax-photo-pair__detail">
            <img src="${adviceDetail}" alt="Documents et analyse comptable au cabinet" loading="lazy" decoding="async" />
          </figure>
        </div>
        <div>
          <p class="pf-eyebrow"><span></span> Expertise fiscale</p>
          <h2 id="pf-tax-advice-title">Optimisation et conseil fiscal</h2>
          <div class="pf-tax-expertise">
            ${expertise.map(({ title, items }) => `<div><h3>${title}</h3>
              <ul>${items.map((item) => `<li>${icon('check')}<span>${item}</span></li>`).join('')}</ul>
            </div>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <section id="particuliers" class="pf-tax-section pf-tax-section--ivory" aria-labelledby="pf-tax-personal-title">
      <div class="container pf-container pf-tax-split pf-tax-reveal">
        <div>
          <h2 id="pf-tax-personal-title">Déclaration d'impôt des particuliers</h2>
          <p class="pf-tax-lead">Nous préparons votre déclaration annuelle selon votre situation personnelle et les règles de votre canton de domicile.</p>
          <div class="pf-tax-feature-list">
            ${personalServices.map(([title, text]) => `<div><h3>${title}</h3><p>${text}</p></div>`).join('')}
          </div>
          <a class="btn pf-button pf-button--primary" href="#checklist-fiscale">Préparer ma déclaration fiscale ${icon('down')}</a>
        </div>
        <figure class="pf-tax-photo pf-tax-personal__photo">
          <img src="${personalPhoto}" alt="Un professionnel examine des documents et des billets à son bureau" loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>

    <section class="pf-tax-section" aria-labelledby="pf-tax-audit-title">
      <div class="container pf-container">
        <div class="pf-tax-audit pf-tax-reveal">
          <figure class="pf-tax-photo">
            <img src="${auditPhoto}" alt="Une équipe examine ensemble des données et des documents de travail" loading="lazy" decoding="async" />
          </figure>
          <div class="pf-tax-audit__copy">
            <p class="pf-eyebrow pf-eyebrow--light"><span></span> Audit personnalisé</p>
            <h2 id="pf-tax-audit-title">Analyse fiscale de votre situation</h2>
            <p>Nous examinons les règles fiscales cantonales et fédérales applicables à votre dossier, puis les déductions et démarches à considérer.</p>
            <ul class="pf-tax-audit__list">
              <li>Fiscalité et optimisation</li><li>Analyse personnalisée</li>
              <li>Conformité cantonale et fédérale</li><li>Accompagnement par des spécialistes</li>
            </ul>
            <a class="btn pf-button pf-button--primary" href="${contactPageUrl}">Discuter de mon dossier fiscal ${icon('arrow')}</a>
          </div>
        </div>
      </div>
    </section>

    <section id="checklist-fiscale" class="pf-tax-section pf-tax-checklist pf-tax-section--ivory" aria-labelledby="pf-tax-checklist-title">
      <div class="container pf-container">
        <div class="pf-tax-checklist__layout">
          <div class="pf-tax-checklist__intro">
            <h2 id="pf-tax-checklist-title" data-motion-reveal>Préparez votre déclaration fiscale en toute simplicité</h2>
            <p>Rassemblez les justificatifs qui correspondent à votre situation. La checklist vous aide à vérifier votre dossier avant de nous le transmettre.</p>
            <div class="pf-tax-checklist__helper">
              <figure class="pf-tax-photo"><img src="${checklistPhoto}" alt="Deux personnes examinent des documents ensemble" loading="lazy" decoding="async" /></figure>
              <p class="pf-tax-checklist__privacy">Cochez uniquement les pièces et démarches qui vous concernent. Vos coches restent sur cet appareil pendant 30 jours.</p>
            </div>
          </div>
          <div class="pf-tax-checklist__tool">
            <div class="pf-tax-progress">
              <div class="pf-tax-progress__top">
                <div><h3>Votre progression</h3><p id="pf-tax-checked" role="status">0 élément coché sur ${itemCount}</p></div>
                <strong id="pf-tax-percentage" aria-hidden="true">0&nbsp;%</strong>
              </div>
              <progress id="pf-tax-progress" max="${itemCount}" value="0" aria-label="Progression de la checklist"></progress>
            </div>
            <div class="pf-tax-categories">${taxChecklist.map(renderCategory).join('')}</div>
            <div class="pf-tax-checklist__actions">
              <button class="btn pf-button pf-button--primary" type="button" id="pf-tax-print">${icon('print')} Imprimer / PDF</button>
              <button class="btn pf-button pf-tax-reset" type="button" id="pf-tax-reset" disabled>Tout réinitialiser</button>
            </div>
            <dialog class="pf-tax-dialog" aria-labelledby="pf-tax-reset-title">
              <form method="dialog">
                <h3 id="pf-tax-reset-title">Réinitialiser la checklist ?</h3>
                <p>Toutes les cases seront décochées sur cet appareil.</p>
                <div class="pf-tax-actions">
                  <button class="btn pf-button pf-tax-reset" value="cancel" autofocus>Annuler</button>
                  <button class="btn pf-button pf-button--primary" value="reset">Tout réinitialiser</button>
                </div>
              </form>
            </dialog>
            <p>Dépôt pilote Vaud · pièces fictives uniquement.</p>
            <a class="btn pf-button pf-button--primary" href="https://kdrive.infomaniak.com/app/collaborate/5259619/9357bf51-7c6c-4034-b0d3-3e07ce4aac25">Déposer mes pièces de test</a>
          </div>
        </div>
      </div>
    </section>

    <section id="entreprises" class="pf-tax-section" aria-labelledby="pf-tax-business-title">
      <div class="container pf-container pf-tax-reveal">
        <div class="pf-tax-business__header">
          <h2 id="pf-tax-business-title">Fiscalité des entreprises</h2>
          <p class="pf-tax-lead">Nous accompagnons votre entreprise dans ses obligations fiscales et analysons sa charge fiscale avant la clôture de l’exercice.</p>
        </div>
        <div class="pf-tax-business__images">
          <figure class="pf-tax-photo"><img src="${businessPhoto}" alt="Séance de travail dans un bureau professionnel" loading="lazy" decoding="async" /></figure>
          <figure class="pf-tax-photo"><img src="${meetingPhoto}" alt="Deux personnes relisent des documents sur un bureau" loading="lazy" decoding="async" /></figure>
        </div>
        <div class="row g-4 pf-tax-business__services">
          ${businessServices.map(([symbol, title, text]) => `
            <div class="col-md-4"><article>
              <span class="pf-tax-business__icon">${icon(symbol)}</span>
              <h3>${title}</h3><p>${text}</p>
            </article></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="pf-tax-cta" aria-labelledby="pf-tax-cta-title">
      <div class="container pf-container pf-tax-cta__layout">
        <div>
          <h2 id="pf-tax-cta-title">Un accompagnement selon votre canton</h2>
          <p>Particuliers, indépendants ou entreprises : nous examinons votre situation et les règles fiscales applicables dans votre canton.</p>
        </div>
        <a class="btn pf-button pf-button--light" href="${contactPageUrl}">Demander un accompagnement fiscal ${icon('arrow')}</a>
      </div>
    </section>
  </main>
`;

export function setupTaxChecklist() {
  const checklist = document.querySelector('.pf-tax-checklist');
  const checkboxes = [...checklist.querySelectorAll('input[type="checkbox"]')];
  const categories = [...checklist.querySelectorAll('details')];
  const progress = checklist.querySelector('progress');
  const status = checklist.querySelector('#pf-tax-checked');
  const percentage = checklist.querySelector('#pf-tax-percentage');
  const reset = checklist.querySelector('#pf-tax-reset');
  const dialog = checklist.querySelector('dialog');
  const storageKey = 'pf-fiscalite-checklist-v1';
  const lifetime = 30 * 24 * 60 * 60 * 1000;
  let printState;
  let language = 'fr';

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.expires > Date.now() && Array.isArray(saved.checked)) {
      const selected = new Set(saved.checked);
      checkboxes.forEach((checkbox) => { checkbox.checked = selected.has(checkbox.value); });
    } else if (saved) {
      localStorage.removeItem(storageKey);
    }
  } catch {
    // The checklist stays usable when storage is unavailable.
  }

  function updateProgress(save = false) {
    const selected = checkboxes.filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value);
    const count = selected.length;
    progress.value = count;
    percentage.textContent = new Intl.NumberFormat(language, { style: 'percent' }).format(count / itemCount);
    const labels = checklistLabels[language];
    status.textContent = language === 'ru'
      ? `Отмечено ${count} из ${itemCount}`
      : `${count} ${labels.checked(count)} ${labels.of} ${itemCount}`;
    reset.disabled = count === 0;
    if (!save) return;
    try {
      if (count) localStorage.setItem(storageKey, JSON.stringify({ checked: selected, expires: Date.now() + lifetime }));
      else localStorage.removeItem(storageKey);
    } catch {
      // Browsers may disable storage.
    }
  }

  checklist.addEventListener('change', (event) => {
    if (event.target.matches('input[type="checkbox"]')) updateProgress(true);
  });
  document.addEventListener('pf:language-change', (event) => {
    language = checklistLabels[event.detail.language] ? event.detail.language : 'fr';
    categories.forEach((category, index) => {
      const count = taxChecklist[index].items.length;
      category.querySelector('.pf-tax-category__count').textContent = `${count} ${checklistLabels[language].items(count)}`;
    });
    updateProgress();
  });
  reset.addEventListener('click', () => {
    dialog.returnValue = 'cancel';
    dialog.showModal();
  });
  dialog.addEventListener('close', () => {
    if (dialog.returnValue !== 'reset') return;
    checkboxes.forEach((checkbox) => { checkbox.checked = false; });
    checklist.querySelector('#pf-tax-print').focus();
    updateProgress(true);
  });
  checklist.querySelector('#pf-tax-print').addEventListener('click', () => window.print());
  window.addEventListener('beforeprint', () => {
    printState ??= categories.map((category) => category.open);
    categories.forEach((category) => { category.open = true; });
  });
  window.addEventListener('afterprint', () => {
    if (!printState) return;
    categories.forEach((category, index) => { category.open = printState[index]; });
    printState = undefined;
  });
  updateProgress();
}
