export const taxChecklist = [
  {
    id: 'situation', title: 'Informations personnelles et situation familiale', icon: 'people',
    items: [
      'Page de garde de votre déclaration actuelle ou accès à votre plateforme de déclaration en ligne (e-fiscalité). Gardez vos codes confidentiels.',
      'Déclaration fiscale et avis de taxation de l’année précédente.',
      'État civil au 31 décembre et justificatifs officiels en cas de mariage, divorce, séparation de fait ou veuvage durant l’année.',
      'Coordonnées bancaires : numéro IBAN suisse complet pour les remboursements.',
      'Si vous en avez un, copie du permis de séjour L, B, C ou G. En cas d’arrivée dans un canton, de départ ou de changement de canton, indiquez les dates et les domiciles avant et après le déménagement.',
    ],
  },
  {
    id: 'enfants', title: 'Enfants et famille', icon: 'people',
    items: [
      'Noms et dates de naissance exactes de tous les enfants à charge.',
      'Attestations d’études ou d’apprentissage précisant le type de formation et la date de fin prévue.',
      'Justificatifs et factures de garde externe : crèche, maman de jour ou accueil parascolaire.',
      'En cas de séparation, jugement ou convention précisant la garde alternée et l’exercice de l’autorité parentale conjointe, selon votre situation.',
      'Si vous soutenez une personne dans le besoin domiciliée dans un canton ou à l’étranger, joignez les justificatifs de sa situation et les preuves des versements.',
    ],
  },
  {
    id: 'pensions', title: 'Pensions alimentaires et contributions d’entretien', icon: 'document',
    items: [
      'Pension versée : jugement de divorce, acte de séparation ou convention mentionnant l’obligation de versement, et justificatifs bancaires des montants versés à l’ex-conjoint ou pour les enfants mineurs.',
      'Pension reçue : justificatifs des montants perçus pour vous-même ou vos enfants mineurs.',
    ],
  },
  {
    id: 'prevoyance', title: 'Déductions privées et prévoyance', icon: 'compliance',
    items: [
      '2e pilier (LPP) : justificatifs officiels des cotisations volontaires et des rachats effectués durant l’année.',
      'Pilier 3a : attestations bancaires ou d’assurance des versements effectués.',
      'Pilier 3b : attestations de versements pour la prévoyance libre ou contrats d’assurance-vie, selon votre situation.',
      'Assurance-maladie : attestation fiscale annuelle des primes et décision d’octroi d’un éventuel subside.',
      'Frais médicaux restés à votre charge : franchises, pharmacie, dentiste ou lunettes.',
      'Dons : reçus officiels des versements à des organisations d’utilité publique ou à des partis politiques.',
      'Décompte annuel de la caisse-maladie indiquant la franchise, les quotes-parts et les remboursements pour établir les frais restés à votre charge.',
      'Frais liés à un handicap : factures, remboursements et, selon le cas, attestation médicale ou décision de l’assurance-invalidité (AI).',
    ],
  },
  {
    id: 'revenus', title: 'Revenus professionnels et certificats de salaire', icon: 'document',
    items: [
      'Salariés : certificats annuels de toutes les activités principales et accessoires, au format Swissdec lorsqu’il est disponible.',
      'Si ces données diffèrent du certificat, précisez le taux d’activité réel, le lieu de travail effectif et les dates d’engagement.',
      'Indépendants : bilans complets, comptes de résultat, relevés bancaires professionnels, attestations d’allocations familiales et factures.',
      'Rentiers et autres revenus : attestations de rentes AVS, AI et de caisse de pension, de chômage ou d’indemnités journalières APG/SUVA.',
      'Attestations des indemnités journalières maladie (IJM) et des allocations familiales versées séparément du salaire. Signalez les montants déjà inclus dans le certificat de salaire.',
      'Revenus étrangers : attestations précisant le pays, la nature du revenu, le montant et la devise.',
      'Retraits en capital du 2e pilier (LPP) ou du pilier 3a : attestation de versement avec date et montant.',
    ],
  },
  {
    id: 'transmissions', title: 'Héritages, donations et gains de loterie', icon: 'document',
    items: [
      'Héritages et successions : actes de partage, certificats d’héritiers et montants reçus.',
      'Donations : justificatifs des montants ou biens reçus ou offerts à vos proches.',
      'Gains de loterie et jeux de hasard : attestations de gains Swisslos, Loterie Romande, casinos ou jeux en ligne.',
    ],
  },
  {
    id: 'logement', title: 'Immeubles et logement', icon: 'building',
    items: [
      'Propriétaires de biens immobiliers dans un canton ou à l’étranger : estimation de la valeur fiscale ou extrait du registre foncier.',
      'Contrats de bail et relevés des loyers encaissés.',
      'Factures détaillées des frais d’entretien, de réparation ou de rénovation.',
      'Attestations des intérêts et du solde de la dette hypothécaire au 31 décembre.',
      'Locataires : selon votre canton, montant exact du loyer net annuel payé, hors charges.',
      'Année de construction du bien et, pour la résidence principale occupée par son propriétaire, avis de valeur locative applicable à la période fiscale, si pertinent.',
      'Assurance bâtiment (ECA ou assureur privé), décompte des frais de gérance et décompte annuel de la propriété par étages (PPE), selon le bien.',
    ],
  },
  {
    id: 'fortune', title: 'Fortune, placements et comptes', icon: 'chart',
    items: [
      'Relevés fiscaux de tous les comptes bancaires (épargne, dépôt, comptes courants) avec soldes et intérêts au 31 décembre.',
      'Relevés des portefeuilles de courtage, titres, actions et cryptomonnaies au 31 décembre, avec historique des transactions si nécessaire.',
      'Attestation de la valeur de rachat des assurances-vie au 31 décembre.',
      'Véhicules : marque, modèle, année d’achat, prix d’acquisition et contrats de leasing.',
      'Dividendes et intérêts : relevés fiscaux indiquant les rendements bruts et l’impôt anticipé suisse retenu, le cas échéant (35 %).',
      'Métaux précieux (or, argent) : inventaire au 31 décembre. Comptes à l’étranger ou auprès de néobanques (Revolut, Wise, etc.) : relevé annuel avec solde, devise et intérêts.',
    ],
  },
  {
    id: 'frais', title: 'Frais professionnels', icon: 'building',
    items: [
      'Abonnements aux transports publics (CFF et réseaux locaux).',
      'Justificatifs d’utilisation d’un véhicule privé lorsqu’il est nécessaire pour le travail.',
      'Repas hors domicile : nombre de jours de repas pris à l’extérieur.',
      'Factures de formation continue liée à l’emploi actuel.',
      'Si vous logez près de votre travail en semaine (double ménage), joignez le bail du logement secondaire et les justificatifs des trajets hebdomadaires vers votre domicile fiscal.',
    ],
  },
  {
    id: 'dettes', title: 'Dettes et crédits', icon: 'chart',
    items: [
      'Attestations officielles des soldes au 31 décembre et des intérêts payés pour les crédits privés, cartes de crédit, leasings et prêts personnels.',
    ],
  },
  {
    id: 'delais', title: 'Délais fiscaux et démarches particulières', icon: 'calendar',
    items: [
      'Vérifiez le délai de dépôt et les possibilités de prolongation selon votre canton de domicile.',
      'DRIS (demande de rectification de l’imposition à la source) : vérifiez si le prélèvement doit être corrigé et dans quel délai.',
      'TOU (taxation ordinaire ultérieure) : vérifiez si votre situation permet ou impose une taxation ordinaire après prélèvement à la source, ainsi que le délai applicable.',
    ],
    note: 'À Genève, le 31 mars de l’année suivante est l’échéance indiquée pour déposer le formulaire DRIS/TOU. Le délai ordinaire de déclaration relève du calendrier de votre canton.',
  },
];
