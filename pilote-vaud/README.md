# Lot 0 — Kit de recette fiscale Vaud

Tous les documents de ce dossier sont fictifs et portent la mention **TEST**. Les questionnaires PDF servent à vérifier le rattachement des fichiers en attendant le questionnaire fiscal du cabinet.

## Dépôts à tester

| Réception | Mandat fictif | Fichiers à déposer | Résultat attendu |
| --- | --- | --- | --- |
| [VD-2026-TEST-A-R01](receptions/VD-2026-TEST-A-R01/) | VD-2026-TEST-A · Alpha Test | Questionnaire et certificat de salaire | Deux pièces rattachées au dossier Alpha 2026. |
| [VD-2026-TEST-B-R01](receptions/VD-2026-TEST-B-R01/) | VD-2026-TEST-B · Bêta Test | Questionnaire et certificat de salaire portant les mêmes noms que dans le dépôt Alpha | Deux pièces rattachées au dossier Bêta 2026. |
| [VD-2026-TEST-A-R02](receptions/VD-2026-TEST-A-R02/) | VD-2026-TEST-A · Alpha Test | Attestation 3a et certificat déjà présent dans R01 | Une nouvelle pièce et une réception en doublon tracée. Les pièces et l’inventaire de R01 sont toujours disponibles. |

L’[inventaire attendu](inventaire-attendu.csv) donne les six lignes de réception et le classement de référence. Le cabinet valide les catégories et les destinations avant le déplacement définitif.

## Test depuis la boîte kDrive gratuite

1. Ouvrir le lien de la boîte de dépôt et sélectionner les quatre PDF dans [01-envois-initiaux](depot-kdrive/01-envois-initiaux/).
2. Dans kDrive, vérifier la présence de deux PDF dont le nom commence par `VD-2026-TEST-A-R01__` et de deux PDF dont le nom commence par `VD-2026-TEST-B-R01__`.
3. Ouvrir le même lien et sélectionner les deux PDF dans [02-complement-alpha](depot-kdrive/02-complement-alpha/). Vérifier que les six PDF sont visibles et que les deux nouveaux noms commencent par `VD-2026-TEST-A-R02__`.
4. Comparer le résultat à l’[inventaire attendu](inventaire-attendu.csv). Les deux certificats de salaire d’Alpha ont le même contenu et appartiennent à deux réceptions distinctes. Le certificat de Bêta est un document distinct.

## Règle de rattachement proposée

Pour ce test, le préfixe avant `__` identifie la réception et le texte après le séparateur reprend le nom original. Le registre associe la référence au mandat et à l’année. Un fichier dont la référence est absente ou inconnue passe **À vérifier**.

Enregistrer une ligne par fichier reçu avec l’identifiant de réception et l’identifiant du fichier source. Après vérification du mandat, comparer l’empreinte aux pièces déjà reçues pour ce mandat. Un doublon reste dans l’inventaire avec sa référence d’origine. Une relance du même import réutilise la ligne existante.

