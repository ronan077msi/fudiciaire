# Dépôt des pièces : portail client et kDrive

[Suivi général](SUIVI-PROJET.md) · [Roadmap](roadmap.md) · [Checklist](CHECKLIST-ROADMAP.md) · [Règles de synchronisation kDrive](AGENTS.md)

## Parcours du portail local

Pour la recette du portail, le client se connecte au service local du pilote. Il n’a pas besoin d’ouvrir kDrive.

Le parcours utilise deux serveurs locaux qui partagent une base SQLite. Dans deux fenêtres PowerShell ouvertes à la racine du projet, lancer :

```powershell
$env:PFISTER_PILOTE_DIR = Join-Path $env:TEMP 'pfister-parcours-client-test'
node pilote-vaud/gestionnaire.mjs
```

```powershell
$env:PFISTER_PILOTE_DIR = Join-Path $env:TEMP 'pfister-parcours-client-test'
node pilote-vaud/espace-client.mjs
```

Dans une troisième fenêtre PowerShell, utiliser le même dossier de base pour créer l’invitation du dossier fictif Alpha :

```powershell
$env:PFISTER_PILOTE_DIR = Join-Path $env:TEMP 'pfister-parcours-client-test'
node pilote-vaud/espace-client.mjs inviter alpha
```

Saisir le code affiché sur [le portail client local](http://127.0.0.1:4179/). Choisir le dossier Alpha 2026 et déposer un PDF ou une image fictive. L’agent local détecte le format, conserve l’original, convertit une image en PDF et lance l’OCR. Le gestionnaire ouvre ensuite [sa file locale](http://127.0.0.1:4178/), compare le texte reconnu et le PDF à la pièce source, vérifie le rattachement et l’année, puis publie la pièce. Le client autorisé peut alors la télécharger depuis son dossier. Bêta ne doit pas pouvoir ouvrir le lien Alpha ; le retrait de la publication doit couper l’accès.

Les adresses `127.0.0.1` ne sont accessibles que depuis le PC qui exécute les services. Ce parcours de démonstration utilise des pièces fictives et ne doit recevoir aucun document réel.

## Test de la boîte kDrive

Le test kDrive passe par le lien de la boîte de dépôt, pas par le portail. Pour la recette OCR, déposer les pièces fictives dans la boîte et attendre leur synchronisation dans `pilote-vaud-test`. L’agent du dossier synchronisé détecte le type, convertit les images en PDF et écrit les résultats dans `CLASSEMENT_VAUD_OCR_AGENT_TEST`, que kDrive resynchronise vers le Web. Il ne traite que les noms préfixés `VD-AAAA-TEST-...`; garder les documents réels hors de ce dossier de recette. La procédure complète se trouve dans le [kit du pilote](pilote-vaud/README.md#agent-de-conversion-sur-kdrive-synchronisé). L’essai de dépôt simultané entre deux PC, à Madagascar et en Suisse, reste un test distinct.

Ce test n’ouvre pas de session sur le portail et ne publie pas de documents dans l’espace client. Il vérifie uniquement la réception et le rattachement des fichiers dans la boîte kDrive.

## Fonctionnement visé en production

Le client se connectera au portail sécurisé, choisira un dossier autorisé et déposera ses pièces dans ce portail. Le gestionnaire les examinera et décidera de leur publication. Le client autorisé retrouvera ensuite les documents dans son espace.

Le portail local actuel conserve les fichiers dans SQLite et n’est pas relié à kDrive. Le lien entre le futur portail de production et le stockage privé, ainsi que l’hébergement, les accès et la conservation, restent à mettre en place et à faire valider par le cabinet.

Voir aussi la [roadmap](roadmap.md), la [checklist d’avancement](CHECKLIST-ROADMAP.md) et le [guide de recette locale](pilote-vaud/README.md#parcours-client--gestionnaire--client).
