import heroPhoto from '../assets/salaires-rh/images/hero-salaires-rh.jpg';
import payrollPhoto from '../assets/salaires-rh/images/gestion-salaires.avif';
import compliancePhoto from '../assets/salaires-rh/images/conformite-rh.avif';
import documentsPhoto from '../assets/salaires-rh/images/documents-certificats.png';
import adminPhoto from '../assets/salaires-rh/images/administration-assurances.jpg';
import payrollIcon from '../assets/salaires-rh/icons/gestion-salaires.svg';
import complianceIcon from '../assets/salaires-rh/icons/conformite.svg';
import absencesIcon from '../assets/salaires-rh/icons/absences.svg';
import socialInsuranceIcon from '../assets/salaires-rh/icons/assurances-sociales.svg';
import hrAdviceIcon from '../assets/salaires-rh/icons/conseils-rh.svg';
import documentsIcon from '../assets/salaires-rh/icons/documents.svg';

const advantageIcons = {
  compliance: '<path d="M12 3 20 6v5.5c0 4.7-3.1 7.9-8 10.5-4.9-2.6-8-5.8-8-10.5V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-4.8"/>',
  time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  costs: '<ellipse cx="12" cy="7" rx="8" ry="3"/><path d="M4 7v5c0 1.7 3.6 3 8 3s8-1.3 8-3V7m-16 5v5c0 1.7 3.6 3 8 3 1.2 0 2.3-.1 3.3-.3"/>',
  tools: '<rect x="4" y="4" width="16" height="12" rx="2"/><path d="M2 20h20m-8-4 1 4m-6-4-1 4m1-11 2 2 4-4"/>',
};

const lineIcon = (name) => `
  <svg class="pf-salary-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    ${advantageIcons[name]}
  </svg>
`;

const advantages = [
  { key: 'advantage.accuracy', icon: 'compliance', title: 'Exactitude et conformité légale', text: 'Maîtrise des réglementations en vigueur : AVS, LPP, APG, impôt à la source et autres obligations sociales.' },
  { key: 'advantage.time', icon: 'time', title: 'Gain de temps et d’efficacité', text: 'Libérez-vous des tâches administratives chronophages et bénéficiez d’un accompagnement dans la préparation des contrôles.' },
  { key: 'advantage.costs', icon: 'costs', title: 'Réduction des coûts', text: 'Le tarif de l’externalisation de la paie peut être inférieur au coût d’une gestion interne complète.' },
  { key: 'advantage.tools', icon: 'tools', title: 'Outils performants', text: 'Des outils adaptés pour simplifier le traitement des salaires et assurer un suivi efficace.' },
];

const rhServices = [
  { key: 'rh.payroll', icon: payrollIcon, title: 'Gestion des salaires', text: 'Nous gérons vos salaires avec précision, incluant primes, congés et déclarations, pour un suivi sans souci.' },
  { key: 'rh.compliance', icon: complianceIcon, title: 'Conformité & optimisation', text: 'Nous assurons votre conformité légale et vous conseillons sur l’optimisation de vos charges et contrats.' },
  { key: 'rh.absences', icon: absencesIcon, title: 'Gestion des absences', text: 'Nous gérons les congés, maladies et autres absences pour garantir un suivi clair et précis de vos équipes.' },
  { key: 'rh.insurance', icon: socialInsuranceIcon, title: 'Assurances sociales', text: 'Nous gérons vos déclarations d’assurances sociales pour assurer conformité et tranquillité d’esprit.' },
  { key: 'rh.advice', icon: hrAdviceIcon, title: 'Conseils RH personnalisés', text: 'Nous vous accompagnons dans vos contrats de travail et la gestion de vos ressources humaines pour optimiser votre organisation.' },
  { key: 'rh.documents', icon: documentsIcon, title: 'Documents & certificats', text: 'Nous fournissons fiches de paie, certificats et attestations pour vos besoins administratifs, en plusieurs langues.' },
];

const serviceCard = ({ key, number, title, image, alt, bullets, wide = false, illustration = false }) => `
  <article class="pf-salary-service${wide ? ' pf-salary-service--wide' : ''} pf-salary-reveal">
    <figure class="pf-salary-service__visual${illustration ? ' pf-salary-service__visual--illustration' : ''}">
      <img src="${image}" alt="${alt}" data-salary-i18n-attr="alt:${key}.alt" loading="lazy" />
      <span>${number}</span>
    </figure>
    <div class="pf-salary-service__content">
      <h3 data-salary-i18n="${key}.title">${title}</h3>
      <div data-salary-i18n="${key}.body">${bullets}</div>
    </div>
  </article>
`;

