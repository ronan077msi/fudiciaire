import heroPhoto from '../assets/img_facturation.jpg';
import meetingPhoto from '../assets/img_entretien.jpg';
import './styles/comptabilite.scss';

const services = [
  ['Création, transformation et liquidation', 'Accompagnement dans les différentes étapes de la vie de votre entreprise : création, modification de structure, assainissement et liquidation.'],
  ['Contrôle comptable et optimisation', 'Vérification de votre comptabilité, analyse des opérations et accompagnement dans l’amélioration de votre organisation comptable et financière.'],
  ['Établissement des comptes annuels', 'Préparation du bilan, du compte de résultat et des annexes, selon les exigences applicables à votre entreprise.'],
  ['Domiciliation, gérance et administration', 'Accompagnement administratif, domiciliation d’entreprise et prestations de gérance selon vos besoins.'],
  ['Facturation et secrétariat', 'Gestion de la facturation, soutien au secrétariat et prise en charge de tâches administratives pour faciliter votre quotidien.'],
  ['Analyse financière et conseil en gestion', 'Analyse des résultats, élaboration de tableaux de bord, conseil en pilotage et préparation de prévisionnels financiers et de business plans.'],
];

export const renderAccountingPage = (contactPageUrl) => `
  <main class="pf-accounting">
    <section class="pf-accounting-hero" aria-labelledby="pf-accounting-title">
      <div class="container pf-container pf-accounting-split">
        <div>
          <p class="pf-eyebrow"><span></span> Comptabilité</p>
          <h1 id="pf-accounting-title">Comptabilité et comptes annuels en Suisse</h1>
          <p class="pf-accounting-lead">Nous organisons votre tenue comptable, suivons vos opérations et préparons vos comptes annuels selon le mandat convenu.</p>
          <a class="btn pf-button pf-button--primary" href="#services-comptables">Découvrir nos services comptables</a>
        </div>
        <figure class="pf-accounting-photo">
          <img src="${heroPhoto}" alt="Trois professionnels examinent ensemble un dossier et des graphiques financiers" width="740" height="493" fetchpriority="high" />
        </figure>
      </div>
    </section>

    <section class="pf-accounting-section" id="cabinet" aria-labelledby="pf-accounting-about">
      <div class="container pf-container pf-accounting-about pf-accounting-reveal">
        <div>
          <h2 id="pf-accounting-about">À propos de nous</h2>
          <p class="pf-accounting-statement">Vous vous concentrez sur votre activité. Nous vous accompagnons dans sa gestion.</p>
        </div>
        <div class="pf-accounting-copy">
          <p>Chez <strong>Fiduciaire Pfister et Fiduciaire A – Z Solutions sàrl</strong>, nous accompagnons les entrepreneurs et les entreprises dans la gestion comptable, administrative et financière de leur activité.</p>
          <p>Nous adaptons notre accompagnement à votre structure, à votre organisation et à vos objectifs. De la tenue comptable à l’établissement des comptes annuels, en passant par le suivi administratif et le conseil en gestion, nous vous aidons à prendre des décisions éclairées.</p>
          <p>Notre connaissance de l’environnement économique et réglementaire suisse nous permet de vous accompagner avec rigueur, disponibilité et proximité.</p>
        </div>
      </div>
    </section>

    <section class="pf-accounting-section pf-accounting-contact" aria-labelledby="pf-accounting-contact">
      <div class="container pf-container pf-accounting-contact__layout">
        <div>
          <h2 id="pf-accounting-contact">Parlons de votre entreprise</h2>
          <p>Vous recherchez un partenaire pour votre comptabilité ou votre gestion administrative ? Échangeons sur vos besoins pour trouver les solutions adaptées à votre entreprise.</p>
        </div>
        <div class="pf-accounting-contact__actions">
          <a class="btn pf-button pf-button--light" href="${contactPageUrl}">Nous contacter</a>
          <a class="pf-accounting-phone" href="tel:+41212184118">Appelez-nous au +41 21 218 41 18</a>
        </div>
      </div>
    </section>

    <section class="pf-accounting-section pf-accounting-services" id="services-comptables" aria-labelledby="pf-accounting-services">
      <div class="container pf-container pf-accounting-reveal">
        <div class="pf-accounting-services__intro">
          <h2 id="pf-accounting-services">Nos services comptables</h2>
          <p class="pf-accounting-lead">Des prestations complémentaires pour assurer le suivi, la fiabilité et le développement de votre entreprise.</p>
        </div>
        <ol class="pf-accounting-services__list">
          ${services.map(([title, description], index) => `
            <li>
              <span aria-hidden="true" class="pf-accounting-services__number">${String(index + 1).padStart(2, '0')}</span>
              <div><h3>${title}</h3><p>${description}</p></div>
            </li>
          `).join('')}
        </ol>
        <p class="pf-accounting-services__conclusion">Anticipez vos besoins, maîtrisez vos chiffres et prenez vos décisions avec davantage de visibilité.</p>
      </div>
    </section>

    <section class="pf-accounting-section" id="equipe" aria-labelledby="pf-accounting-team">
      <div class="container pf-container pf-accounting-split pf-accounting-team pf-accounting-reveal">
        <figure class="pf-accounting-photo">
          <img src="${meetingPhoto}" alt="Deux personnes échangent autour d’un dossier lors d’un entretien" width="740" height="493" loading="lazy" decoding="async" />
        </figure>
        <div>
          <h2 id="pf-accounting-team">Des interlocuteurs à votre écoute</h2>
          <div class="pf-accounting-copy">
            <p>Derrière chaque prestation, il y a un accompagnement humain et une attention portée à votre situation.</p>
            <p>Chez Fiduciaire Pfister et Fiduciaire A – Z Solutions sàrl, nous privilégions une relation de proximité fondée sur l’écoute, la rigueur et la confiance. Nous prenons le temps de comprendre vos besoins pour vous orienter vers les prestations les plus adaptées.</p>
          </div>
          <p class="pf-accounting-team__prompt">Vous avez un projet ou une question ? Échangeons ensemble.</p>
          <a class="btn pf-button pf-button--primary" href="${contactPageUrl}">Contactez notre équipe</a>
        </div>
      </div>
    </section>
  </main>
`;
