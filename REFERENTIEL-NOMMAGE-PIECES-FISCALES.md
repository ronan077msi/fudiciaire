# Référentiel de nommage des pièces fiscales

**Statut :** référentiel reçu pour le futur agent de classement. Il n’est pas encore appliqué automatiquement par l’agent actuel. Le gestionnaire doit valider le mandat, l’année, la catégorie et le nom proposé avant classement.

[Suivi général](SUIVI-PROJET.md) · [Roadmap — classement fiscal](roadmap.md#classement-fiscal-dans-kdrive) · [Checklist](CHECKLIST-ROADMAP.md#recette-du-pilote)

## Format

`[Catégorie]_[Rubrique]_[Détail]_[Piece_XX].pdf`

Exemple : `04_Deduction_Dons_Utilite_Publique_Rega_Piece_12.pdf`.

Les éléments entre crochets dans les noms ci-dessous (par ex. `[Employeur]`, `[Pays]`, `[Banque]`) sont des valeurs à remplacer par les données confirmées du document. La numérotation doit être unique dans le dossier client et la période. Le format exact des numéros de pièce et leur séquence restent à valider avec le cabinet.

## 00_ — Identification, état civil et administration

Début du dossier.

- `00_Admin_Feuille_Garde_Codes_Acces.pdf` — Page de garde officielle avec codes VaudTax / GeTax / FriTax / eTax.
- `00_Admin_Questionnaire_Fiscal_Client.pdf` — Questionnaire rempli.
- `00_Admin_Piece_Identite_Permis_Sejour.pdf` — Carte d'identité, passeport, permis B / C / G / L.
- `00_Admin_Justificatif_Etat_Civil_Mariage_Divorce.pdf` — Acte de mariage, partenariat enregistré, jugement de divorce ou séparation de fait.
- `00_Admin_Attestation_Changement_Domicile.pdf` — Attestation de départ / d'arrivée de la commune en cas de déménagement en cours d'année.
- `00_Admin_Decision_Taxation_Precedente.pdf` — Dernière décision de taxation définitive et bordereaux d'acomptes.
- `00_Admin_Decompte_Impot_Source_Quasi_Resident.pdf` — Attestation d'impôt à la source retenu par l'employeur / demande TOU.
- `00_Admin_RIB_IBAN_Remboursement.pdf` — Coordonnées bancaires pour remboursement d'impôt.
- `00_Admin_Procuration_Mandat_Fiduciaire.pdf` — Procuration, si signée.

## 01_ — Revenus

Activité lucrative, rentes, indemnités, subsides.

- `01_Revenu_Certificat_Salaire_[Employeur].pdf` — Contribuable 1 et contribuable 2.
- `01_Revenu_Fiches_Salaire_Mensuelles_Detaillees.pdf` — Si le certificat annuel manque ou pour vérifier les indemnités / repas.
- `01_Revenu_Attestation_Teletravail_Jours.pdf` — Calendrier ou attestation employeur avec dates exactes et pourcentage de télétravail.
- `01_Revenu_Indemnites_Chomage_LACI.pdf` — Décompte annuel caisse de chômage.
- `01_Revenu_Indemnites_Maladie_Accident_APG_LAA.pdf` — Suva, assurance perte de gain maladie, allocations maternité / paternité / service militaire.
- `01_Revenu_Rente_AVS_AI.pdf` — Attestation fiscale annuelle 1er pilier.
- `01_Revenu_Rente_LPP_Caisse_Pension.pdf` — Attestation fiscale annuelle 2e pilier.
- `01_Revenu_Prestation_Capital_LPP_3ePilier.pdf` — Versement en capital retraite, achat immobilier ou départ de Suisse.
- `01_Revenu_Independant_Bilan_Compte_Resultat.pdf` — Activité indépendante principale ou accessoire.
- `01_Revenu_Allocations_Familiales.pdf` — Si versées séparément du salaire par une caisse.
- `01_Revenu_Pension_Alimentaire_Recue.pdf` — Jugement + relevés bancaires des pensions reçues pour soi ou les enfants mineurs.
- `01_Revenu_Bourse_Etudes_Aide_Sociale_Subside.pdf` — Attestations d'aides financières ou bourses.
- `01_Revenu_Gains_Loterie_Jeux.pdf` — Attestation de gains imposables.
- `01_Revenu_Succession_Donation_Recue.pdf` — Acte de partage successoral ou déclaration de donation reçue dans l'année.

## 02_ — Déductions professionnelles

Frais liés à l'emploi.

- `02_FraisProf_Abonnement_Transports_Publics.pdf` — AG, Mobilis, CFF, Unireso, Léman Pass.
- `02_FraisProf_Justificatif_Vehicule_Trajet.pdf` — Attestation employeur / horaire CFF prouvant la nécessité de la voiture et distance km.
- `02_FraisProf_Repas_Hors_Domicile_Attestation.pdf` — Attestation employeur, cantine, chèques repas, nombre de jours.
- `02_FraisProf_Sejour_Hebdomadaire_Double_Residence.pdf` — Bail du logement sur le lieu de travail + trajets retour hebdomadaires.
- `02_FraisProf_Formation_Perfectionnement_Factures.pdf` — Factures de cours, examens, reconversion, diplômes liés à la profession.
- `02_FraisProf_Autres_Frais_Bureau_Outillage_Vetements.pdf` — Frais effectifs liés à la profession non remboursés par l'employeur.
- `02_FraisProf_Cotisations_Syndicales.pdf` — Unia, Syna, SSP, associations professionnelles.

## 03_ — Prévoyance et assurances

Déductions sociales.

- `03_Prevoyance_3e_Pilier_A_[Banque_Assurance].pdf` — Attestation fiscale officielle de versement 3a.
- `03_Prevoyance_Rachat_LPP_2e_Pilier.pdf` — Attestation fiscale de rachat d'années de cotisation LPP.
- `03_Assurance_Primes_Maladie_LAMal_[Caisse].pdf` — Attestation fiscale annuelle : primes payées moins subsides.
- `03_Assurance_Primes_LCA_Complementaire_[Caisse].pdf` — Assurances maladie complémentaires.
- `03_Assurance_Primes_Vie_3e_Pilier_B_[Assurance].pdf` — Primes payées et attestation de valeur de rachat au 31.12.
- `03_Assurance_Primes_Accidents_Prives_RC.pdf` — Assurance accidents privée si non couvert par l'employeur.
- `03_Assurance_Subsides_Assurance_Maladie.pdf` — Décision cantonale d'octroi de subside LAMal.

## 04_ — Famille, enfants, dons et autres déductions personnelles

- `04_Famille_Frais_Garde_Enfants_Creche_UAPE.pdf` — Factures crèche, garderie, maman de jour, accueil parascolaire.
- `04_Famille_Garde_Alternee_Convention.pdf` — Convention ou jugement précisant le pourcentage de garde alternée.
- `04_Famille_Attestation_Etudes_Apprentissage_Enfant.pdf` — Certificat de scolarité, université ou contrat d'apprentissage pour enfants < 25 ans.
- `04_Famille_Pension_Alimentaire_Versee.pdf` — Preuves de virement + jugement / convention.
- `04_Famille_Personne_A_Charge_Preuves_Versement.pdf` — Preuves de soutien financier régulier à un parent / proche dans le besoin.
- `04_Deduction_Frais_Medicaux_Non_Rembourses.pdf` — Décompte fiscal annuel de la caisse maladie + factures dentiste, lunettes, médicaments non remboursés.
- `04_Deduction_Frais_Lies_Handicap.pdf` — Attestation médicale / AI et factures liées au handicap.
- `04_Deduction_Dons_Utilite_Publique_[Nom_Association].pdf` — Reçus fiscaux d'organismes reconnus en Suisse : Croix-Rouge, Rega, WWF, Caritas, etc.
- `04_Deduction_Cotisations_Partis_Politiques_[Nom_Parti].pdf` — Reçus de cotisations ou dons à un parti politique reconnu.

## 05_ — Immobilier

Suisse et étranger : valeur, achat / vente, location, entretien, dettes.

- `05_Immeuble_CH_Estimation_Valeur_Fiscale_Locative.pdf` — Décision officielle d'estimation fiscale et valeur locative en Suisse.
- `05_Immeuble_Etranger_[Pays]_Valeur_Fiscale_Achat.pdf` — Acte d'achat, estimation officielle ou taxe foncière pour bien à l'étranger.
- `05_Immeuble_Acte_Achat_Vente_Notarie_[Pays].pdf` — Acte notarié si achat, vente, donation ou usufruit dans l'année.
- `05_Immeuble_Location_Bail_Loyers_Encaisses_[Pays].pdf` — Contrat de bail et décompte annuel des loyers nets encaissés en Suisse ou à l'étranger.
- `05_Immeuble_Entretien_Factures_Travaux_[Pays].pdf` — Factures de réparations, plomberie, peinture, jardin, remplacement d'appareils.
- `05_Immeuble_Economie_Energie_Environnement_[Pays].pdf` — Factures panneaux solaires, pompe à chaleur, isolation thermique.
- `05_Immeuble_Releve_Hypothecaire_Interets_[Banque]_[Pays].pdf` — Attestation fiscale annuelle des intérêts hypothécaires payés et solde de la dette au 31.12.
- `05_Immeuble_Assurance_Batiment_ECA_[Pays].pdf` — Prime assurance bâtiment ECA / incendie / dégâts d'eau / assurance propriétaire.
- `05_Immeuble_Charges_PPE_Taxe_Fonciere_[Pays].pdf` — Décompte annuel de copropriété PPE, fonds de rénovation, taxe foncière étrangère.

## 06_ — Fortune, titres, actifs et dettes au 31.12

- `06_Fortune_Releve_Fiscal_Compte_[Banque]_[Pays].pdf` — Attestation fiscale de solde au 31.12 et intérêts / impôt anticipé en Suisse ou à l'étranger.
- `06_Fortune_Releve_Titres_Actions_Portefeuille_[Banque].pdf` — État fiscal des titres, actions, obligations, fonds et dividendes.
- `06_Fortune_Cryptomonnaies_Releve_31_12.pdf` — Relevé ou capture d'écran au 31.12 des plateformes / wallets crypto.
- `06_Fortune_Vehicule_Bateau_Valeur_31_12.pdf` — Carte grise / contrat d'achat / valeur Eurotax si imposable dans le canton.
- `06_Fortune_Metaux_Precieux_Or_Objets_Valeur.pdf` — Relevés lingots, pièces d'or, œuvres d'art / collections assurées.
- `06_Fortune_Creances_Prets_Accordes_Tiers.pdf` — Reconnaissance de dette d'un prêt que le client a accordé à quelqu'un.
- `06_Dette_Attestation_Credit_Prive_Interets_[Organisme].pdf` — Crédit à la consommation, carte de crédit, emprunt privé : solde au 31.12 + intérêts payés.
- `06_Dette_Frais_Gestion_Fortune_Banque.pdf` — Attestation des frais de garde et d'administration de titres déductibles.

## 99_ — Documents écartés / non déductibles

À déplacer dans `03_Non_Retenu_Inutile` après vérification et avec la trace de la décision.

- `99_Inutile_Ticket_Caisse_Courses.pdf`
- `99_Inutile_Facture_Telephone_Internet_Prive.pdf`
- `99_Inutile_Facture_Electricite_Eau_Chauffage_Locataire.pdf` — Non déductible pour un simple locataire.
- `99_Inutile_Facture_Deja_Remboursee_Assurance.pdf`
- `99_Inutile_Contrat_Leasing_Voiture_Prive.pdf` — Les mensualités de leasing ne sont pas des dettes déductibles en Suisse.
- `99_Inutile_Doublon_[Nom_Fichier].pdf`
- `99_Inutile_Document_Autre_Annee_Fiscale.pdf`

## À valider avant l'intégration à l'agent

- La liste fournie contient les catégories `00_` à `06_` puis `99_` ; aucune règle n'est donnée pour `07_` à `98_`. Ne pas créer de catégories intermédiaires sans validation du cabinet.
- La structure indique un suffixe `_Piece_XX`, tandis que la plupart des exemples ne comportent pas encore ce suffixe. Confirmer où le numéro est obligatoire et comment le réserver sans collision.
- Confirmer la portée cantonale des catégories, les pièces requises par type de dossier et les exceptions avant toute décision automatique.
- Le [pilote de classement](pilote-vaud/README.md#proposition-de-classement-avec-infomaniak) utilise ces rubriques pour contrôler les suggestions après OCR. Le nom définitif et le rattachement au mandat restent à valider par le gestionnaire.