export const renderSalaryPage = (contactPageUrl) => `
  <main class="pf-salary-page">
    <section class="pf-salary-hero" aria-labelledby="pf-salary-hero-title">
      <div class="container pf-container">
        <div class="pf-salary-hero__grid">
          <div class="pf-salary-hero__copy">
            <p class="pf-salary-kicker" data-salary-i18n="hero.kicker">Gestion salariale & accompagnement RH en Suisse romande</p>
            <h1 id="pf-salary-hero-title" data-salary-i18n="hero.title">Confiez votre gestion des salaires à des experts et concentrez-vous sur votre entreprise !</h1>
            <p class="pf-salary-hero__lead" data-salary-i18n="hero.lead">Externalisez vos traitements salariaux et vos démarches RH avec un accompagnement adapté à votre entreprise.</p>
            <a class="btn pf-button pf-button--primary" href="${contactPageUrl}" data-salary-i18n="hero.button">Demander un accompagnement</a>
          </div>
          <figure class="pf-salary-hero__visual">
            <img src="${heroPhoto}" alt="Conseillers financiers échangeant avec un client lors d’une réunion" data-salary-i18n-attr="alt:hero.alt" fetchpriority="high" />
            <figcaption>Salaires & ressources humaines</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="pf-salary-why pf-salary-section" aria-labelledby="pf-salary-why-title">
      <div class="container pf-container">
        <div class="pf-salary-section-heading pf-salary-reveal">
          <p class="pf-salary-kicker" data-salary-i18n="why.kicker">Pourquoi nous ?</p>
          <div class="pf-salary-section-heading__grid">
            <h2 id="pf-salary-why-title" data-salary-i18n="why.title">Pourquoi confier votre gestion salariale à nos experts ?</h2>
            <div>
              <p data-salary-i18n="why.intro">Salaires horaires, journaliers, à la commission, mensuels ou forfaitaires : confiez leur traitement à des experts dédiés.</p>
              <p data-salary-i18n="why.context">En Suisse romande, la gestion des salaires et des assurances sociales représente un domaine complexe et en constante évolution. Pour éviter les erreurs coûteuses et les pénalités, il est essentiel de s’entourer de professionnels qualifiés.</p>
            </div>
          </div>
        </div>
        <div class="pf-salary-why__layout">
          <div class="pf-salary-advantages">
            ${advantages.map((advantage) => `
              <article class="pf-salary-advantage pf-salary-reveal">
                <span class="pf-salary-advantage__icon">${lineIcon(advantage.icon)}</span>
                <div><h3 data-salary-i18n="${advantage.key}.title">${advantage.title}</h3><p data-salary-i18n="${advantage.key}.text">${advantage.text}</p></div>
              </article>
            `).join('')}
          </div>
          <figure class="pf-salary-why__visual pf-salary-reveal">
            <figcaption><span data-salary-i18n="why.visual.label">Un suivi rigoureux, à chaque étape</span><strong data-salary-i18n="why.visual.title">Votre sérénité, notre expertise.</strong></figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="pf-salary-services pf-salary-section" aria-labelledby="pf-salary-services-title">
      <div class="container pf-container">
        <div class="pf-salary-section-heading pf-salary-section-heading--center pf-salary-reveal">
          <p class="pf-salary-kicker" data-salary-i18n="services.kicker">Une gestion complète</p>
          <h2 id="pf-salary-services-title" data-salary-i18n="services.title">Salaires, obligations sociales et accompagnement RH</h2>
          <p data-salary-i18n="services.lead">Un soutien concret pour gérer les tâches courantes, préparer vos documents et suivre vos démarches.</p>
        </div>
        <div class="pf-salary-service-grid">
          ${serviceCard({
            key: 'service.payroll', number: '01', title: 'Gestion complète et RH', image: payrollPhoto,
            alt: 'Échange professionnel lors d’une réunion de conseil',
            bullets: '<ul><li>Intégration des heures supplémentaires, primes, commissions, bonus et indemnités.</li><li>Calcul des congés payés et suivi des absences : maladie, maternité et paternité.</li><li>Déclarations aux assurances sociales : AVS, AC, APG et LAA.</li><li>Préparation du paiement des salaires et des cotisations aux autorités compétentes.</li></ul>',
          })}
          ${serviceCard({
            key: 'service.compliance', number: '02', title: 'Conformité et accompagnement RH', image: compliancePhoto,
            alt: 'Deux collègues travaillant ensemble sur un projet au bureau',
            bullets: '<ul><li>Veille législative et prise en compte des évolutions réglementaires.</li><li>Conseils RH : contrats de travail, licenciements et optimisation des charges.</li><li>Gestion des avantages en nature et des déductions fiscales.</li></ul>',
          })}
          ${serviceCard({
            key: 'service.documents', number: '03', title: 'Documents et certificats', image: documentsPhoto, illustration: true,
            alt: 'Illustration de la conformité et des documents administratifs',
            bullets: '<ul><li>Fiches de paie disponibles en français, anglais, allemand et italien.</li><li>Certificats de salaire en fin d’année ou lors d’un départ.</li><li>Préparation des documents nécessaires aux contrôles de chantier.</li><li>Attestations et demandes de numéro AVS.</li></ul>',
          })}
          ${serviceCard({
            key: 'service.admin', number: '04', title: 'Services administratifs et assurances sociales', image: adminPhoto, wide: true,
            alt: 'Préparation de documents et suivi administratif d’une entreprise',
            bullets: `<div class="pf-salary-admin-grid">
              <div><h4>Démarches administratives</h4><ul><li>Domiciliation dès CHF 50.</li><li>Demande d’autorisation de travail pour indépendants.</li><li>Déclaration d’activité indépendante auprès de la caisse AVS, PC Fam ou OCAS, selon le canton.</li><li>Inscription de votre entreprise à l’impôt à la source.</li><li>Accompagnement concernant l’assurance responsabilité civile (RC).</li></ul></div>
              <div><h4>Affiliations sociales</h4><ul><li>Suva ou autre assureur LAA : accidents professionnels (AAP) et non professionnels (AANP), selon la situation.</li><li>LPP : prévoyance professionnelle.</li><li>IJM : assurance perte de gain, selon les prestations concernées.</li></ul></div>
              <p class="pf-salary-admin-note">Les démarches et affiliations peuvent varier selon le canton et la situation de chaque entreprise.</p>
            </div>`,
          })}
        </div>
      </div>
    </section>

    <section class="pf-salary-rh pf-salary-section" aria-labelledby="pf-salary-rh-title">
      <div class="container pf-container">
        <div class="pf-salary-section-heading pf-salary-reveal">
          <p class="pf-salary-kicker" data-salary-i18n="rh.kicker">Nos services RH</p>
          <h2 id="pf-salary-rh-title" data-salary-i18n="rh.title">Un accompagnement qui suit la vie de votre entreprise</h2>
        </div>
        <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3 g-xl-4">
          ${rhServices.map((service, index) => `
            <div class="col pf-salary-reveal">
              <article class="pf-salary-rh-card h-100">
                <span class="pf-salary-rh-card__icon"><img src="${service.icon}" alt="" loading="lazy" /></span>
                <p class="pf-salary-rh-card__number">0${index + 1}</p>
                <h3 data-salary-i18n="${service.key}.title">${service.title}</h3>
                <p data-salary-i18n="${service.key}.text">${service.text}</p>
              </article>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="pf-salary-final-cta" aria-labelledby="pf-salary-final-title">
      <div class="container pf-container">
        <div class="pf-salary-final-cta__inner pf-salary-reveal">
          <div>
            <p class="pf-salary-kicker" data-salary-i18n="cta.kicker">Fiduciaire Pfister</p>
            <h2 id="pf-salary-final-title" data-salary-i18n="cta.title">Simplifiez votre gestion salariale dès aujourd’hui.</h2>
            <p data-salary-i18n="cta.text">Confiez vos obligations salariales et administratives à nos experts. Nous vous accompagnons avec rigueur et des solutions adaptées à votre entreprise.</p>
          </div>
          <a class="btn pf-button pf-button--primary" href="${contactPageUrl}" data-salary-i18n="cta.button">Contactez nos experts</a>
        </div>
      </div>
    </section>
  </main>
`;
