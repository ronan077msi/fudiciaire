import auditPhoto from '../assets/img_audit.jpeg';
import reviewPhoto from '../assets/gestion-analyse.webp';
import './styles/audit.scss';

const benefits = [
  ['Fiabiliser vos informations financières', 'Nous vérifions la cohérence des données comptables sur lesquelles vous fondez vos décisions.'],
  ['Identifier les risques et les anomalies', 'Nous relevons les incohérences et les fragilités dans vos processus financiers et administratifs.'],
  ['Améliorer votre organisation interne', 'Nous évaluons vos procédures, vos méthodes de travail et la répartition des responsabilités. Vous savez où ajuster votre organisation.'],
  ['Prendre des décisions éclairées', 'Nous clarifions votre situation financière, les pratiques solides et les améliorations à engager.'],
];

const steps = [
  ['Comprendre votre organisation', 'Nous échangeons avec vous sur votre activité, vos objectifs, votre organisation et vos contraintes.'],
  ['Examiner les informations', 'Nous étudions les documents disponibles et les processus convenus. Nous relevons les écarts et les risques.'],
  ['Présenter les constats', 'Nous vous expliquons nos constats. Vous voyez quelles pratiques conserver et lesquelles améliorer.'],
  ['Recommander des améliorations', 'Nous recommandons des actions adaptées à votre organisation pour renforcer le suivi de votre activité.'],
];

const audiences = [
  ['Entrepreneurs et indépendants', 'Prenez du recul sur votre gestion, comprenez mieux vos résultats et structurez vos démarches administratives et comptables.'],
  ['Petites et moyennes entreprises', 'Améliorez vos procédures internes, renforcez votre suivi financier et clarifiez les responsabilités au sein de votre organisation.'],
  ['Entreprises en développement', 'Identifiez les points de vigilance liés à la croissance et adaptez vos méthodes de gestion à vos nouveaux besoins.'],
];

const commitments = [
  ['Une approche personnalisée', 'Une analyse adaptée à votre structure et à vos besoins.'],
  ['Des constats compréhensibles', 'Des observations expliquées avec clarté et transparence.'],
  ['Des recommandations pratiques', 'Des pistes d’amélioration pensées pour être utiles à votre organisation.'],
];

const questions = [
  ['Quelle est la différence entre un audit et une tenue comptable ?', 'La tenue comptable consiste à enregistrer et à organiser les opérations financières. Un examen analytique étudie la cohérence de ces informations, vos procédures et les éventuels points de vigilance.'],
  ['Une petite entreprise a-t-elle besoin d’un audit ?', 'Même une petite structure peut bénéficier d’un examen de sa gestion pour mieux comprendre ses résultats, vérifier certaines procédures et repérer des améliorations possibles.'],
  ['Quels documents faut-il préparer ?', 'Nous précisons les pièces à réunir selon la mission. Il peut s’agir des comptes annuels, des journaux comptables, des justificatifs, des relevés financiers ou des procédures internes.'],
  ['Combien de temps dure un audit ?', 'Nous précisons la durée après un premier échange. Elle dépend de la taille de votre entreprise, de son organisation et du périmètre de la mission.'],
  ['L’accompagnement comprend-il des recommandations ?', 'Oui. Nous présentons les constats de manière compréhensible et proposons des pistes d’amélioration adaptées aux besoins identifiés.'],
];

const renderExplanations = (items) => items.map(([title, text]) => `<div><h3>${title}</h3><p>${text}</p></div>`).join('');

