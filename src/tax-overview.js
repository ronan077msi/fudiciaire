import heroPhoto from '../assets/fiduciaire.webp';
import auditPhoto from '../assets/fiscalite/entretien.avif';
import testimonialPhoto from '../assets/temoignage/img_section_temoignage.jpg';
import './styles/fiscalite.scss';

const expertiseItems = [
  'Dépôt de réclamations et recours',
  'Représentation auprès des autorités fiscales',
  'Négociations avec l’administration',
  'Assistance en procédure pénale fiscale',
  'Planification de la retraite et optimisation prévoyance',
  'Conseils en sécurité sociale pour salariés, indépendants et sans activité',
  'Conseil fiscal pour entrepreneurs (personnes physiques ou actionnaires)',
];

const checklist = [
  {
    title: '1. Informations personnelles & Situation familiale',
    items: [
      'Page de garde de votre déclaration d’impôt actuelle ou vos codes d’accès internet (e-fiscalité, GeTax, VaudTax).',
      'Déclaration fiscale et avis de taxation de l’année précédente.',
      'État civil fixé au 31 décembre : justificatifs officiels en cas de changement durant l’année (mariage, divorce, séparation de fait, veuvage).',
      'Coordonnées bancaires : numéro IBAN suisse complet pour vos remboursements.',
    ],
  },
  {
    title: '2. Enfants & Famille',
    items: [
      'Noms et dates de naissance exactes de tous les enfants à charge.',
      'Attestations d’études ou d’apprentissage (indiquant le type de formation et la date de fin prévue).',
      'Justificatifs et factures des frais de garde externes (crèche, maman de jour, parascolaire).',
    ],
  },
  {
    title: '3. Pensions alimentaires & Contributions d’entretien',
    items: [
      'En cas de versement d’une pension (Déduction) : jugement de divorce, acte de séparation ou convention mentionnant l’obligation de versement, ainsi que les justificatifs bancaires de tous les montants versés durant l’année pour l’ex-conjoint ou pour les enfants mineurs.',
      'En cas de réception d’une pension (Revenu imposable) : justificatifs complets de tous les montants perçus pour vous-même ou pour vos enfants mineurs.',
    ],
  },
  {
    title: '4. Déductions privées & Prévoyance (Les 3 Piliers)',
    items: [
      'Rachat de caisse de pension (2e pilier / LPP) : justificatifs officiels de vos cotisations volontaires et rachats d’années effectués durant l’année.',
      '3e pilier A : attestations bancaires ou d’assurance de vos versements pour la prévoyance liée.',
      '3e pilier B : attestations de versements pour la prévoyance libre ou vos contrats d’assurance-vie.',
      'Assurance-maladie : attestation fiscale annuelle de vos primes payées et décision d’éventuels subsides (réduction des primes).',
      'Frais médicaux : décomptes des frais restés à votre charge personnelle (franchises, pharmacie, dentiste, lunettes).',
      'Dons : reçus officiels des versements faits aux organisations d’utilité publique ou aux partis politiques.',
    ],
  },
  {
    title: '5. Revenus professionnels & Certificats de salaire',
    items: [
      'Pour les salariés : tous vos certificats de salaire annuels (activité principale et accessoire, format Swissdec).',
      'En cas de différences avec votre certificat de salaire : veuillez nous indiquer précisément le taux d’activité réel (%) s’il n’est pas affiché, le lieu de travail réel s’il diffère de l’adresse officielle de l’entreprise, et les dates de travail exactes si la période d’engagement ne correspond pas.',
      'Pour les indépendants : bilans complets, comptes de résultat, relevés bancaires professionnels, attestations d’allocations familiales et factures.',
      'Pour les rentiers & autres revenus : attestations de rentes AVS, AI, chômage, indemnités journalières (APG/SUVA) ou rentes de caisse de pension (2e pilier).',
    ],
  },
  {
    title: '6. Héritages, Donations & Gains de loterie',
    items: [
      'Héritages et successions : actes de partage, certificats d’héritiers et montants reçus.',
      'Donations : justificatifs des montants ou biens reçus ou offerts à vos proches.',
      'Gains de loterie & jeux de hasard : attestations de gains (Swisslos, Loterie Romande, casinos, jeux en ligne).',
    ],
  },
  {
    title: '7. Immeubles & Logement',
    items: [
      'Pour les propriétaires (Suisse et Étranger) : estimation de la valeur fiscale ou extrait du registre foncier, contrats de bail et relevés de tous les loyers encaissés, factures détaillées de tous vos frais d’entretien, de réparation ou de rénovation, et attestations des intérêts et du solde de la dette hypothécaire au 31 décembre.',
      'Pour les locataires (selon canton) : montant exact du loyer net annuel payé (sans les charges).',
    ],
  },
  {
    title: '8. Fortune, Placements & Comptes (Suisse et Étranger)',
    items: [
      'Relevés fiscaux de l’intégralité de vos comptes bancaires (épargne, dépôt, courants) avec les soldes et intérêts au 31 décembre.',
      'Relevés de vos portefeuilles de courtage, titres, actions et crypto-monnaies au 31 décembre (avec historique des transactions).',
      'Attestation de la valeur de rachat de vos assurances-vie au 31 décembre.',
      'Véhicules : marque, modèle, année d’achat, prix d’acquisition et contrats de leasing.',
    ],
  },
  {
    title: '9. Frais professionnels',
    items: [
      'Abonnements de transports publics (CFF, réseaux locaux).',
      'Justificatifs de l’usage d’un véhicule privé (uniquement si l’utilisation est obligatoire pour le travail).',
      'Frais de repas hors domicile (nombre de jours mangés à l’extérieur).',
      'Factures de formations continues liées à votre emploi actuel.',
    ],
  },
  {
    title: '10. Dettes & Crédits (Au 31 décembre)',
    items: [
      'Attestations officielles de soldes et d’intérêts payés pour vos crédits privés, cartes de crédit, leasings ou prêts personnels.',
    ],
  },
  {
    title: '11. Délais légaux et Impératifs Suisses',
    items: [
      'Délai général : dépôt obligatoire entre le 31 mars et le 30 avril selon votre canton de domicile (prolongation possible sur internet).',
      'Impôt à la source / Frontaliers (TOU / DRIS) : la demande de rectification ou de taxation ordinaire doit impérativement être déposée au plus tard le 31 mars. Ce délai est de déchéance : passé cette date, aucune déduction ne pourra être récupérée et l’action est définitivement prescrite.',
      'Attention déclaration DRIS uniquement jusqu’au 31 mars pour récupérer pas pour déclarer.',
    ],
  },
];
const checklistItemCount = checklist.reduce((total, category) => total + category.items.length, 0);

