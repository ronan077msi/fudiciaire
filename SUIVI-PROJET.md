# Suivi général — Fiduciaire Pfister

**Mise à jour du 20 décembre 2026.** Utiliser cette page pour retrouver l’état global, puis ouvrir la roadmap ou la checklist de chaque chantier. Toute avancée doit être copiée dans kDrive et vérifiée à distance avant déploiement, selon les [règles du projet](AGENTS.md).

**Synchronisation courante :** un instantané daté du projet a été créé dans `Fiduciaire_Pfister_Projet` sur le dossier kDrive de ce poste. La présence sur kDrive Web et le test sur un second ordinateur restent à confirmer. L’index kDrive `_DERNIERE-SYNCHRO.txt` indique la copie à prendre.

## État actuel

**Point du 21 décembre sur la livraison du 20.** Le classement fiscal est disponible en ligne de commande sur la branche pilote (`60f5668`). La file gestionnaire affiche déjà le traitement OCR. L’affichage de la rubrique proposée et de sa citation constitue le prochain travail d’intégration après l’essai du modèle du cabinet. [Rapport et vérification de l’instantané](RAPPORT-2026-12-20.md)

| Chantier | État | Prochaine preuve attendue |
| --- | --- | --- |
| Site public Fiduciaire Pfister | Accueil et pages principales réalisés ; vérifications de build consignées. Le serveur de développement est sur `127.0.0.1:5176`. Le lien local vers le pilote connecté exige un `/health` HTTP 200 avec CORS loopback ; son affichage a été vérifié après redémarrage de `4179`. Le contrôle visuel manuel multi-écrans reste ouvert. | Faire la revue visuelle sur ordinateur, tablette et téléphone, puis réaliser la recette du code depuis la copie kDrive sur un second ordinateur. Voir [avancement du site](AVANCEMENT.md), [checklist portail](CHECKLIST-PORTAIL.md) et [historique des travaux](RAPPORT-TRAVAUX.md). |
| Pilote fiscal Vaud et kDrive | Réceptions/classement fictifs vérifiés ; agent kDrive a converti une image fictive depuis le dossier synchronisé et a produit un PDF relisible et un rapport OCR. | Confirmer les sorties sur kDrive Web, puis effectuer un essai réel de synchronisation entre deux ordinateurs, Madagascar et Suisse. Voir [rapport du 16 décembre](RAPPORT-2026-12-16.md) et [kit de recette](pilote-vaud/README.md). |
| Portail client et file gestionnaire | Connexion Alpha, deux dossiers, accès Bêta refusé (404), dépôt PNG, OCR, conversion PDF, mise à jour des deux interfaces et déconnexion vérifiés sur données fictives. Healthcheck HTTP 200/CORS et affichage du lien confirmés sur `4179`. Parcours local sur SQLite ; aucun écran Winbiz ni déploiement de production. | Faire valider les libellés avec le cabinet, puis consigner la recette distante kDrive avant le lot front-end comptable. Voir [travaux front-end ouverts](CHECKLIST-PORTAIL.md#front-end-restant-avant-déploiement), le [kit du pilote](pilote-vaud/README.md#parcours-client--gestionnaire--client) et le [cahier Winbiz](CAHIER-DES-CHARGES-WINBIZ.md). |
| OCR et IA | L’agent Node.js propose une rubrique du référentiel avec page et extrait. Huit tests passent avec Infomaniak simulé. | Tester sur le produit IA du cabinet avec une pièce fictive et faire valider les suggestions par le gestionnaire. Voir le [rapport](RAPPORT-2026-12-20.md). |
| Production | Hébergement Web Infomaniak avec Node.js retenu. Souscription et déploiement à venir. | Valider le coût au panier et tester l’isolement des mandats, l’authentification du cabinet, la restauration et les limites OCR selon la [roadmap](roadmap.md#préparation-de-la-production). |
| Précomptabilisation Winbiz | Cahier des charges regroupé ; aucun moteur comptable ni export n’est implémenté. Réalisation positionnée en fin de projet, avant déploiement. | Après le front-end et les recettes distantes, valider le modèle CSV et les règles avec le cabinet, puis réaliser le pilote Winbiz de test. Voir le [cahier des charges](CAHIER-DES-CHARGES-WINBIZ.md) et la [checklist](CHECKLIST-ROADMAP.md#précomptabilisation-winbiz-cloud). |

## Prochaines actions, dans l’ordre

1. Ouvrir dans kDrive Web `_DERNIERE-SYNCHRO.txt`, puis confirmer que la copie de projet et les résultats de conversion kDrive sont visibles.
2. Réaliser l'essai de dépôt simultané depuis Madagascar et la Suisse : ouvrir le lien de la boîte kDrive sur les deux postes, déposer les quatre PDF fictifs, puis vérifier les quatre réceptions, leur contenu et leur rattachement. Cet essai n'exige pas de copier le code ni d'exécuter un build sur ces postes.
3. Terminer la revue visuelle du site public et les interfaces client/gestionnaire ; consigner les retours de la recette distante et mobile dans [CHECKLIST-PORTAIL.md](CHECKLIST-PORTAIL.md).
4. Pour la recette du code avant déploiement, sur un second ordinateur distinct ou après la recette de dépôt, copier l'instantané kDrive hors du dossier synchronisé, exécuter `npm ci` puis `npm run build`, et déposer le résultat dans `Fiduciaire_Pfister_Projet/RECETTES_DISTANTES`.
5. En fin de projet, terminer le lot Winbiz décrit dans le [cahier des charges](CAHIER-DES-CHARGES-WINBIZ.md), valider son import sur le Winbiz Cloud de test et lever les autres blocages de production avant déploiement.

## Documents de référence

- [Conseils pour réduire les coûts des agents Node.js](TIPS-OUTILS-GRATUITS-NODE.txt)
- [Roadmap fonctionnelle et architecture](roadmap.md)
- [Checklist des lots et recettes](CHECKLIST-ROADMAP.md)
- [Checklist et démonstration du portail](CHECKLIST-PORTAIL.md)
- [Avancement du site](AVANCEMENT.md)
- [Mode d’emploi de la recette client / kDrive](MODE-EMPLOI-DEPOT-CLIENT.md)
- [Kit et procédure de recette kDrive/OCR](pilote-vaud/README.md)
- [Référentiel de nommage des pièces fiscales](REFERENTIEL-NOMMAGE-PIECES-FISCALES.md)
- [Rapport le plus récent](RAPPORT-2026-12-20.md)
- [Historique des travaux du site](RAPPORT-TRAVAUX.md)

## Synchroniser le projet dans kDrive

Depuis PowerShell à la racine du projet :

```powershell
./synchroniser-kdrive.ps1 -KDriveRoot 'C:\Users\HP\kDrive interne@ik.me'
```

Le script produit un instantané daté sous `Fiduciaire_Pfister_Projet` et un pointeur vers l’instantané courant. Attendre sa synchronisation dans kDrive avant la recette sur l’autre ordinateur. Les anciennes copies ne sont pas supprimées.
