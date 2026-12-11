import heroPhoto from '../assets/fiduciaire.webp';
import './styles/fiscalite.scss';

export const renderTaxOverviewPage = (contactPageUrl, { taxReturnPageUrl, europeGuideUrl }) => {
  const contactFormUrl = `${contactPageUrl}#pfContactForm`;
  const services = [
    {
      title: "Déclaration d'impôt",
      description: 'Nous vérifions vos justificatifs et les déductions applicables. Nous préparons ensuite votre déclaration.',
      label: 'Découvrir la déclaration d’impôt',
      href: taxReturnPageUrl,
    },
    {
      title: 'TVA',
      description: 'Nous vérifions vos obligations de TVA et vous accompagnons dans la préparation et le suivi de vos décomptes.',
      label: 'Parler de la TVA',
      href: contactFormUrl,
      guideUrl: europeGuideUrl,
    },
    {
      title: 'Réclamations',
      description: 'Nous examinons votre taxation. Lorsque les éléments justifient une réclamation, nous préparons la démarche avec vous.',
      label: 'Discuter d’une réclamation',
      href: contactFormUrl,
    },
    {
      title: 'Représentation auprès de l’administration fiscale',
      description: 'Nous préparons les réponses et suivons les demandes de l’administration fiscale. Nous vous représentons dans le cadre du mandat convenu.',
      label: 'Parler de représentation fiscale',
      href: contactFormUrl,
    },
  ];

  return `
    <main class="pf-tax-page">
      <section class="pf-tax-hero" aria-labelledby="pf-tax-overview-title">
        <div class="container pf-container pf-tax-split pf-tax-hero__layout" data-motion-intro>
          <div class="pf-tax-hero__copy">
            <h1 id="pf-tax-overview-title">Fiscalité</h1>
            <p class="pf-tax-lead">Particuliers ou entreprises, nous gérons vos obligations fiscales en Suisse avec rigueur, dans le respect des délais et du cadre légal.</p>
            <div class="pf-tax-actions">
              <a class="btn pf-button pf-button--primary" href="${contactPageUrl}">Prendre rendez-vous</a>
            </div>
          </div>
          <figure class="pf-tax-photo pf-tax-hero__photo">
            <img src="${heroPhoto}" alt="Deux personnes échangent dans un bureau vitré" width="1156" height="1156" fetchpriority="high" />
          </figure>
        </div>
      </section>
      <section class="pf-tax-section" aria-labelledby="pf-tax-offers-title">
        <div class="container pf-container">
          <h2 id="pf-tax-offers-title" data-motion-reveal>Nos prestations fiscales</h2>
          <div class="pf-tax-offers">
            ${services.map(({ title, description, label, href, guideUrl }) => `
              <article>
                <h3>${title}</h3>
                <p>${description}</p>
                ${guideUrl ? `<p><a class="pf-text-link" lang="fr-CH" hreflang="fr-CH" href="${guideUrl}">Guide TVA e-commerce pour vendre dans l’UE</a></p>` : ''}
                <a class="btn pf-button pf-button--light" href="${href}">${label}</a>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    </main>
  `;
};
