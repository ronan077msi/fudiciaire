import heroPhoto from '../assets/aucceille.jpeg';
import meetingPhoto from '../assets/a-propos-rencontre.webp';
import controlsPhoto from '../assets/gestion-analyse.webp';
import './styles/comptabilite.scss';

const services = [
  ['Création, transformation et liquidation', 'Nous vous accompagnons aux étapes clés de votre entreprise, de la création à la liquidation, y compris les modifications de structure et l’assainissement.'],
  ['Contrôle comptable et optimisation', 'Nous vérifions vos comptes et analysons vos opérations. Nous recommandons des améliorations pour votre organisation comptable et financière.'],
  ['Établissement des comptes annuels', 'Nous préparons le bilan, le compte de résultat et les annexes selon les exigences applicables à votre entreprise.'],
  ['Domiciliation, gérance et administration', 'Accompagnement administratif, domiciliation d’entreprise et prestations de gérance selon vos besoins.'],
  ['Facturation et secrétariat', 'Nous préparons vos factures et effectuons les travaux de secrétariat prévus dans votre mandat.'],
  ['Analyse financière et conseil en gestion', 'Nous analysons vos résultats, construisons vos tableaux de bord et préparons vos prévisions financières et vos business plans. Vous disposez de repères pour piloter votre activité.'],
];

