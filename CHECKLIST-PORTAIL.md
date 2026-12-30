# Rapport et checklist du portail client

**Suivi du 16 décembre 2026.** La checklist fiscale locale ouvre la boîte de dépôt kDrive. Le prochain essai de collecte réunit deux PC, à Madagascar et en Suisse. [Vue générale](SUIVI-PROJET.md) · [Règle de synchronisation kDrive](AGENTS.md) · [Rapport et procédure](RAPPORT-2026-12-16.md)

**Contrôle responsive et contenu du 26 décembre 2026.** Audit précédent des 15 routes aux six largeurs 320–1920 px et aux sept zooms 50–400 % dans Chrome. Contrôle ciblé antérieur du héros à 320, 375, 768, 1024, 1280, 1440 et 1920 px : aucun débordement horizontal. Dernière retouche : proportions du crop 1281 × 679 reprises dans HTML/CSS, titre réduit, plafond intérieur du héros élargi à 1320 px et photo desktop avancée de 1,5rem dans l’espace entre colonnes. En Chrome/WebKit, la règle vise seulement les scrollbars verticales ; l’horizontale reste intacte, Firefox conserve ses barres standard. Build complet et compilation Sass réussis, contrôle visuel Chrome à refaire. Photo complète bord à bord dès 1200 px, dans la colonne droite entre 768 et 1199 px, au-dessus du texte sous 768 px. Citation visible dans les sept langues ; encart « Votre fiduciaire à Lausanne » retiré de l’accueil. [Rapport](RAPPORT-2026-12-26.md).

