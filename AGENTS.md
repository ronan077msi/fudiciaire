# Règles de travail — Fiduciaire Pfister

## Synchronisation kDrive et recette à distance

Chaque avancement qui modifie le code, la configuration, la documentation, une feuille de route ou une checklist doit être synchronisé dans kDrive avant de conclure le travail.

1. Mettre à jour le document concerné et les liens vers [SUIVI-PROJET.md](SUIVI-PROJET.md), la [roadmap](roadmap.md), la [checklist](CHECKLIST-ROADMAP.md) et le rapport daté pertinent. Ne cocher une étape qu’avec une preuve consignée.
2. Depuis la racine du projet, exécuter `./synchroniser-kdrive.ps1 -KDriveRoot 'C:\Users\HP\kDrive interne@ik.me'`. Le script crée une copie datée dans `Fiduciaire_Pfister_Projet` et met à jour `_DERNIERE-SYNCHRO.txt`.
3. Attendre la fin de la synchronisation kDrive, puis vérifier dans kDrive Web que le pointeur et les fichiers attendus sont visibles.
4. Avant tout déploiement logiciel, récupérer la dernière copie sur un second ordinateur connecté au kDrive. Copier l’instantané dans un dossier de travail hors kDrive avant d’installer les dépendances ou de lancer un build, pour éviter de synchroniser `node_modules` et `dist`. Exécuter la recette correspondant au changement et consigner le poste, la date, les commandes/parcours et le résultat dans `Fiduciaire_Pfister_Projet/RECETTES_DISTANTES`, puis reporter la preuve dans la checklist et un rapport daté. Ce contrôle du code est distinct de l’essai de dépôt simultané Suisse–Madagascar : celui-ci se fait avec le lien de la boîte kDrive et les PDF fictifs, sans copier le projet ni installer Node.js sur les deux postes.
5. Ne pas déployer tant que la recette distante prévue pour le changement n’est pas consignée comme réussie et que les blocages de préparation à la production ne sont pas levés.

Utiliser uniquement des données fictives dans ces copies et recettes. Le script exclut `.git`, `node_modules`, `dist`, `.agents`, `.hallmark`, les exports sources de `donner_site_mere`, les secrets `.env`, les bases de données et les fichiers journaux. Il conserve les instantanés antérieurs et ne supprime rien dans kDrive. Ne jamais synchroniser de document client réel ou de secret.

## Tenue de l’avancement

- `SUIVI-PROJET.md` est l’index de l’état courant et des prochaines actions.
- `roadmap.md` décrit le périmètre et les jalons ; `CHECKLIST-ROADMAP.md` porte les résultats à vérifier.
- `AVANCEMENT.md` et `CHECKLIST-PORTAIL.md` suivent le site et sa démonstration.
- Les `RAPPORT-AAAA-MM-JJ.md` consignent les changements et preuves du jour ; `RAPPORT-TRAVAUX.md` conserve l’historique du site.
- Garder les documents de recette et de projet liés plutôt que de recopier des feuilles de route entières. Toute divergence d’état se résout en faveur de la preuve la plus récente, puis se corrige dans les documents reliés.
