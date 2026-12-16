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

Pour l’essai avec deux PC, suivre la [procédure Suisse–Madagascar](../RAPPORT-2026-12-16.md#essai-prévu-entre-madagascar-et-la-suisse). Depuis la Suisse, utiliser le lien direct de la boîte ci-dessous.

[Ouvrir la boîte de dépôt du pilote Vaud](https://kdrive.infomaniak.com/app/collaborate/5259619/9357bf51-7c6c-4034-b0d3-3e07ce4aac25). Sur le site, le bouton « Déposer mes pièces de test » se trouve sous la checklist de la page Déclaration d’impôts.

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

Les images du 14 décembre proviennent de PDF propres. Les essais complémentaires du 15 décembre sont détaillés ci-dessous. Pour reprendre le lot 1A, suivre la [procédure de dépôt depuis deux téléphones](../RAPPORT-2026-12-15.md#reprendre-la-recette-sur-deux-téléphones).

### Essai du 15 décembre sur trois pièces difficiles

| Fichier fictif | Résultat observé | Suite pour le gestionnaire |
| --- | --- | --- |
| [Attestation HEIC](essais-lecture/attestation-fictive.heic) | Après décodage local en PNG (1 071 × 1 516), l’OCR français de Windows lit le mandat Alpha, la réception R02, VD, 2026 et le troisième pilier 3a. | Vérifier ces champs et les rapprocher de la réception avant classement. |
| [Scan illisible](essais-lecture/scan-illisible.pdf) | PyMuPDF extrait une page sans texte. L’OCR français du rendu à 150 ppp renvoie une chaîne vide. | Demander une copie lisible. Le mandat et la période restent indéterminés. |
| [PDF composite](essais-lecture/composite-alpha-beta.pdf) | L’extraction page par page donne un certificat de salaire Alpha en page 1 et un questionnaire fiscal Bêta en page 2. | Conserver l’original et faire valider la séparation et le rattachement de chaque page avant publication. |

Sur une copie temporaire du pilote, la prévisualisation TypeScript produit trois lignes « À vérifier », chacune avec un mandat et une destination vides. Les trois noms sont dépourvus de préfixe de réception. La lecture du contenu ci-dessus a été effectuée séparément du script de classement. Aucune pièce de cet essai n’a été copiée dans kDrive.

### Année et canton du certificat Alpha

Le 15 décembre, l’extraction du texte a confirmé que le [premier certificat](essais-lecture/certificat-2025.pdf) couvre la période du 01.01.2025 au 31.12.2025, alors que la réception Alpha concerne 2026. Le [second certificat](essais-lecture/certificat-canton-inconnu.pdf) couvre 2026 et porte la mention « Canton : ?? ». Le gestionnaire doit confirmer la période de rattachement du premier et le canton du second.

Pour reproduire l’essai, travailler sur une copie temporaire du dossier du pilote. Remplacer successivement le contenu du certificat Alpha R01 dans `depot-kdrive/01-envois-initiaux/` par chaque PDF en conservant le nom du dépôt. Garder les témoins de `receptions/` intacts. Lancer la prévisualisation, puis le classement local pour chaque variante.

Dans les deux essais, la réception et le mandat Alpha restent identifiés. Le certificat passe « À vérifier » sans numéro de pièce ni destination. Le renvoi R02 reste également en vérification puisque son original attendu manque. Le classement refuse le lot avant toute copie. Avec les six originaux, le CSV généré est identique à l’inventaire attendu. Ce contrôle compare le contenu aux témoins du kit fictif. L’interprétation automatique du canton et de l’année de pièces nouvelles relève du lot OCR.

## Classement automatique sur kDrive

Pour tester la synchronisation, lancer `node pilote-vaud/generer-inventaire.ts --classer-kdrive-test "CHEMIN_DU_KDRIVE"` depuis la racine du projet. Le programme lit les six PDF fictifs sous `pilote-vaud-test` et place les copies dans `CLASSEMENT_VAUD_AUTO_TEST`. Vérifier ensuite le résultat dans kDrive Web.

**Résultat vérifié sur kDrive Web.** Après deux exécutions sur le poste synchronisé, l’utilisateur a retrouvé les trois pièces d’Alpha, les deux pièces de Bêta et la copie du doublon Alpha R02 dans le dossier automatique.

## Essayer la file du gestionnaire sur PC

À la racine du projet, lancer `node pilote-vaud/gestionnaire.mjs` avec Node.js 24, puis ouvrir [la file locale](http://127.0.0.1:4178/). Sélectionner le certificat 2025, ouvrir son PDF, conserver Alpha, choisir 2025 et « Rattachement validé ». Indiquer le motif et enregistrer. Pour le certificat au canton indéterminé, garder « À vérifier » et préciser le renseignement attendu. Revenir à la file pour relire les deux statuts.

Le bouton **Importer l’inventaire** lit `inventaire-genere.csv` et ajoute les lignes portant exactement « À vérifier ». Les deux exemples du kit restent disponibles. Les doublons suivent leur propre décision dans le CSV. Pour un inventaire produit depuis kDrive, définir `PFISTER_DEPOT` sur le dossier synchronisé `pilote-vaud-test` avant de lancer le serveur. Par défaut, les fichiers sont recherchés sous `pilote-vaud/depot-kdrive`. La variable `PFISTER_INVENTAIRE` permet de sélectionner un CSV de recette.

La base locale `.pfister-pilote-vaud/verification.sqlite` conserve la pièce importée, son chemin source, son empreinte et la dernière décision. Une nouvelle lecture du même CSV conserve les corrections. Si une source est absente, ambiguë ou a changé de contenu pour la même identité, le lot entier est refusé. Pour essayer avec une pièce à vérifier, placer une copie du certificat 2025 sans préfixe dans un dépôt de test isolé et générer son CSV en prévisualisation.

Après avoir enregistré « Rattachement validé », sélectionner « Traitée », indiquer le motif du traitement et enregistrer. Si le dossier ou l’année doivent changer, valider d’abord cette correction. L’historique présente les décisions de la plus récente à la plus ancienne avec dossier, année, motif et heure UTC. Pour une pièce déjà modifiée avant la création du journal, seule la dernière décision disponible est reprise, avec la mention « date inconnue ».

### Choisir la déclaration finale

Depuis la file, ouvrir **Préparer les déclarations finales**, puis **Alpha · 2025**. Comparer le PDF V1 (salaire uniquement) et le PDF V2 (avec revenu accessoire). Cocher la version voulue et enregistrer. La fiche indique le choix du gestionnaire et sa date UTC. Le choix peut être corrigé depuis la même fiche. Alpha 2026 et Bêta 2025 ont chacun leur propre sélection. Cette étape reste interne au cabinet.

### Tester les accès clients sur PC

Depuis la racine du projet, démarrer `node pilote-vaud/espace-client.mjs`. Dans un autre terminal, lancer `node pilote-vaud/espace-client.mjs inviter alpha`, puis utiliser le code affiché sur [l’espace client local](http://127.0.0.1:4179/). Répéter avec `inviter beta` dans une fenêtre privée distincte. Chaque code est utilisable une fois pendant 15 minutes. Une session dure une heure. Une nouvelle invitation remplace les accès et sessions précédents de ce compte.

Alpha voit ses dossiers 2025 et 2026. Bêta voit son dossier 2025. Vérifier qu’un lien de dossier copié d’un compte vers l’autre est refusé. Lancer `node pilote-vaud/espace-client.mjs revoquer alpha` puis actualiser un ancien lien Alpha pour vérifier la révocation. Les PDF en préparation restent sur le service gestionnaire du port 4178. Les deux services sont réservés au poste local, dont l’utilisateur dispose aussi de l’outil gestionnaire. L’isolation des comptes décrite ici concerne le service client du port 4179.

## À valider avec le cabinet

**Archivage kDrive à la publication.** Au lancement du gestionnaire, définir `PFISTER_KDRIVE` sur la racine du kDrive synchronisé, ou `PFISTER_DEPOT` sur son sous-dossier `pilote-vaud-test`. Le bouton **Publier** copie le PDF choisi dans `CLASSEMENT_VAUD_AUTO_TEST/<année>/VD/VD_Test_<mandat>_<année>/04_Declaration_Finale/`. La publication s’active après vérification de la copie locale. L’application kDrive assure ensuite le transfert vers le Web. Une seconde publication réutilise une copie identique. Un fichier différent au même nom bloque l’opération. Le retrait ferme le lien client et conserve l’archive du cabinet.

Pour rendre une déclaration accessible sur le pilote, enregistrer la version finale puis utiliser le bouton **Publier** sur la fiche gestionnaire. Le client habilité retrouve le PDF dans le dossier de l’année concernée. **Retirer la publication** ferme l’accès par le lien existant. Un PDF déjà téléchargé reste sur le poste du destinataire.

| Point | Décision attendue |
| --- | --- |
| Questionnaire fiscal | Fournir la version utilisée par le cabinet et confirmer les champs de rattachement. |
| Gestionnaire pilote | Désigner la personne qui contrôle le rattachement, le classement et la recette. |
| Accès | Valider le rôle de l’administrateur de la boîte de dépôt, du gestionnaire et du client qui déposera. |
| Conservation | Fixer les règles de conservation du dépôt d’origine, des doublons et des journaux. |
| Accès du futur serveur | Choisir le mode d’accès et vérifier les droits du compte qui l’utilisera. La lecture et le classement via le poste synchronisé sont validés avec l’offre gratuite. |

[Checklist de la roadmap](../CHECKLIST-ROADMAP.md) · [Roadmap](../roadmap.md)