La page statique `/portail/` reste une démonstration visuelle : ses ajouts restent dans l’onglet et disparaissent au rechargement. En local, l’accès au pilote connecté est affiché uniquement lorsque `/health` répond HTTP 200 avec CORS pour une origine loopback. La recette du 16 décembre a validé la connexion Alpha, ses deux dossiers, les formats de dépôt, le refus du dossier Bêta et la déconnexion. Le parcours OCR client–agent–gestionnaire est également vérifié sur une pièce fictive. Le service `4179` a été redémarré avec le code courant et son healthcheck répond 200. Le déploiement authentifié de production n’est pas fait. Voir [le rapport du jour](RAPPORT-2026-12-16.md) et [le kit du pilote](pilote-vaud/README.md#parcours-client--gestionnaire--client).

**Écart avec le cahier Winbiz :** l’« Espace client » actuel sert au dépôt de pièces fiscales et à leur publication. Il ne suit pas encore le workflow comptable des deux textes transmis : fiches mandats, dépôt/analyse comptable, écritures et résultats Winbiz. Le front-end devra être complété pour ce workflow avant de terminer le lot Winbiz.

Le rapport initial du 11 décembre (`RAPPORT-2026-12-11.md`), la feuille de route (`roadmap.md`) et le comparatif avant et après (`.hallmark/compare.html`) restent disponibles dans la copie locale du projet.

[Point du soir sur le pilote Vaud et la décision Node.js](RAPPORT-2026-12-12.md)

## Améliorations réalisées

- [x] Réunir le dossier et l’année au-dessus des documents et du suivi.
- [x] Afficher la pièce attendue avant la liste, avec le bouton « Ajouter des pièces ». Pour les autres dossiers ou années, afficher un bloc de dépôt générique.
- [x] Nommer les fichiers choisis avant de confirmer l’ajout. Afficher les formats acceptés, la limite de 10 Mo par fichier et une erreur exploitable.
- [x] Distinguer visuellement « Ajout local », « Reçu », « Validé » et « Disponible ». Confirmer l’ajout local dans la liste et conserver l’étape du dossier.
- [x] Donner une indication adaptée aux listes vides et afficher « En attente de pièces » pour l’année sans historique.
- [x] Conserver le tableau en largeur et présenter des lignes empilées sur téléphone.

## Vérifications

- [x] Chrome de 320 à 1 920 px. Sélecteurs, bouton d’ajout et liste utilisables aux six largeurs testées.
- [x] Changement de dossier, d’année et d’onglet, restauration des filtres via l’URL et affichage de secours sans JavaScript.
- [x] Ajout multiple, nom de fichier long, rejet d’un format refusé, d’un fichier vide et d’un fichier de plus de 10 Mo.
- [x] Ouverture des détails, génération du PDF d’exemple, téléchargement du fichier local, fermeture au clavier et retour du focus après ajout.
- [x] Compilation avec la base `/fudiciaire/`, prérendu des 15 pages publiques et 11 tests du chatbot réussis.

## Prochaine revue avec le cabinet

- [ ] Faire essayer sur téléphone le dossier privé 2026 et le dépôt de deux pièces fictives.
- [ ] Valider avec le gestionnaire les mots affichés aux clients pour une pièce reçue, validée, publiée ou retirée.
- [ ] Confirmer qui peut consulter, rattacher, valider et publier les documents pour les dossiers privés et d’entreprise.
- [ ] Vérifier la démonstration GitHub Pages après déploiement et confirmer où héberger le futur portail privé.

## Front-end restant avant déploiement

- [x] Vérifier dans Chrome les 15 routes publiques aux six largeurs 320, 375, 768, 1024, 1440 et 1920 px et aux sept zooms 50, 80, 100, 125, 150, 200 et 400 % : aucun débordement horizontal ni texte visible détecté coupé. Vérifier le menu ouvert, son dernier lien et la fermeture par Échap aux largeurs mobiles. [Rapport du 26 décembre](RAPPORT-2026-12-26.md)
- [ ] Faire une revue visuelle manuelle des pages publiques sur ordinateur, tablette et téléphone ; corriger les écarts de mise en page, navigation et contenu constatés.
- [x] Vérifier le parcours de connexion depuis `/portail/` : connexion Alpha, deux dossiers accessibles, formats de dépôt affichés et accès coupé après déconnexion. La réponse HTTP 200 du healthcheck affiche le lien ; une réponse 401 le masque. [Rapport du 16 décembre](RAPPORT-2026-12-16.md)
- [x] Redémarrer le service local du port `4179` avec le code courant ; `/health` répond HTTP 200/CORS et le lien connecté s’affiche depuis `/portail/`. [Rapport du 16 décembre](RAPPORT-2026-12-16.md)
- [x] Suivre une pièce PNG fictive jusqu’au résultat OCR et au PDF dans l’espace client et la fiche gestionnaire. [Rapport du 16 décembre](RAPPORT-2026-12-16.md)
- [ ] Faire valider les libellés et états d'interface par le cabinet sur le parcours client et gestionnaire, au-delà des pièces fictives déjà testées en local.
- [ ] Faire évoluer l'« Espace client » au-delà du dépôt fiscal actuel pour intégrer le workflow des trois écrans Winbiz : fiches mandats, dépôt/analyse comptable, résultats/CSV/alertes. [Cahier des charges](CAHIER-DES-CHARGES-WINBIZ.md)
- [ ] Remplacer la maquette statique `/portail/` par l'interface client reliée au backend de production ; garder séparées la confirmation de dépôt, la validation du gestionnaire et la publication.
- [ ] Relier l'interface gestionnaire de production aux droits par mandat, aux décisions, aux erreurs de traitement et aux retraits de publication.
- [ ] Refaire la recette front-end depuis la dernière copie kDrive sur un second ordinateur et sur téléphone avant déploiement.

## Lot 1 de la roadmap

- [x] Sur le service client local, ouvrir les dossiers autorisés avec un code à usage unique et vérifier que la révocation coupe une session existante.

- [x] Comparer deux versions de déclaration fictive et retrouver la version finale retenue par le gestionnaire après redémarrage.

- [x] Tester le traitement d’une pièce après validation et la consultation du journal sur la fiche du gestionnaire.

- [x] Relier la file locale au CSV du pilote et vérifier la réimportation après correction du rattachement.

- [x] Tester la décision du gestionnaire sur deux certificats fictifs dans la file locale sur PC. Le dossier, l’année, le statut et le motif sont conservés dans SQLite. [Essayer la file](pilote-vaud/README.md#essayer-la-file-du-gestionnaire-sur-pc)
- [x] Relier le dépôt client fictif à la file du gestionnaire, publier une pièce validée, la télécharger avec le bon compte et confirmer le refus d’un autre compte puis le retrait d’accès. [Parcours local](pilote-vaud/README.md#parcours-client--gestionnaire--client)
- [x] Lancer l’agent local après dépôt : détecter PDF/JPG/PNG/WebP, convertir les images en PDF, conserver l’original et afficher l’OCR dans la fiche gestionnaire. Recette sur les quatre formats, un scan illisible et un PDF composite. Aucun appel API externe. [Essai de l’agent](pilote-vaud/README.md#essai-ocr-depuis-le-portail-local)

- [ ] Adapter les invitations, les sessions et les droits par mandat à l’architecture de production. Le pilote local utilise des codes à usage unique et vérifie les droits Alpha/Bêta.
- [ ] Préparer MariaDB, les migrations et le stockage privé des fichiers.
- [ ] Déployer et relier le portail web authentifié de production à la file du gestionnaire.
- [ ] Valider le parcours complet sur téléphone. Un client retrouve sa pièce sous la bonne année après publication. Un autre compte se voit refuser la liste et le téléchargement par URL directe.
- [x] Vérifier sur les six PDF fictifs l’inventaire Node.js, la relance et les copies classées depuis le poste synchronisé. L’utilisateur a confirmé les six copies dans kDrive Web. [Rapport du 13 décembre](RAPPORT-2026-12-13.md)
- [ ] Raccorder les e-mails et les propositions de classement IA à la file commune. L’agent local détecte et convertit déjà les PDF, JPG, PNG et WebP pour la recette. [Checklist de la roadmap](CHECKLIST-ROADMAP.md)
- [ ] Configurer le SMTP du pilote, vérifier la notification après un dépôt fictif et consigner la réception. Le code utilise Nodemailer et une file persistante SQLite; les paramètres du fournisseur et une adresse de test restent à fournir. [Guide du pilote](pilote-vaud/README.md#notification-e-mail-après-un-dépôt-client) · [Rapport du 30 décembre](RAPPORT-2026-12-30.md)
