# Cahier des charges — Application complémentaire à Winbiz Cloud

**Statut :** exigences transmises, à arbitrer et à valider avec le cabinet. Selon l'ordre de réalisation retenu, ce lot comptable est à terminer en fin de projet, avant déploiement et après le front-end et les recettes distantes. Ce document décrit la cible ; il ne signifie pas que ces fonctions sont déjà implémentées ni que le système est complet.

[Suivi général](SUIVI-PROJET.md) · [Roadmap](roadmap.md#précomptabilisation-winbiz-cloud) · [Checklist](CHECKLIST-ROADMAP.md#précomptabilisation-winbiz-cloud)

## Texte 1 — Objectif, interface et règles comptables

### 1. Objectif du projet

Créer une application web privée sécurisée (accessible par identifiant/mot de passe) permettant de glisser-déposer un dossier complet de justificatifs comptables (factures PDF, tickets scannés, relevés bancaires, contrats de leasing) afin de générer automatiquement :

1. Un ou plusieurs fichiers CSV conformes à l'importation standard Winbiz Cloud (découpés par année civile).
2. Un rapport de contrôle listant les anomalies (justificatifs manquants, écarts) et les alertes d'échéances (fin de leasing).

Note : l'application ne remplace pas un CRM ; elle fonctionne en binôme avec Winbiz Cloud.

### 2. Interface utilisateur — trois écrans simples

#### Écran 1 : Gestion des « Fiches Mandats » (paramétrage client unique)

Formulaire simple pour créer/modifier les règles comptables d'un client :

- Nom du mandat : texte libre (ex. Restaurant Le Vaudois Sàrl).
- Régime TVA : choix unique :
  - Non assujetti (0 %).
  - Dette Fiscale Nette — TDFN (toutes les dépenses sont passées en brut TTC sans code TVA).
  - Méthode effective (ventilation des taux suisses : 8,1 %, 2,6 %, 3,8 %, 0 %).
- Mode de comptabilisation Winbiz : net (HT) ou brut (TTC).
- Secteur d'activité :
  - Standard (services / artisans).
  - Restauration / commerce (active la ventilation automatique alcool vs nourriture vs emballages).
- Comptes comptables de référence (Plan PME Suisse) :
  - Compte Banque principal (défaut : 1020).
  - Compte Caisse espèces (défaut : 1000).
  - Compte Transitoire Cartes / Passage (défaut : 1090).
  - Compte d'attente « À justifier » (défaut : 1099).
  - Comptes de charges spécifiques : Nourriture (4000), Boissons sans alcool (4010), Alcool (4020), Emballages/Entretien (4400), Repas/Représentation (6640), Pourboires sans TVA (6645).

#### Écran 2 : Traitement d'un dossier (zone glisser-déposer)

- Menu déroulant : sélectionner le mandat.
- Zone de dépôt multi-fichiers / dossier complet (PDF multi-pages, JPG, PNG, XML camt.053).
- Bouton principal : Analyser et générer les fichiers Winbiz.

#### Écran 3 : Résultats & téléchargement

- Boutons de téléchargement des fichiers CSV séparés par année : ex. `winbiz_2026.csv`, `winbiz_2027_attente.csv`.
- Tableau de synthèse affiché à l'écran :
  - Nombre d'écritures générées.
  - Liste des doublons ignorés.
  - Liste des alertes (ex. débit bancaire sans ticket trouvé, fin de leasing dans < 60 jours).

### 3. Règles métiers & logique IA (cœur du système)

L'IA doit utiliser une lecture visuelle (Vision / OCR multimodale via API OpenAI GPT-4o, Claude 3.5 Sonnet ou Gemini 1.5 Pro) afin d'ignorer les noms de fichiers (même si renommés en `scan001.pdf`) et de découper automatiquement les PDF multi-pages contenant plusieurs tickets.

#### Règle 1 : Détection anti-doublons

Avant génération, comparer tous les documents extraits. Si deux fichiers partagent la même date + même fournisseur + même montant TTC exact, ignorer le second et le signaler dans le rapport.

#### Règle 2 : Factures multi-taux et restauration (ex. Aligro, Prodega)

- Interdiction de double comptage : utiliser les lignes d'articles uniquement pour catégoriser, mais toujours utiliser le tableau récapitulatif TVA en pied de facture comme base mathématique finale.
- Ventilation alcool (secteur restauration) : sur le sous-total à 8,1 %, isoler les lignes de boissons alcoolisées (compte 4020) et soustraire leur montant du total 8,1 % pour affecter le solde aux emballages/entretien (4400). Affecter le sous-total 2,6 % à l'alimentaire (4000) et le 0 % aux consignes/exonérés (4000).
- Vérification mathématique : (somme des lignes HT + somme TVA) == total TTC imprimé.
- Si régime = TDFN (Dette Fiscale Nette) : ignorer la récupération de TVA et passer les montants en brut TTC avec TVA_taux = 0 (ou vide).

#### Règle 3 : Rapprochement Banque <-> Tickets & Compte Transitoire (1090)

Croisement prioritaire : croiser tous les tickets/factures avec les mouvements du relevé bancaire avant de générer les écritures.

Décalage de date & pourboire (ex. ticket vendredi 30 CHF -> débit banque lundi 32 CHF) : même si le ticket ne porte pas la mention « Carte », s'il correspond à un débit bancaire carte/Twint chez le même commerçant dans une fenêtre de 0 à + 6 jours ouvrables avec un écart positif ≤ 15 % (ou ≤ 10 CHF) :

1. À la date du ticket (vendredi) : débit Charge (30.00 CHF, TVA 8,1 %) + débit 6645 Pourboires (2.00 CHF, TVA 0 %) -> crédit 1090 (32.00 CHF).
2. À la date de valeur bancaire (lundi) : débit 1090 (32.00 CHF) -> crédit 1020 Banque (32.00 CHF) (extourne automatique soldant 1090 à 0.00).

- Tickets sans correspondance bancaire : comptabiliser contre le compte Caisse (1000).
- Débits bancaires sans ticket : comptabiliser en compte d'attente 1099 (À justifier) et lister dans le rapport d'anomalies.

#### Règle 4 : Contrats récurrents (leasing, loyers) & multi-exercices

- Pré-comptabilisation : lors de la lecture d'un contrat de leasing ou bail avec échéancier, générer toutes les écritures mensuelles jusqu'à la fin du contrat (sans compte transitoire mensuel).
- Cloisonnement annuel Winbiz (obligatoire) : Winbiz n'acceptant pas l'import d'écritures sur des exercices non ouverts, générer strictement un fichier CSV par année civile (YYYY). Placer les fichiers des années futures (2027, 2028...) en file d'attente.
- Résiliation / vente anticipée : si un décompte de clôture anticipée est détecté, générer un fichier CSV d'extourne dédié pour annuler les mensualités restantes de l'exercice en cours, et supprimer les fichiers des années futures en attente.
- Alerte J-60 : extraire la date de fin de contrat et la valeur résiduelle ; afficher une alerte 60 jours avant l'échéance finale.

### 4. Spécifications techniques du fichier CSV Winbiz Cloud

Le fichier généré doit respecter le format d'importation standard des écritures comptables Winbiz :

- Format : CSV délimité par des points-virgules (`;`), encodage Windows-1252 (ANSI) ou UTF-8 compatible Winbiz, dates au format JJ.MM.AAAA, séparateur décimal point (`.`).
- Colonnes standards à mapper dans l'ordre exact de la structure Winbiz :
  1. Date (ex. 11.12.2026).
  2. Piece (numéro de facture ou référence interne).
  3. Libelle (fournisseur + description courte, max 60 caractères).
  4. Cpt_debit (numéro de compte débit, ex. 4000).
  5. Cpt_credit (numéro de compte crédit, ex. 1090 ou 1020).
  6. Montant (montant numérique avec 2 décimales, ex. 620.00).
  7. Journal (code journal Winbiz, ex. OD ou ACH).
  8. Monnaie (CHF).
  9. Cours (1.000000).
  10. TVA_code (code TVA configuré dans Winbiz, ex. IP81, IP26, ou vide si TDFN/0%).
  11. TVA_taux (ex. 8.10, 2.60, 0.00).
  12. TVA_mnt (montant TVA ou 0.00 si calcul automatique Winbiz).
  13. TVA_cpt (compte TVA Winbiz, ex. 1170 ou 1171).
  14. TVA_typ (1 = impôt préalable / 2 = chiffre d'affaires).
  15. TVA_meth (N = net / B = brut).

Note pour le développeur : avant de figer l'ordre des colonnes, exporter un fichier modèle vierge depuis Winbiz Cloud via Comptabilité > Écritures > Actions > Importer, Exporter > Exporter afin de vérifier l'en-tête exact de la version utilisée.

### 5. Sécurité & confidentialité (norme suisse nLPD)

- Suppression automatique des fichiers PDF/images temporaires du serveur après génération du CSV (ou stockage chiffré).
- Utilisation des API IA en mode Zero Data Retention (les données des clients de la fiduciaire ne doivent jamais servir à entraîner les modèles d'IA).

## Texte 2 — Recettes, devises, investissements et avoirs

### 1. Les recettes (ventes / Z de caisse / Twint / Stripe / Uber Eats)

Jusqu'ici nous avons parlé des factures d'achats et des tickets de dépenses, mais votre développeur doit aussi inclure le traitement des encaissements :

- Z de caisse mensuel ou journalier (restauration / commerce) : l'IA extrait le chiffre d'affaires brut ventilé par taux de TVA (8,1 % sur place, 2,6 % à l'emporter) et le passe en produit (3000 / 3200).
- Commissions des plateformes & terminaux (SumUp, Worldline, Twint, Uber Eats, Smood, Stripe) : lorsqu'un client encaisse 100 CHF mais que la banque ne verse que 96.50 CHF après commission, l'IA sépare automatiquement le chiffre d'affaires brut (100.00 CHF) et la commission bancaire/plateforme (3.50 CHF en charge 6940 ou 6050), afin que votre chiffre d'affaires déclaré à la TVA ne soit jamais sous-estimé.

### 2. Les devises étrangères (EUR / USD sur logiciels, Meta Ads, fournisseurs)

Beaucoup de vos clients (et vous-même pour vos pubs Google/Meta ou achats à l'étranger) ont des factures en EUR ou USD payées avec une carte suisse en CHF :

- L'IA utilise le montant exact débité en CHF sur le relevé bancaire comme vérité comptable (pour éviter tout écart de change manuel) et applique l'impôt sur les acquisitions (TVA 8,1 % auto-liquidée) uniquement si le fournisseur étranger est un service numérique/publicitaire (ex. Meta, Google, Adobe) et que le client est assujetti à la TVA effective en Suisse.

### 3. Le découpage des « Factures d'investissements » (actifs immobilisés > 1 000 CHF)

- Si l'IA détecte une facture d'achat de matériel important (ex. machine à café professionnelle, véhicule, ordinateur, rénovation) dépassant un seuil que vous fixez (par exemple 1 000 CHF ou 5 000 CHF selon la taille du client), elle ne le passe pas en petit matériel (4400 / 6500), mais le met automatiquement en compte d'investissement / immobilisation (1500 Machines, 1510 Mobilier, 1520 Informatique, 1530 Véhicules) ou vous le signale pour amortissement au bouclement.

### 4. Les notes de crédit et remboursements (avoirs)

- Si un fournisseur (ex. Aligro) émet une note de crédit (retour de marchandise / consignes rendues) ou qu'un remboursement arrive sur la banque, l'IA inverse automatiquement le sens de l'écriture (crédit du compte de charge au lieu de débit, avec extourne proportionnelle de la TVA) plutôt que de le compter comme une vente.

### Récapitulatif transmis

Avec ces 4 ajouts, votre cahier des charges couvre désormais l'intégralité du cycle comptable suisse :

1. Paramétrage par mandat (TDFN vs Effective, Brut vs Net, ventilations à la carte alcool/cigares/nourriture).
2. Achats multi-taux (Aligro), anti-doublons et lecture sans dépendre du nom de fichier.
3. Rapprochement banque <-> tickets avec décalage de date, pourboires et compte transitoire 1090.
4. Leasings & loyers pré-comptabilisés découpés par année civile (YYYY) + extournes anticipées + alerte J-60.
5. Z de caisse, commissions cartes/plateformes, devises étrangères, investissements et notes de crédit.
6. Export direct au format CSV Winbiz Cloud.

## État dans le projet

Au 21 décembre, un premier module Node.js propose les champs de factures et d’avoirs pour relecture à partir d’un rapport OCR. [Périmètre et commande](RAPPORT-2026-12-21.md)

Les deux textes ci-dessus consignent le périmètre demandé ; le récapitulatif « complet à 100 % » décrit la cible annoncée, pas l'état actuel du logiciel. L'« Espace client » actuel est un prototype fiscal de dépôt et de publication ; il ne suit pas encore le workflow comptable décrit ici. Son front-end devra être complété avec les écrans Fiches Mandats, dépôt/analyse comptable et résultats/CSV/alertes. Le moteur de précomptabilisation, les écritures, le rapprochement, les alertes et l'export Winbiz restent à développer et à valider. Les règles fiscales, le schéma CSV, les comptes et les cas limites doivent être confirmés avec le cabinet et un fichier d'import exporté de son Winbiz Cloud.
