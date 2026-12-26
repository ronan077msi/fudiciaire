# Règles à suivre pour l’agent comptable Node.js

**Décision de conception du 21 décembre 2026.** L’IA extrait les faits lisibles sur les justificatifs. Node.js contrôle les chiffres, recherche les correspondances et prépare les écritures. Le comptable valide le lot avant son export vers Winbiz. Chaque écriture doit pouvoir être expliquée en remontant à la pièce, à la règle appliquée et à la décision de validation.

Ce guide fixe le comportement attendu. Le pilote actuel extrait les champs de factures fournisseurs et d’avoirs à partir de l’OCR. Les rapprochements, les écritures, le CSV et le bouclement restent à réaliser. [Agent actuel](pilote-vaud/agent-comptabilite.mjs) · [Recette du premier extracteur](RAPPORT-2026-12-21.md) · [Cahier des charges](CAHIER-DES-CHARGES-WINBIZ.md)

## 1. Autoriser un mandat

Avant le premier export, le responsable comptable valide la forme juridique, les dates d’exercice, les devises, le régime TVA, les journaux, le plan de comptes et les codes TVA du dossier Winbiz. Il fixe également les règles de rapprochement, d’arrondi et d’immobilisation applicables. Conserver la version, la date d’effet et le valideur du paramétrage. Un paramètre manquant ou contradictoire bloque les écritures concernées.

Utiliser exclusivement des pièces fictives pendant la recette. Avant tout essai avec des données clients, faire valider les droits d’accès, le destinataire des pages OCR et les conditions de conservation. Le classement salarial et le classement fiscal suivent leurs propres circuits. Conserver les originaux et les identifiants de mandat même après renommage.

## 2. Passer du justificatif à l’écriture

| Étape | Règle à suivre | Motif de blocage |
|---|---|---|
| Réception | Rattacher la pièce à un mandat et à une période. Attribuer un identifiant stable et conserver l’original avec les pages OCR. | Mandat incertain, pièces de plusieurs clients dans le même PDF ou page indispensable illisible. |
| Extraction IA | Proposer le type de pièce, la contrepartie, la date, la devise et les montants imprimés. Associer une page et un extrait à chaque valeur décisive. | Champ absent, citation introuvable ou contenu ambigu. |
| Contrôle Node.js | Relire la valeur dans la citation. Distinguer sous-total, taxe, total et montant payé. Calculer en décimal exact ou en unités monétaires entières avec précision définie. | Exemple : le JSON annonce 102.00 CHF, alors que le justificatif porte « Total CHF 120.00 ». La présence de la citation seule ne suffit pas. |
| Proposition | Appliquer une règle approuvée du mandat. Conserver les comptes, les montants, la justification, la version de règle et les liens vers les mouvements rapprochés. | Compte inconnu, justificatif absent ou plusieurs appariements plausibles. |
| Revue et export | Le comptable peut confirmer, corriger ou écarter. Tracer l’auteur, la date et le motif des corrections. Une modification de pièce, de montant ou de règle après validation impose une nouvelle revue. | Une écriture en attente, déséquilibrée ou déjà importée est exclue du CSV. |

Le statut **À vérifier** ouvre une tâche au gestionnaire. Il ne classe pas la pièce dans la catégorie fiscale 99 et ne constitue pas une autorisation de comptabiliser.

## 3. Règles comptables et arbitrages

