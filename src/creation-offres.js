import individualOfferImage from '../assets/a-propos-rencontre.webp';
import sarlOfferImage from '../assets/gestion-conseil.webp';
import inKindOfferImage from '../assets/gestion-analyse.webp';
import saOfferImage from '../assets/marketing-reunion.webp';
import saInKindOfferImage from '../assets/2patron.jpeg';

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
    name: 'Entreprise individuelle ou en nom collectif',
    profile: 'Y compris',
    chf: 450,
    image: individualOfferImage,
    imageAlt: 'Échange de conseil autour de documents de création',
    items: [
      'Entretien de conseil',
      'Inscription au registre du commerce',
      'Envoi de tous les documents au registre du commerce',
      'Vérification de l’inscription au registre du commerce',
    ],
  },
  {
    id: 'sarl',
    name: 'Sàrl',
    profile: 'Y compris',
    chf: 750,
    image: sarlOfferImage,
    imageAlt: 'Conseillers examinant des documents de constitution',
    items: [
      'Entretien de conseil',
      'Inscription au registre du commerce',
      'Pouvoir de constitution',
      'Coordination avec le notaire et préparation de l’acte constitutif',
      'Envoi de tous les documents au registre du commerce',
      'Vérification de l’inscription au registre du commerce',
      'Élaboration des statuts',
      'Élaboration de l’acte fondateur',
      'Déclarations I et II',
      'Élaboration du registre des parts sociales',
      'Déclaration de renonciation de l’organe de révision',
    ],
  },
  {
    id: 'sarl-apports',
    name: 'Sàrl Apports en nature',
    profile: 'Y compris',
    chf: 1290,
    image: inKindOfferImage,
    imageAlt: 'Documents examinés pour un apport en nature',
    items: [
      'Entretien de conseil',
      'Inscription au registre du commerce',
      'Pouvoir de constitution',
      'Coordination avec le notaire et préparation de l’acte constitutif',
      'Envoi de tous les documents au registre du commerce',
      'Vérification de l’inscription au registre du commerce',
      'Élaboration des statuts',
      'Élaboration de l’acte fondateur',
      'Déclarations I et II',
      'Élaboration du registre des parts sociales',
      'Déclaration de renonciation de l’organe de révision',
      'Contrat d’apport en nature',
      'Rapport de fondation',
    ],
  },
  {
    id: 'sa',
    name: 'SA',
    profile: 'Y compris',
    chf: 800,
    image: saOfferImage,
    imageAlt: 'Équipe réunie autour d’un projet d’entreprise',
    items: [
      'Entretien de conseil',
      'Inscription au registre du commerce',
      'Pouvoir de constitution',
      'Coordination avec le notaire et préparation de l’acte constitutif',
      'Envoi de tous les documents au registre du commerce',
      'Vérification de l’inscription au registre du commerce',
      'Élaboration des statuts',
      'Élaboration de l’acte fondateur',
      'Déclarations I et II',
      'Élaboration du registre des actions',
      'Déclaration de renonciation de l’organe de révision',
    ],
  },
  {
    id: 'sa-apports',
    name: 'SA Apports en nature',
    profile: 'Y compris',
    chf: 1500,
    image: saInKindOfferImage,
    imageAlt: 'Entretien au bureau Fiduciaire Pfister',
    items: [
      'Entretien de conseil',
      'Inscription au registre du commerce',
      'Pouvoir de constitution',
      'Coordination avec le notaire et préparation de l’acte constitutif',
      'Envoi de tous les documents au registre du commerce',
      'Vérification de l’inscription au registre du commerce',
      'Élaboration des statuts',
      'Élaboration de l’acte fondateur',
      'Déclarations I et II',
      'Élaboration du registre des actions',
      'Déclaration de renonciation de l’organe de révision',
      'Contrat d’apport en nature',
      'Rapport de fondation',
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