const personalDetails = [
  'Prestation complète : Analyse de vos pièces, saisie, optimisation des déductions (3ème pilier, frais, immobilier) et vérification de la taxation finale.',
  'Indiquez votre canton : La fiscalité suisse ayant ses spécificités régionales, nous avons besoin de savoir où se situe votre domicile.',
  'Un expert dédié : Selon votre canton, un spécialiste local prend en charge votre dossier pour vous garantir un traitement parfaitement conforme et optimisé.',
];

const corporateDetails = [
  'Conformité cantonale et fédérale : Établissement de la déclaration d’impôt pour SA, Sàrl, et raisons individuelles.',
  'Gestion des provisions : Planification fiscale de vos investissements et amortissements.',
  'Clôture de comptes : Optimisation de la charge fiscale avant la clôture de l’exercice comptable.',
];

const testimonials = [
  {
    title: 'Ma paie gérée pour moins cher qu’un salarié à temps partiel. Enfin, je me concentre sur mon métier !',
    paragraphs: [
      '« Avant, le 28 du mois, c’était la course folle. Avec ma secrétaire, on souffrait : calculer les heures, les absences, déclarer les cas de maladie, les accidents, les allocations… sans parler des salaires et des cotisations sociales. Une journée entière de perdue chaque mois, avec le stress permanent de faire une erreur.',
      'Votre fiduciaire a été la solution à tous ces problèmes. Désormais, tout est géré avec une précision et une sérénité totale. Je retrouve du temps pour mon entreprise et mes clients.',
      'Pour toute question, j’ai une réponse rapide et claire, les questions urgentes sont résolues le jour même.',
      'Une écoute rare et une capacité à anticiper : Mon conseiller ne se contente pas de répondre il anticipe mes besoins et me guide dans mes décisions.',
    ],
    author: 'Fabio Ramirez',
  },
  {
    paragraphs: [
      'Pendant des années, j’ai géré avec ma femme, ma compta moi-même. C’était une source de stress permanente : peur de me tromper, angoisse devant un courrier des impôts, paperasse qui s’accumulait… Je perdais un temps fou que je n’accordais pas à mon entreprise.',
      'On avait une fiduciare mais sans communication ni soutien.',
      'La rencontre avec Fiduciaire Pfister a été une libération. Dès le premier audit, ils ont identifié des optimisations que j’ignorais totalement. Leur approche est simple : ils parlent un langage clair, sans jargon incompréhensible.',
      'Aujourd’hui, je dors serein. Je reçois des rapports clairs et réguliers sur la santé de mon entreprise. Ma conseillère, Madame Pfister, est toujours réactif et, surtout, proactif : c’est elle qui me contacte pour me proposer des stratégies.',
    ],
    author: 'Carlors restaurateur',
  },
  {
    paragraphs: [
      'Quand j’ai créé mon agence, ma passion, c’était le digital, pas la comptabilité. J’avais besoin de quelqu’un pour gérer l’administratif, mais surtout pour me guider dans mes décisions stratégiques.',
      'L’équipe de Fiduciaire Pfister a été incroyable. Ils ont su se rendre indispensable au-delà de la simple tenue des comptes. Ils m’ont aidée à construire mon business plan, à choisir le statut le plus adapté, et m’ont même orientée sur des décisions d’investissement.',
    ],
    author: 'Sophie, fondatrice d0une agence digital',
  },
];