export const renderAuditPage = (contactPageUrl, { accountingPageUrl, taxPageUrl, salaryPageUrl }) => `
  <main class="pf-audit">
    <section class="pf-audit-hero" aria-labelledby="pf-audit-title">
      <div class="container pf-container pf-audit-split" data-motion-intro>
        <div>
          <p class="pf-eyebrow"><span></span> Audit et analyse</p>
          <h1 id="pf-audit-title">Un regard indépendant pour mieux maîtriser votre entreprise</h1>
          <p class="pf-audit-lead">Nous examinons vos processus comptables, financiers et administratifs. Nous relevons les risques et les incohérences pour vous donner une lecture claire de votre organisation.</p>
          <div class="pf-audit-actions">
            <a class="btn pf-button pf-button--primary" href="${contactPageUrl}">Demander un accompagnement</a>
            <a class="pf-text-link" href="#prestations-audit">Découvrir nos prestations <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure class="pf-audit-photo">
          <img src="${auditPhoto}" alt="Quatre personnes examinent des graphiques autour d’une table de réunion" width="1376" height="768" fetchpriority="high" />
        </figure>
      </div>
    </section>

    <section class="pf-audit-section" aria-labelledby="pf-audit-benefits">
      <div class="container pf-container pf-audit-benefits pf-audit-reveal">
        <div>
          <p class="pf-eyebrow"><span></span> Pourquoi réaliser un audit ?</p>
          <h2 id="pf-audit-benefits">Mieux comprendre votre entreprise pour mieux la piloter</h2>
          <p>Quand votre activité se développe, les opérations financières et administratives se multiplient. Nous examinons vos pratiques pour repérer les risques et définir les améliorations à engager.</p>
        </div>
        <div class="pf-audit-rule-grid">${renderExplanations(benefits)}</div>
      </div>
    </section>

    <section class="pf-audit-section pf-audit-ivory" id="prestations-audit" aria-labelledby="pf-audit-services">
      <div class="container pf-container pf-audit-reveal">
        <div class="pf-audit-heading">
          <p class="pf-eyebrow"><span></span> Nos prestations d’audit et d’analyse</p>
          <h2 id="pf-audit-services" data-motion-reveal>Des analyses adaptées aux réalités de votre entreprise</h2>
          <p>Nous fixons avec vous le périmètre de la mission selon votre structure, vos contraintes et vos objectifs. Nous concentrons l’analyse sur les risques et les procédures qui influent sur votre gestion.</p>
        </div>
        <div class="pf-audit-services">
          <article class="pf-expertise-card">
            <h3>Audit fiscal et patrimonial gratuit</h3>
            <p>Nous analysons vos impôts, votre prévoyance et vos liquidités pour dégager des pistes d’optimisation. Nous vous mettons en relation avec des banques privées suisses de premier plan pour valoriser durablement votre capital.</p>
          </article>
          <article class="pf-expertise-card">
            <h3>Analyse de gestion &amp; optimisation des coûts <small>(tarif horaire)</small></h3>
            <p>Nous examinons vos comptes, vos charges et votre organisation en toute indépendance. Notre analyse vous indique où réduire vos dépenses et comment améliorer la rentabilité et le suivi de votre activité.</p>
          </article>
          <article class="pf-expertise-card">
            <h3>Financement &amp; hypothèques</h3>
            <p><em>Votre hypothèque arrive à échéance dans les 18 prochains mois ?</em></p>
            <p>Pour un achat immobilier, des locaux commerciaux ou un renouvellement d’hypothèque, nous vous mettons directement en relation avec des banques privées suisses pour rechercher des conditions privilégiées.</p>
          </article>
        </div>
        <p class="pf-audit-scope"><strong>Périmètre des missions.</strong> Fiduciaire Pfister et Fiduciaire A – Z Solutions sàrl proposent ici des prestations d’analyse et de conseil. Pour une révision légale ou un contrôle restreint, adressez-vous à un organe de révision disposant de l’agrément requis.</p>
      </div>
    </section>

    <section class="pf-audit-section" aria-labelledby="pf-audit-method">
      <div class="container pf-container pf-audit-reveal">
        <div class="pf-audit-heading">
          <h2 id="pf-audit-method">Une démarche structurée, de l’analyse aux recommandations</h2>
        </div>
        <ol class="pf-audit-steps">
          ${steps.map(([title, text], index) => `
            <li><span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><div><h3>${title}</h3><p>${text}</p></div></li>
          `).join('')}
        </ol>
      </div>
    </section>

    <section class="pf-audit-section pf-audit-ivory" aria-labelledby="pf-audit-audience">
      <div class="container pf-container pf-audit-reveal">
        <div class="pf-audit-heading"><h2 id="pf-audit-audience">Un accompagnement adapté à chaque étape de votre activité</h2></div>
        <div class="pf-audit-rule-grid pf-audit-audiences">${renderExplanations(audiences)}</div>
      </div>
    </section>

    <section class="pf-audit-section" aria-labelledby="pf-audit-value">
      <div class="container pf-container pf-audit-split pf-audit-value pf-audit-reveal">
        <figure class="pf-audit-photo">
          <img src="${reviewPhoto}" alt="Des graphiques financiers imprimés à côté d’un ordinateur portable" width="880" height="880" loading="lazy" decoding="async" />
        </figure>
        <div>
          <h2 id="pf-audit-value">La rigueur de l’analyse, la proximité du conseil</h2>
          <p>Nous partons de vos pratiques et de vos priorités. Nos constats débouchent sur des actions concrètes pour votre organisation.</p>
          <p>Nous expliquons nos constats lors d’échanges directs et vous proposons des recommandations que vous pouvez mettre en pratique.</p>
          <div class="pf-audit-commitments">${renderExplanations(commitments)}</div>
        </div>
      </div>
    </section>

    <section class="pf-audit-section pf-audit-ivory" aria-labelledby="pf-audit-faq">
      <div class="container pf-container pf-audit-faq pf-audit-reveal">
        <h2 id="pf-audit-faq">Questions fréquentes</h2>
        <div>
          ${questions.map(([question, answer]) => `
            <details><summary>${question}<span aria-hidden="true"></span></summary><p>${answer}</p></details>
          `).join('')}
        </div>
      </div>
    </section>

    <nav class="pf-audit-related" aria-label="Prestations complémentaires">
      <div class="container pf-container">
        <a class="pf-text-link" href="${accountingPageUrl}">Comptabilité <span aria-hidden="true">→</span></a>
        <a class="pf-text-link" href="${taxPageUrl}">Fiscalité <span aria-hidden="true">→</span></a>
        <a class="pf-text-link" href="${salaryPageUrl}">Salaires &amp; RH <span aria-hidden="true">→</span></a>
      </div>
    </nav>

    <section class="pf-audit-section pf-audit-cta" aria-labelledby="pf-audit-contact">
      <div class="container pf-container">
        <div>
          <h2 id="pf-audit-contact">Donnez à votre entreprise une vision plus claire de sa gestion</h2>
          <p>Parlons de vos pratiques comptables, de vos procédures ou de votre organisation financière. Nous définissons avec vous le périmètre de l’analyse.</p>
        </div>
        <a class="btn pf-button pf-button--light" href="${contactPageUrl}">Contactez-nous</a>
      </div>
    </section>
  </main>
`;
