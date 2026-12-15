# Espace client Fiduciaire Pfister

## Réponse et avis sur la mise en œuvre

**Oui, le client peut voir son dossier en ligne, suivre son avancement et déposer de nouvelles pièces.** Le site public peut rester sur GitHub Pages avec un bouton « Espace client » vers un portail privé, par exemple `espace.fiduciairepfister.ch`. Le backend Node.js et Express gérera les connexions, les dépôts et les téléchargements. [Documentation GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)

**Mon avis.** L’IA prépare le classement pour le cabinet. Un gestionnaire valide le rattachement avant que le document apparaisse dans l’espace client. Une erreur de catégorie se corrige facilement. Une pièce fiscale affichée dans le mauvais dossier expose des données confidentielles.

## 1. Réception des documents

- **Par e-mail.** Le client continue d’écrire à `info@fiduciairepfister.ch` avec ses PDF, scans et photos. Un connecteur récupère les pièces jointes. Le choix dépend du fournisseur de messagerie. [Microsoft Graph pour Microsoft 365](https://learn.microsoft.com/en-us/graph/outlook-change-notifications-overview) · [API Gmail pour Google Workspace](https://developers.google.com/workspace/gmail/api/guides/push)
- **Depuis le portail.** Le client connecté dépose ses fichiers sur une seule page. Il peut ajouter une note ou préciser le dossier s’il en gère plusieurs. La catégorie reste facultative.
- **Même traitement côté cabinet.** Les deux canaux alimentent une file de réception commune. Chaque fichier reçoit un identifiant et une trace de réception. Un renvoi par e-mail ou via le portail est signalé comme doublon dans le même dossier.

## 2. Classement proposé par l’IA

Le carnet clients peut démarrer par un import Excel ou CSV, puis être géré dans une base clients. Chaque personne, société et mandat reçoit un identifiant. Le carnet peut contenir les adresses e-mail connues, le canton, le NPA et le numéro de contribuable lorsque ces informations sont nécessaires. Une même adresse peut être associée à plusieurs dossiers. L’adresse de l’expéditeur aide à trouver les dossiers possibles. Le nom et les références lus sur la pièce précisent le rattachement.

| Document | Classement proposé |
|---|---|
| Certificat de salaire personnel, attestation 3ᵉ pilier, relevé privé | `ANNÉE / DECLA / DOSSIER_PARTICULIER` |
| Facture fournisseur, relevé bancaire professionnel | `ANNÉE / COMPTA / DOSSIER_ENTREPRISE` |
| Décompte AVS ou LAA de l’employeur, fiches de paie à traiter | `ANNÉE / SALAIRES / DOSSIER_ENTREPRISE` |
| Statuts, extrait du registre du commerce | `ANNÉE / CREATION / DOSSIER_ENTREPRISE` |

Un e-mail reçu en janvier 2027 peut contenir un certificat de salaire de 2026 et une facture fournisseur de 2027. L’agent propose une année et un dossier pour chaque pièce. Si plusieurs documents sont réunis dans un même PDF et que leur séparation est incertaine, le gestionnaire peut les découper depuis la file interne **À vérifier**.

**Mon avis sur le filtre anti-bruit.** Je détecterais les logos incorporés et les signatures déjà connues. Une pièce utile de 30 Ko doit pouvoir être traitée. Les e-mails sans pièce restent dans la boîte habituelle. Les fichiers flous, les expéditeurs inconnus et les rattachements ambigus arrivent dans la file **À vérifier**, avec le motif.

## 3. Ce que le client voit

| Dans son espace | Fonctionnement |
|---|---|
| **Dépôts reçus** | Le portail confirme les dépôts effectués en ligne. Les pièces reçues par e-mail apparaissent après validation du rattachement. |
| **Documents par année** | Le client consulte et télécharge les pièces validées auxquelles il a accès. Il peut en ajouter de nouvelles. |
| **Avancement du dossier** | Le gestionnaire choisit un statut comme **En traitement**, **Pièce manquante** ou **Prêt à télécharger**. |
| **Documents de la fiduciaire** | Le gestionnaire publie la déclaration, le bilan ou la facture. Le client reçoit une notification qui le renvoie vers son espace. |

Pour une personne qui gère aussi une entreprise, je prévoirais un sélecteur **« Mon dossier privé » / « Ma société »**. Les droits sont attribués par dossier et par rôle, puis vérifiés côté serveur à chaque consultation ou téléchargement. Les notes de travail, les pièces en attente de validation et la file **À vérifier** sont réservées au cabinet.

## 4. Connexion et protection des données

- **Pour les clients.** Invitation vérifiée par le cabinet, puis connexion à l’aide d’une clé d’accès (*passkey*). Un code envoyé par e-mail peut servir à confirmer l’adresse. [NIST — méthodes d’authentification](https://pages.nist.gov/800-63-4/sp800-63b.html)
- **Pour le cabinet.** Authentification multifacteur, stockage privé, sauvegardes et journal des accès et des publications.
- **Avant de choisir les prestataires.** Vérifier où sont traités les documents, les copies de sauvegarde et le texte issu de l’OCR. Examiner aussi les sous-traitants, les conditions de conservation et les éventuels transferts à l’étranger. [PFPDT — traitement des données dans le cloud](https://www.edoeb.admin.ch/fr/traitement-de-donnees-dans-un-nuage-informatique) · [PFPDT — sous-traitance](https://www.edoeb.admin.ch/fr/externalisation-sous-traitance)

## 5. Ordre de mise en service

1. **Réception et contrôle interne.** Connecter la boîte, importer la base clients, mettre en place le dépôt sécurisé et la file de validation. Mesurer les erreurs de classement et de rattachement sur les cas du cabinet.
2. **Portail pilote.** Ouvrir le dépôt et la consultation à quelques clients. Vérifier les droits lorsqu’une personne gère plusieurs dossiers et lorsqu’un autre compte tente d’accéder à un document.
3. **Suivi et automatisation.** Ajouter les demandes de pièces, les statuts et la mise à disposition des livrables. Un programme Node.js reprend les tâches en attente, appelle l’OCR et l’IA et transmet les propositions au gestionnaire. Étendre le classement assisté à partir des erreurs observées pour chaque type de document. [Lots de la roadmap](roadmap.md#lots-de-réalisation)

**Premier lot recommandé.** Réaliser un parcours complet sur un dossier fiscal ou AVS pilote. Le client envoie ses pièces, le gestionnaire valide le classement, puis le client retrouve les documents en ligne. Ce premier lot doit démontrer que les pièces sont bien reçues et qu’elles sont visibles uniquement depuis le dossier autorisé.