const testimonialMarkup = testimonials.map(({ title, paragraphs, author }) => `
  <article class="pf-tax-source-testimonial">
    ${title ? `<h3>${title}</h3>` : ''}
    <div>${paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join('')}</div>
    <footer><span>—</span><cite>${author}</cite></footer>
  </article>
`).join('');

export const renderTaxOverviewPage = () => `
  <main class="pf-tax-page">
    <section class="pf-tax-hero" aria-labelledby="pf-tax-overview-title">
      <div class="container pf-container pf-tax-split pf-tax-hero__layout" data-motion-intro>
        <div class="pf-tax-hero__copy">
          <h1 id="pf-tax-overview-title">Fiscalité</h1>
          <p class="pf-tax-lead">La fiscalité suisse se distingue par sa complexité et ses spécificités cantonales. Notre équipe pluridisciplinaire vous garantit une conformité réglementaire totale et une optimisation fiscale rigoureuse, quel que soit votre canton de résidence.</p>
        </div>
        <figure class="pf-tax-photo pf-tax-hero__photo">
          <img src="${heroPhoto}" alt="Deux personnes échangent dans un bureau vitré" width="1156" height="1156" fetchpriority="high" />
        </figure>
      </div>
    </section>

    <section class="pf-tax-section" aria-labelledby="pf-tax-advice-title">
      <div class="container pf-container pf-tax-split pf-tax-reveal">
        <figure class="pf-tax-photo pf-tax-photo-pair__main">
          <img src="${auditPhoto}" alt="Entretien de conseil fiscal" loading="lazy" decoding="async" />
        </figure>
        <div>
          <h2 id="pf-tax-advice-title">Optimisation et conseil</h2>
          <h3 class="pf-tax-source-eyebrow">Expertise Fiscale</h3>
          <ul class="pf-tax-source-expertise">
            ${expertiseItems.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      </div>
    </section>

    <section class="pf-tax-section pf-tax-section--ivory" aria-labelledby="pf-tax-personal-title">
      <div class="container pf-container pf-tax-split pf-tax-reveal">
        <div>
          <h2 id="pf-tax-personal-title">Déclaration fiscale privé</h2>
          <p class="pf-tax-lead">Simplifiez votre déclaration annuelle et maximisez vos déductions fiscales.</p>
          <div class="pf-tax-source-features">
            ${personalDetails.map((item) => `<p>${item}</p>`).join('')}
          </div>
        </div>
        <figure class="pf-tax-photo pf-tax-personal__photo">
          <img src="${heroPhoto}" alt="Un entretien entre une cliente et son conseiller" loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>

    <section class="pf-tax-section" aria-labelledby="pf-tax-audit-title">
      <div class="container pf-container">
        <div class="pf-tax-audit pf-tax-reveal">
          <figure class="pf-tax-photo">
            <img src="${auditPhoto}" alt="Entretien de conseil fiscal" loading="lazy" decoding="async" />
          </figure>
          <div class="pf-tax-audit__copy">
            <h2 id="pf-tax-audit-title">Audit personalisé</h2>
            <h3>Fiscalité & Optimisation</h3>
            <p>La fiscalité suisse possède ses spécificités cantonales. Notre équipe pluridisciplinaire vous garantit une conformité totale et des économies d’impôts substantielles, quel que soit votre lieu de résidence.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="pf-tax-section pf-tax-section--ivory pf-tax-source-checklist-section" aria-labelledby="pf-tax-checklist-title">
      <div class="container pf-container">
        <h2 id="pf-tax-checklist-title">Check-list :</h2>
        <h3 class="pf-tax-source-intro">1. Informations personnelles et familiales</h3>
        <div class="pf-tax-source-progress">
          <p id="pf-tax-source-status" role="status">0 élément coché sur ${checklistItemCount}</p>
          <progress id="pf-tax-source-progress-bar" max="${checklistItemCount}" value="0" aria-label="Progression de la check-list"></progress>
          <button id="pf-tax-source-reset" class="btn pf-button pf-tax-reset" type="button" disabled>Réinitialiser la check-list</button>
        </div>
        <div class="pf-tax-source-checklist">
          ${checklist.map(({ title, items }, categoryIndex) => `
            <article>
              <h3>${title}</h3>
              <ul>${items.map((item, itemIndex) => `
                <li><label><input type="checkbox" value="${categoryIndex}-${itemIndex}" /><span>${item}</span></label></li>
              `).join('')}</ul>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="pf-tax-section" aria-labelledby="pf-tax-business-title">
      <div class="container pf-container">
        <h2 id="pf-tax-business-title">Déclaration fiscale personnes morales</h2>
        <p class="pf-tax-lead">Sécurisez la fiscalité de votre entreprise et optimisez vos résultats financiers.</p>
        <div class="pf-tax-source-corporate">
          ${corporateDetails.map((item) => `<article><p>${item}</p></article>`).join('')}
        </div>
      </div>
    </section>

    <section class="pf-tax-section pf-tax-section--ivory" aria-labelledby="pf-tax-testimonials-title">
      <div class="container pf-container">
        <h2 id="pf-tax-testimonials-title">Clients Témoignage</h2>
        <figure class="pf-tax-source-testimonial-photo">
          <img src="${testimonialPhoto}" alt="Témoignages clients" loading="lazy" decoding="async" />
        </figure>
        <div class="pf-tax-source-testimonials">${testimonialMarkup}</div>
      </div>
    </section>
  </main>