Les PDF préfixés servent à la recette sur kSuite Free. Dans le futur portail, le système associera lui-même les fichiers à une référence de réception. [Boîtes de dépôt kDrive](https://www.infomaniak.com/fr/support/faq/2386/kdrive-creer-et-gerer-des-boites-de-depot-pour-recevoir-des-fichiers-de-contacts) · [Disponibilité de WebDAV](https://www.infomaniak.com/fr/support/faq/2409/kdrive-se-connecter-via-le-protocole-webdav-pour-acceder-aux-fichiers-a-distance)

## Classement manuel de test

La réception à plat des six PDF préfixés a été confirmée sur kSuite Free. Pour la suite du test, utiliser `CLASSEMENT_VAUD_TEST` comme racine de travail dans kDrive. Copier les pièces reçues vers la destination indiquée dans l’[inventaire attendu](inventaire-attendu.csv). Les colonnes `fichier_kdrive`, `dossier_cible` et `nom_cible` donnent le fichier à prendre, son dossier d’arrivée et le nom prévu.

Le résultat attendu est **3 pièces à traiter pour Alpha**, **2 pour Bêta** et **1 doublon Alpha à vérifier**. Après confirmation, le doublon va dans `03_Non_Retenu_Inutile` et reste dans l’inventaire.

**Classement manuel validé.** Les dossiers Alpha et Bêta contiennent respectivement trois et deux pièces à traiter. Le second certificat Alpha, identique au premier d’après son empreinte SHA-256, est rangé dans `03_Non_Retenu_Inutile`. [Rapport du 13 décembre](../RAPPORT-2026-12-13.md)

## Recette du premier script Node.js

Depuis la racine du projet, exécuter avec Node.js 24.

```powershell
node pilote-vaud/generer-inventaire.ts
```

Le [script TypeScript](generer-inventaire.ts) lit les PDF locaux dans `depot-kdrive/` et enregistre la prévisualisation dans `pilote-vaud/inventaire-genere.csv`. Le préfixe de réception sert à retrouver le mandat dans le registre fictif. L’empreinte SHA‑256 repère le certificat Alpha déjà reçu. Une référence absente ou inconnue, ou un certificat Alpha renvoyé avec un contenu différent, donne une ligne **À vérifier**.

Comparer le résultat à l’[inventaire attendu](inventaire-attendu.csv). Il doit contenir **six entrées pour trois réceptions**, dont **un doublon relié au certificat d’origine**. Une relance sur le même jeu doit donner les mêmes références et les mêmes décisions. L’OCR et les propositions IA feront l’objet d’un essai distinct après validation de cette base.

**Recette locale validée le 13 décembre.** Deux exécutions ont produit le CSV de référence à l’identique. Le doublon pointe vers `VD-2026-TEST-A-R01/src-a-2`. Les certificats téléchargés ont la même empreinte SHA-256 et l’utilisateur a confirmé le classement du doublon R02 dans kDrive. [Rapport du jour](../RAPPORT-2026-12-13.md)

Pour reproduire le classement manuel avec les six PDF fictifs, lancer `node pilote-vaud/generer-inventaire.ts --classer-local` depuis la racine du projet. Les copies sont placées dans `pilote-vaud/classement-local/2026/VD/`. Le classement peut commencer avec les quatre PDF initiaux. Ajouter ensuite les deux fichiers du complément Alpha au dépôt et relancer la même commande. Le script vérifie les copies existantes, ajoute les pièces manquantes puis publie le CSV. La recette du 14 décembre sur PC a vérifié la reprise après interruption pendant l’écriture du complément dans les deux modes de classement.

## Premier essai de lecture sur le kit fictif

Le 14 décembre, PDF.js a extrait le texte des six PDF des trois réceptions de référence. Le canton VD et la période fiscale 2026 sont lisibles sur les six fichiers. Les trois exemplaires de certificats de salaire donnent la période exacte du 01.01.2026 au 31.12.2026.

Un second essai a rendu chaque page en image puis appliqué l’OCR français de Windows. Les titres, le mandat et le canton sont lisibles sur les six images. Sur les certificats de salaire, l’OCR a déformé les dates et éloigné l’année de son libellé. Ces champs nécessitent un contrôle avant toute proposition de période. Le certificat Alpha renvoyé dans R02 indique toujours R01 dans son contenu. La référence du nouvel envoi provient donc du dépôt.

Les images de cet essai proviennent de PDF propres. La vérification sur un scan illisible, une photo HEIC et un PDF composite reste ouverte. L’essai a été exécuté localement et aucune pièce n’a été publiée.

## Classement automatique sur kDrive

Pour tester la synchronisation, lancer `node pilote-vaud/generer-inventaire.ts --classer-kdrive-test "CHEMIN_DU_KDRIVE"` depuis la racine du projet. Le programme lit les six PDF fictifs sous `pilote-vaud-test` et place les copies dans `CLASSEMENT_VAUD_AUTO_TEST`. Vérifier ensuite le résultat dans kDrive Web.

**Résultat vérifié sur kDrive Web.** Après deux exécutions sur le poste synchronisé, l’utilisateur a retrouvé les trois pièces d’Alpha, les deux pièces de Bêta et la copie du doublon Alpha R02 dans le dossier automatique.

## À valider avec le cabinet

| Point | Décision attendue |
| --- | --- |
| Questionnaire fiscal | Fournir la version utilisée par le cabinet et confirmer les champs de rattachement. |
| Gestionnaire pilote | Désigner la personne qui contrôle le rattachement, le classement et la recette. |
| Accès | Valider le rôle de l’administrateur de la boîte de dépôt, du gestionnaire et du client qui déposera. |
| Conservation | Fixer les règles de conservation du dépôt d’origine, des doublons et des journaux. |
| Accès du futur serveur | Choisir le mode d’accès et vérifier les droits du compte qui l’utilisera. La lecture et le classement via le poste synchronisé sont validés avec l’offre gratuite. |

[Checklist de la roadmap](../CHECKLIST-ROADMAP.md) · [Roadmap](../roadmap.md)
