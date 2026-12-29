import heroPhoto from '../assets/fiduciaire.webp';
import './styles/fiscalite.scss';

export const renderTaxOverviewPage = (contactPageUrl, { taxReturnPageUrl, europeGuideUrl }) => {
  const contactFormUrl = `${contactPageUrl}#pfContactForm`;
  const services = [
    {
      title: 'Déclarations fiscales',
      description: 'Nous préparons les déclarations des particuliers et des entreprises en tenant compte de leur situation, de leur activité et des règles applicables dans le canton concerné.',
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
      title: 'Conseil fiscal et prévoyance',
      description: 'Nous vous conseillons sur les questions fiscales liées à votre activité, à votre retraite et à votre prévoyance. Nous examinons aussi les questions de sécurité sociale liées à votre statut.',
      label: 'Parler de conseil fiscal',
      href: contactFormUrl,
    },
    {
      title: 'Réclamations et recours',
      description: 'Nous examinons votre décision de taxation. Si votre dossier présente des motifs de contestation, nous préparons avec vous la démarche adaptée.',
      label: 'Discuter d’une réclamation',
      href: contactFormUrl,
    },
    {
      title: 'Représentation auprès de l’administration fiscale',
      description: 'Nous préparons les réponses et suivons les demandes de l’administration fiscale. Nous vous représentons dans le cadre du mandat convenu.',
      label: 'Parler de représentation fiscale',
      href: contactFormUrl,
    },
    {
      title: 'Fiscalité des entreprises',
      description: 'Nous accompagnons les entreprises dans leurs déclarations fiscales et l’analyse de leurs provisions, investissements et amortissements, selon leur situation et le mandat convenu.',
      label: 'Parler de la fiscalité de mon entreprise',
      href: contactFormUrl,
    },
  ];

  return `
    <main class="pf-tax-page">
      <section class="pf-tax-hero" aria-labelledby="pf-tax-overview-title">
        <div class="container pf-container pf-tax-split pf-tax-hero__layout" data-motion-intro>
          <div class="pf-tax-hero__copy">
            <h1 id="pf-tax-overview-title">Fiscalité en Suisse</h1>
            <p class="pf-tax-lead">Nous accompagnons les particuliers, les indépendants et les entreprises dans leurs obligations fiscales dans tous les cantons suisses. Chaque conseil tient compte de votre situation, de votre activité et du canton concerné.</p>
            <div class="pf-tax-actions">
              <a class="btn pf-button pf-button--primary" href="${contactPageUrl}">Parler de ma situation fiscale</a>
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
                ${guideUrl ? `<p><a class="pf-text-link" href="${guideUrl}">Guide TVA e-commerce pour vendre dans l’UE</a></p>` : ''}
                <a class="btn pf-button pf-button--light" href="${href}">${label}</a>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    </main>
  `;
};