export const renderAccountingPage = (contactPageUrl, { toolsCarouselMarkup = '' } = {}) => `
  <main class="pf-accounting">
    <section class="pf-accounting-hero" aria-labelledby="pf-accounting-title">
      <div class="container pf-container pf-accounting-split" data-motion-intro>
        <div>
          <p class="pf-eyebrow"><span></span> Comptabilité</p>
          <h1 id="pf-accounting-title">Comptabilité et comptes annuels</h1>
          <p class="pf-accounting-lead">Nous tenons votre comptabilité, suivons vos opérations et préparons vos comptes annuels selon le mandat convenu.</p>
          <a class="btn pf-button pf-button--primary" href="#services-comptables">Découvrir nos services comptables</a>
        </div>
        <figure class="pf-accounting-photo">
          <img src="${heroPhoto}" alt="Deux personnes examinent des documents devant un ordinateur portable" width="1376" height="768" fetchpriority="high" />
        </figure>
      </div>
    </section>

    <section class="pf-accounting-section" id="cabinet" aria-labelledby="pf-accounting-about">
      <div class="container pf-container pf-accounting-about pf-accounting-reveal">
        <div>
          <h2 id="pf-accounting-about">À propos de nous</h2>
          <p class="pf-accounting-statement">Nous examinons avec vous ce que vos comptes révèlent sur les charges et le résultat de votre entreprise.</p>
        </div>
        <div class="pf-accounting-copy">
          <p>Chez <strong>Fiduciaire Pfister et Fiduciaire A – Z Solutions sàrl</strong>, nous accompagnons les entrepreneurs et les entreprises dans la gestion comptable, administrative et financière de leur activité.</p>
          <p>Nous adaptons le suivi à votre organisation et à vos objectifs. Nous tenons vos comptes, préparons les comptes annuels et assurons le suivi administratif selon le mandat. Nos analyses éclairent vos décisions de gestion.</p>
          <p>Notre connaissance de l’environnement économique et réglementaire suisse nous permet de vous accompagner avec rigueur, disponibilité et proximité.</p>
        </div>
      </div>
    </section>

    <section class="pf-accounting-section pf-accounting-contact" aria-labelledby="pf-accounting-contact">
      <div class="container pf-container pf-accounting-contact__layout">
        <div>
          <h2 id="pf-accounting-contact">Parlons de votre entreprise</h2>
          <p>Nous définissons avec vous les tâches à confier et le suivi à mettre en place.</p>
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
          <h2 id="pf-accounting-services" data-motion-reveal>Nos services comptables</h2>
          <p class="pf-accounting-lead">Nous tenons vos comptes à jour et vous donnons les éléments nécessaires pour suivre votre activité.</p>
        </div>
        <ol class="pf-accounting-services__list">
          ${services.map(([title, description], index) => `
            <li>
              <span aria-hidden="true" class="pf-accounting-services__number">${String(index + 1).padStart(2, '0')}</span>
              <div><h3>${title}</h3><p>${description}</p></div>
            </li>
          `).join('')}
        </ol>
        <p class="pf-accounting-services__conclusion">Appuyez vos décisions sur des comptes suivis et des prévisions claires.</p>
      </div>
    </section>

    ${toolsCarouselMarkup}

    <section class="pf-accounting-section pf-accounting-collection" id="collecte" aria-labelledby="pf-collection-title">
      <div class="container pf-container">
        <div class="pf-accounting-collection__intro">
          <h2 id="pf-collection-title">Simplifiez-vous la vie : arrêtez de classer et de trier vos papiers !</h2>
          <p class="pf-accounting-lead">Ne perdez plus vos soirées ou vos week-ends à ranger vos justificatifs avant de les envoyer à la fiduciaire. Mettez tout en vrac dans un carton, un classeur ou une enveloppe : nous nous occupons du reste.</p>
          <h3>Comment ça marche ?</h3>
        </div>
        <ol class="pf-accounting-collection__steps">
          <li>
            <h3>1. Collecte sécurisée à votre convenance</h3>
            <p>Contactez-nous simplement pour fixer le jour et l'heure de passage qui vous arrangent. Nous récupérons vos cartons, classeurs ou enveloppes en main propre contre signature pour une sécurité totale.</p>
          </li>
          <li>
            <h3>2. Numérisation, classement et archivage en Suisse à partir de CHF 15.– / mois</h3>
            <p>Nous trions, scannons et classons l'ensemble de vos documents à partir de CHF 15.– / mois (facturation au temps réel à CHF 45.– / heure ; à titre indicatif, 1 heure suffit généralement pour traiter l'équivalent d'un classeur et d'une grande enveloppe de tickets). Vos archives numériques sont stockées exclusivement en Suisse et conservées pendant 10 ans selon les exigences légales.</p>
          </li>
          <li>
            <h3>3. Prise en charge complète par nos comptables</h3>
            <div class="pf-accounting-collection__coverage">
              <h4>Prise en charge de dossiers & Zones d'intervention</h4>
              <p>Nous adaptons notre mode de fonctionnement à vos préférences :</p>
              <ul>
                <li>Collecte de documents sur place et rendez-vous en présentiel : Intervention rapide à Lausanne, Crissier, dans tout l'Ouest lausannois, à Genève et sur l'ensemble de l'Arc lémanique (Morges, Nyon, Rolle, Vevey, Montreux).</li>
                <li>Gestion digitale sécurisée (100 % à distance ou par courrier) : Prise en charge complète de vos dossiers dans toute la Suisse :
                  <ul>
                    <li>Suisse romande : Vaud (VD), Genève (GE), Valais (VS), Fribourg (FR), Neuchâtel (NE), Jura (JU).</li>
                    <li>Suisse alémanique & bilingue : Berne (BE), Bâle-Ville (BS), Bâle-Campagne (BL), Zurich (ZH), Argovie (AG), Lucerne (LU), Zoug (ZG), Saint-Gall (SG), etc.</li>
                  </ul>
                </li>
              </ul>
            </div>
          </li>
        </ol>
        <a class="btn pf-button pf-button--primary" href="${contactPageUrl}?sujet=collecte#pfContactForm">Demander une collecte</a>
      </div>
    </section>

    <section class="pf-accounting-section" id="controles-officiels" aria-labelledby="pf-accounting-controls-title">
      <div class="container pf-container">
        <div class="pf-expertise-card pf-accounting-split pf-accounting-controls">
          <figure class="pf-service-art">
            <img src="${controlsPhoto}" alt="Des graphiques financiers imprimés à côté d’un ordinateur portable" width="880" height="880" loading="lazy" decoding="async" />
          </figure>
          <div>
            <h2 id="pf-accounting-controls-title">Accompagnement & Sérénité lors de vos contrôles officiels</h2>
            <p>Ne restez jamais seul face aux administrations. En cas de contrôle dans le canton de Vaud ou au niveau fédéral, notre fiduciaire assure la préparation de vos dossiers, la représentation et la défense de vos intérêts auprès des autorités compétentes :</p>
            <ul>
              <li><strong>Inspection du travail (Canton de Vaud)</strong> : contrôle des conditions d'engagement, des horaires et de la conformité légale.</li>
              <li><strong>Commissions paritaires (CCT)</strong> : vérification des salaires minimums et respect des conventions collectives de travail.</li>
              <li><strong>Administration fédérale des contributions (AFC)</strong> : révision TVA et contrôles fiscaux fédéraux.</li>
              <li><strong>Administration cantonale des impôts (ACI Vaud) & AVS</strong> : justification des décomptes sociaux et fiscaux.</li>
            </ul>
            <p>Votre comptabilité est défendue par des spécialistes, pour une tranquillité d'esprit totale.</p>
            <a class="btn pf-button pf-button--primary" href="${contactPageUrl}">Prendre rendez-vous</a>
          </div>
        </div>
      </div>
    </section>

    <section class="pf-accounting-section pf-accounting-contact pf-accounting-integrations" id="encaissements" aria-labelledby="pf-accounting-integrations-title">
      <div class="container pf-container pf-accounting-contact__layout">
        <div>
          <h2 id="pf-accounting-integrations-title">Shopify, TWINT, SumUp, Uber Eats… Ne ressaisissez plus vos ventes.</h2>
          <p>Notre fiduciaire relie directement vos outils d'encaissement à votre comptabilité dans notre Cloud sécurisé. Zéro paperasse, TVA maîtrisée et suivi en temps réel.</p>
        </div>
        <div>
          <a class="btn pf-button pf-button--light" href="${contactPageUrl}">Prenons rendez-vous pour en parler</a>
        </div>
      </div>
    </section>

    <section class="pf-accounting-section" id="equipe" aria-labelledby="pf-accounting-team">
      <div class="container pf-container pf-accounting-split pf-accounting-team pf-accounting-reveal">
        <figure class="pf-accounting-photo">
          <img src="${meetingPhoto}" alt="Trois personnes échangent autour de documents lors d’une réunion" width="626" height="417" loading="lazy" decoding="async" />
        </figure>
        <div>
          <h2 id="pf-accounting-team">Des interlocuteurs à votre écoute</h2>
          <div class="pf-accounting-copy">
            <p>Notre équipe suit votre dossier et répond à vos questions sur les prestations convenues.</p>
            <p>Chez Fiduciaire Pfister et Fiduciaire A – Z Solutions sàrl, nous examinons vos besoins dès le premier échange. Nous vous indiquons les prestations adaptées à votre entreprise.</p>
          </div>
          <p class="pf-accounting-team__prompt">Vous avez un projet ou une question ? Échangeons ensemble.</p>
          <a class="btn pf-button pf-button--primary" href="${contactPageUrl}">Contactez notre équipe</a>
        </div>
      </div>
    </section>
  </main>
`;
