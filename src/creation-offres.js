export const exchangeRates = Object.freeze({
  date: '2026-12-01',
  source: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html',
  // Banque centrale européenne, 1 EUR = 0.9193 CHF et 1.0907 USD.
  CHF: 1,
  EUR: 1 / 0.9193,
  USD: 1.0907 / 0.9193,
});

export const tariffsConfirmed = false;

export const offers = [
  {
    id: 'individuelle',
    name: 'Entreprise individuelle',
    profile: 'Pour démarrer simplement',
    chf: 490,
    description: 'Les démarches essentielles pour lancer votre activité indépendante avec un accompagnement structuré.',
    items: [
      'Premier échange sur votre projet',
      'Orientation sur la forme juridique',
      'Accompagnement auprès de la caisse de compensation pour la reconnaissance du statut d’indépendant',
      'Assistance pour l’inscription au Registre du commerce, lorsque nécessaire',
      'Orientation sur les obligations fiscales et administratives',
      'Conseils pour organiser le démarrage de votre activité',
    ],
  },
  {
    id: 'sarl',
    name: 'Création de Sàrl',
    profile: 'Accompagnement complet',
    chf: 1490,
    description: 'Constituez votre Sàrl et préparez les démarches administratives nécessaires à son démarrage.',
    items: [
      'Analyse initiale du projet',
      'Conseil sur la structure et la répartition du capital',
      'Préparation et coordination des documents de constitution',
      'Vérification préliminaire de la raison sociale envisagée',
      'Coordination avec le notaire',
      'Assistance dans les démarches liées au capital',
      'Préparation et suivi du dossier d’inscription au Registre du commerce',
      'Orientation sur les obligations fiscales et sociales',
      'Conseils pour mettre en place la comptabilité',
    ],
  },
  {
    id: 'sa',
    name: 'Création de SA',
    profile: 'Pour les projets structurés',
    chf: 1990,
    description: 'Un accompagnement pour constituer votre société anonyme et organiser les bases de votre projet.',
    items: [
      'Analyse initiale du projet',
      'Conseil sur la structure de la société',
      'Accompagnement dans la définition du capital-actions',
      'Préparation et coordination des documents constitutifs',
      'Coordination avec le notaire',
      'Assistance dans les démarches liées au capital',
      'Préparation et suivi du dossier d’inscription au Registre du commerce',
      'Orientation sur les obligations fiscales et administratives',
      'Conseils pour organiser la gestion comptable de la société',
    ],
  },
  {
    id: 'sur-mesure',
    name: 'Projet sur mesure',
    profile: 'Pour les dossiers particuliers',
    chf: null,
    description: 'Vous avez des besoins particuliers ? Nous étudions votre projet pour définir le périmètre du mandat et établir un devis.',
    items: [
      'Création avec plusieurs associés ou structure particulière',
      'Projet avec apport en nature',
      'Réorganisation ou transformation d’une structure existante',
      'Accompagnement administratif spécifique',
      'Coordination avec différents partenaires',
    ],
  },
];

export function formatOfferPrice(chf, currency) {
  return new Intl.NumberFormat('fr-CH', {
    style: 'currency',
    currency,
    minimumFractionDigits: currency === 'CHF' ? 0 : 2,
    maximumFractionDigits: currency === 'CHF' ? 0 : 2,
  }).format(chf * exchangeRates[currency]);
}
