import auditPhoto from '../assets/img_audit.jpg';
import reviewPhoto from '../assets/img_droit_des_affaires.jpg';
import './styles/audit.scss';

const benefits = [
  ['Fiabiliser vos informations financières', 'Examiner la cohérence des données comptables et la qualité des informations sur lesquelles vous fondez vos décisions.'],
  ['Identifier les risques et les anomalies', 'Repérer les incohérences, les erreurs potentielles et les fragilités dans vos processus financiers et administratifs.'],
  ['Améliorer votre organisation interne', 'Évaluer vos procédures, vos méthodes de travail et la répartition des responsabilités pour rendre votre gestion plus efficace.'],
  ['Prendre des décisions éclairées', 'Mieux comprendre votre situation financière, vos points forts et les améliorations à envisager.'],
];

const services = [
  ['Audit comptable et financier', [
    'Examiner la cohérence des écritures et des opérations comptables.',
    'Analyser les principaux postes du bilan et du compte de résultat.',
    'Identifier les anomalies et les points qui méritent une attention particulière.',
    'Apprécier la qualité des informations financières disponibles.',
  ]],
  ['Analyse des procédures internes', [
    'Examiner les processus administratifs et comptables.',
    'Analyser la circulation et le traitement des documents.',
    'Identifier les éventuelles faiblesses organisationnelles.',
    'Recommander des améliorations dans les méthodes de travail.',
  ]],
  ['Contrôle et suivi de gestion', [
    'Analyser les dépenses et les principales charges.',
    'Examiner l’évolution des résultats.',
    'Analyser les écarts entre prévisions et réalisations lorsque les données le permettent.',
    'Identifier les possibilités d’améliorer le suivi de gestion.',
  ]],
  ['Évaluation des risques', [
    'Identifier les zones de vulnérabilité financière et administrative.',
    'Examiner les pratiques de contrôle interne.',
    'Repérer les risques liés aux procédures et à l’organisation.',
    'Proposer des mesures pour limiter les risques identifiés.',
  ]],
];

const steps = [
  ['Comprendre votre organisation', 'Échanger avec vous pour comprendre votre activité, vos objectifs, votre fonctionnement et les enjeux auxquels vous faites face.'],
  ['Examiner les informations', 'Étudier les documents et les données disponibles, analyser les processus concernés et relever les points de vigilance.'],
  ['Présenter les constats', 'Expliquer les observations de façon structurée et faire ressortir les pratiques solides ainsi que les éléments à améliorer.'],
  ['Recommander des améliorations', 'Proposer des actions adaptées à votre situation pour renforcer votre organisation et améliorer le suivi de votre activité.'],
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
  ['Quels documents faut-il préparer ?', 'Selon la mission, il peut s’agir des comptes annuels, des journaux comptables, des justificatifs, des relevés financiers et des procédures internes. La liste est définie en fonction de votre situation.'],
  ['Combien de temps dure un audit ?', 'La durée dépend de la taille de votre entreprise, de la complexité de son organisation et du périmètre de l’intervention. Elle est déterminée après un premier échange.'],
  ['L’accompagnement comprend-il des recommandations ?', 'Oui. Nous présentons les constats de manière compréhensible et proposons des pistes d’amélioration adaptées aux besoins identifiés.'],
];

const renderExplanations = (items) => items.map(([title, text]) => `<div><h3>${title}</h3><p>${text}</p></div>`).join('');

export const renderAuditPage = (contactPageUrl, { accountingPageUrl, taxPageUrl, salaryPageUrl }) => `
  <main class="pf-audit">
    <section class="pf-audit-hero" aria-labelledby="pf-audit-title">
      <div class="container pf-container pf-audit-split">
        <div>
          <p class="pf-eyebrow"><span></span> Audit et analyse</p>
          <h1 id="pf-audit-title">Un regard indépendant pour mieux maîtriser votre entreprise</h1>
          <p class="pf-audit-lead">Analysez vos pratiques, identifiez les risques et renforcez la fiabilité de votre organisation. Nous vous accompagnons dans l’examen de vos processus comptables, financiers et administratifs afin de vous apporter une vision plus claire de votre activité.</p>
          <div class="pf-audit-actions">
            <a class="btn pf-button pf-button--primary" href="${contactPageUrl}">Demander un accompagnement</a>
            <a class="pf-text-link" href="#prestations-audit">Découvrir nos prestations <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure class="pf-audit-photo">
          <img src="${auditPhoto}" alt="Examen de documents financiers à une table de travail équipée d’un ordinateur et d’une calculatrice" width="740" height="493" fetchpriority="high" />
        </figure>
      </div>
    </section>

    <section class="pf-audit-section" aria-labelledby="pf-audit-benefits">
      <div class="container pf-container pf-audit-benefits pf-audit-reveal">
        <div>
          <p class="pf-eyebrow"><span></span> Pourquoi réaliser un audit ?</p>
          <h2 id="pf-audit-benefits">Mieux comprendre votre entreprise pour mieux la piloter</h2>
          <p>Avec le développement de votre activité, les opérations financières et administratives deviennent plus nombreuses et parfois plus complexes. Un examen structuré de votre organisation permet de prendre du recul, de détecter les points de vigilance et d’identifier les améliorations possibles.</p>
        </div>
        <div class="pf-audit-rule-grid">${renderExplanations(benefits)}</div>
      </div>
    </section>

    <section class="pf-audit-section pf-audit-ivory" id="prestations-audit" aria-labelledby="pf-audit-services">
      <div class="container pf-container pf-audit-reveal">
        <div class="pf-audit-heading">
          <p class="pf-eyebrow"><span></span> Nos prestations d’audit et d’analyse</p>
          <h2 id="pf-audit-services">Des analyses adaptées aux réalités de votre entreprise</h2>
          <p>Nous définissons le périmètre de la mission avec vous, en fonction de votre structure, de vos contraintes et de vos objectifs. L’examen porte sur les aspects de votre gestion qui méritent le plus d’attention.</p>
        </div>
        <div class="pf-audit-rule-grid pf-audit-services">
          ${services.map(([title, items]) => `
            <article>
              <h3>${title}</h3>
              <ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>
            </article>`).join('')}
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
          <img src="${reviewPhoto}" alt="Des professionnels comparent des relevés et vérifient des chiffres avec une calculatrice" width="740" height="493" loading="lazy" decoding="async" />
        </figure>
        <div>
          <h2 id="pf-audit-value">La rigueur de l’analyse, la proximité du conseil</h2>
          <p>Nous prenons le temps de comprendre votre activité afin de traduire les observations en améliorations concrètes pour votre organisation et vos priorités.</p>
          <p>Nous privilégions les échanges directs, la clarté des explications et des recommandations que vous pouvez mettre en pratique.</p>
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
          <p>Vous souhaitez examiner vos pratiques comptables, améliorer vos procédures ou mieux maîtriser votre organisation financière ? Échangeons sur vos besoins et identifions ensemble l’accompagnement adapté à votre entreprise.</p>
        </div>
        <a class="btn pf-button pf-button--light" href="${contactPageUrl}">Contactez-nous</a>
      </div>
    </section>
  </main>
`;
