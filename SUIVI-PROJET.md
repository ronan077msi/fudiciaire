# Suivi général — Fiduciaire Pfister

**Mise à jour : 16 décembre 2026.** Utiliser cette page pour retrouver l’état global, puis ouvrir la roadmap ou la checklist de chaque chantier. Toute avancée doit être copiée dans kDrive et vérifiée à distance avant déploiement, selon les [règles du projet](AGENTS.md).

**Synchronisation courante :** un instantané daté du projet a été créé dans `Fiduciaire_Pfister_Projet` sur le dossier kDrive de ce poste. La présence sur kDrive Web et le test sur un second ordinateur restent à confirmer. L’index kDrive `_DERNIERE-SYNCHRO.txt` indique la copie à prendre.

## État actuel

| Chantier | État | Prochaine preuve attendue |
| --- | --- | --- |
| Site public Fiduciaire Pfister | Accueil et pages principales réalisés ; vérifications de build consignées. Contrôle visuel complet multi-écrans et publication restent à faire. | Recette depuis la copie kDrive sur un second ordinateur, puis revue visuelle. Voir [avancement du site](AVANCEMENT.md) et [historique des travaux](RAPPORT-TRAVAUX.md). |
| Pilote fiscal Vaud et kDrive | Réceptions/classement fictifs vérifiés ; agent kDrive a converti une image fictive depuis le dossier synchronisé et a produit un PDF relisible et un rapport OCR. | Confirmer les sorties sur kDrive Web, puis effectuer un essai réel de synchronisation entre deux ordinateurs, Madagascar et Suisse. Voir [rapport du 16 décembre](RAPPORT-2026-12-16.md) et [kit de recette](pilote-vaud/README.md). |
| Portail client et file gestionnaire | Parcours complet vérifié localement sur données fictives. La page `/portail/` reste une maquette ; les serveurs de démonstration utilisent SQLite et `127.0.0.1`. | Recette distante de la copie kDrive ; ensuite cadrage et implémentation de l’environnement de production. Voir [checklist du portail](CHECKLIST-PORTAIL.md). |
| OCR et IA | OCR Windows local et conversions PDF testés. Aucun appel à une API IA ; extraction structurée, propositions de classement et validations restent à intégrer. | Tester depuis la copie kDrive distante puis décider du périmètre et des services IA avant toute donnée réelle. |
| Production | Non déployée. Hébergement, base de production, stockage privé, sécurité, restauration et validations du cabinet restent ouverts. | Lever les tâches de préparation de production de la [roadmap](roadmap.md#préparation-de-la-production) après recette distante. |
| Précomptabilisation Winbiz | Périmètre proposé, priorité et budget à arbitrer. | Décision du cabinet avant de démarrer ce chantier. |

## Prochaines actions, dans l’ordre

1. Ouvrir dans kDrive Web `_DERNIERE-SYNCHRO.txt`, puis confirmer que la copie de projet et les résultats de conversion kDrive sont visibles.
2. Sur un second ordinateur, récupérer la dernière copie datée de `Fiduciaire_Pfister_Projet`, la copier hors du dossier synchronisé, exécuter `npm ci` puis `npm run build`, et déposer le résultat dans `Fiduciaire_Pfister_Projet/RECETTES_DISTANTES`. Reporter ensuite la preuve dans [CHECKLIST-ROADMAP.md](CHECKLIST-ROADMAP.md) et un rapport daté.
3. Réaliser la recette de dépôt simultané depuis les postes de Madagascar et de Suisse avec les quatre PDF fictifs, comparer les fichiers reçus aux originaux et vérifier leur rattachement.
4. Compléter les essais sur téléphone et les validations du cabinet avant toute préparation de déploiement.

## Documents de référence

- [Roadmap fonctionnelle et architecture](roadmap.md)
- [Checklist des lots et recettes](CHECKLIST-ROADMAP.md)
- [Checklist et démonstration du portail](CHECKLIST-PORTAIL.md)
- [Avancement du site](AVANCEMENT.md)
- [Mode d’emploi de la recette client / kDrive](MODE-EMPLOI-DEPOT-CLIENT.md)
- [Kit et procédure de recette kDrive/OCR](pilote-vaud/README.md)
- [Rapport le plus récent](RAPPORT-2026-12-16.md)
- [Historique des travaux du site](RAPPORT-TRAVAUX.md)

## Synchroniser le projet dans kDrive

Depuis PowerShell à la racine du projet :

```powershell
./synchroniser-kdrive.ps1 -KDriveRoot 'C:\Users\HP\kDrive interne@ik.me'
```

Le script produit un instantané daté sous `Fiduciaire_Pfister_Projet` et un pointeur vers l’instantané courant. Attendre sa synchronisation dans kDrive avant la recette sur l’autre ordinateur. Les anciennes copies ne sont pas supprimées.