- **Factures et avoirs.** Identifier le document, le fournisseur et la facture d’origine quand elle est disponible. Pour un avoir, vérifier le sens de l’écriture et la ventilation correspondante. Un remboursement bancaire isolé ne suffit pas à identifier une vente ou un avoir.
- **TVA et achats multi-taux.** Contrôler que les bases et taxes du récapitulatif expliquent le TTC imprimé. Les lignes d’articles servent à ventiler les charges : ne pas les additionner une seconde fois au récapitulatif. Appliquer les codes du mandat et les règles d’arrondi validées. Signaler tout écart inexpliqué. La mention « alcool » ou « tabac » déclenche une revue de la nature de la dépense si nécessaire ; elle ne décide pas à elle seule de sa déductibilité.
- **Créanciers, banque et cartes.** Distinguer la naissance d’une dette fournisseur, son paiement et une dépense réglée par carte. Le cahier actuel envisage le compte de passage 1090 pour les cartes et une fenêtre allant jusqu’à six jours ouvrables. La proposition externe évoque 2000 et cinq jours. Faire approuver le circuit de chaque type de paiement, le calendrier et les tolérances avant activation. Un même mouvement bancaire ne peut régler deux fois la même dépense.
- **Pourboires, caisse et privé.** Un ticket de 28 CHF suivi d’un débit de 30 CHF suggère un rapprochement à examiner. L’écart de 2 CHF exige une justification. Une carte inconnue ou l’absence de mouvement correspondant ne prouve ni le paiement en espèces ni le caractère privé. Tout passage en caisse, en compte courant ou en compte d’attente doit suivre une règle approuvée et garder son justificatif.
- **Devises.** Conserver montant et devise d’origine, débit réel en CHF, frais éventuels et date. Documenter séparément le cours et la méthode retenus pour la TVA. Conserver la source et la date du cours utilisé. [Cours publiés par l’AFC](https://www.estv.admin.ch/fr/tva-cours-moyens-mensuels)
- **Recettes et commissions.** Rapprocher le brut des ventes, les frais de plateforme et le versement net à partir du décompte et de la banque. Par exemple, 100.00 CHF de ventes et 3.50 CHF de commission doivent expliquer 96.50 CHF versés. Un dépôt bancaire net seul ne permet pas d’inventer la commission.
- **Immobilisations, poursuites et contrats.** Faire valider le seuil et la nature d’un investissement par mandat. Séparer principal et frais de poursuite uniquement s’ils sont documentés. Pour un leasing ou un loyer, rattacher chaque échéance à son exercice. En cas de résiliation, distinguer les échéances en attente des écritures déjà importées à extourner.
- **Doublons.** Une relance de la même pièce ou du même lot doit retrouver sa décision antérieure. Deux tickets distincts du même commerçant à la même date et au même montant doivent rester consultables jusqu’à résolution. Conserver un historique des exports et des imports confirmés.

## 4. Contrat d’import Winbiz

Obtenir un fichier anonymisé déjà accepté par le Winbiz Cloud du cabinet. Le cahier local énumère 15 champs provisoires, tandis que la documentation de l’import standard va jusqu’à la colonne 20. Faire approuver l’ordre et la signification des champs, l’encodage, le séparateur, le format des dates et décimales et la gestion de l’en-tête. Vérifier les accents dans l’aperçu. La colonne 12 `TVA_cpt` désigne le côté débit/crédit ; la colonne 20 `Ecr_vtcode` porte le code ou chiffre TVA selon la syntaxe Winbiz. [Documentation de l’import standard](https://helpcenter.winbiz.ch/hc/fr/articles/115002136793-Comment-importer-des-%C3%A9critures-depuis-un-fichier)

Produire un lot identifiable par mandat et exercice. Vérifier l’égalité débit/crédit, les références des pièces et les totaux par journal. Après import de test, comparer les écritures réellement créées aux écritures attendues. Si Winbiz rejette certaines lignes, rapprocher le résultat ligne par ligne avant toute relance pour éviter un double import.

## 5. Premier essai d’acceptation

Le comptable prépare les résultats attendus **avant** de présenter les pièces fictives à l’agent.

| Cas | Résultat attendu |
|---|---|
| Facture avec sous-total et TTC différents | Le TTC exporté correspond au justificatif, au centime près. Injecter ensuite une proposition portant le sous-total comme TTC et vérifier son blocage. |
| Avoir fournisseur | Le sens et les montants validés correspondent à la correction attendue dans Winbiz. |
| Ticket avec deux débits bancaires plausibles | Les deux candidats apparaissent pour revue. Aucune écriture issue de ce rapprochement ne part à l’export. |
| Paiement en devise | Montant d’origine, débit CHF, cours retenu et éventuels frais sont traçables. Tout écart inexpliqué reste en revue. |
| Réexécution du lot | Aucun doublon après le premier import. Les décisions, les pièces et les identifiants des écritures restent consultables. |

Consigner le nombre de pièces proposées, corrigées, bloquées et importées, les écarts ainsi que le temps de revue. Le premier lot est accepté après comparaison dans le dossier Winbiz de test et validation explicite du comptable.

## 6. Bouclement et préparation fiscale ultérieurs

Ouvrir ce lot après validation de l’import courant. Utiliser la balance validée, le grand livre, les pièces de clôture et les décisions du cabinet. Préparer un lot de brouillon distinct pour les transitoires, amortissements, provisions et éventuelles affectations. La validation des écritures précède la préparation du tableau fiscal.

Pour les avances d’actionnaires, vérifier le sens du prêt, les mouvements datés, la devise et le barème annuel pertinent. Pour la réserve légale issue du bénéfice, tenir compte de la compensation des pertes reportées et du seuil applicable à la société : ne pas généraliser le seuil de 20 % des holdings. Le comptable valide l’assiette, les réserves existantes et la décision d’affectation. Pour la présentation fiscale, vérifier les arrondis demandés par le formulaire cantonal et l’année, en conservant les valeurs comptables sources. [Circulaires AFC](https://www.estv.admin.ch/fr/lettres-circulaires-impot-anticipe) · [Art. 672 CO, texte fédéral](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/fga/2020/1302/fr/pdf-a/fedlex-data-admin-ch-eli-fga-2020-1302-fr-pdf-a.pdf#page=20)

[Suivi général](SUIVI-PROJET.md) · [Roadmap](roadmap.md) · [Checklist de recette](CHECKLIST-ROADMAP.md)