`;

export function setupTaxOverviewChecklist() {
  const section = document.querySelector('.pf-tax-source-checklist-section');
  if (!section) return;

  const checkboxes = [...section.querySelectorAll('input[type="checkbox"]')];
  const progress = section.querySelector('#pf-tax-source-progress-bar');
  const status = section.querySelector('#pf-tax-source-status');
  const reset = section.querySelector('#pf-tax-source-reset');
  const storageKey = 'pf-tax-overview-checklist-v1';

  try {
    const selected = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(selected)) {
      const checked = new Set(selected);
      checkboxes.forEach((checkbox) => { checkbox.checked = checked.has(checkbox.value); });
    }
  } catch {
    // The checklist remains usable when storage is unavailable.
  }

  function updateProgress(save = false) {
    const selected = checkboxes.filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value);
    const count = selected.length;
    progress.value = count;
    status.textContent = `${count} élément${count === 1 ? '' : 's'} coché${count === 1 ? '' : 's'} sur ${checklistItemCount}`;
    reset.disabled = count === 0;
    if (!save) return;
    try {
      if (count) localStorage.setItem(storageKey, JSON.stringify(selected));
      else localStorage.removeItem(storageKey);
    } catch {
      // The checklist remains usable when storage is unavailable.
    }
  }

  section.addEventListener('change', (event) => {
    if (event.target.matches('input[type="checkbox"]')) updateProgress(true);
  });
  reset.addEventListener('click', () => {
    checkboxes.forEach((checkbox) => { checkbox.checked = false; });
    updateProgress(true);
  });
  updateProgress();
}
