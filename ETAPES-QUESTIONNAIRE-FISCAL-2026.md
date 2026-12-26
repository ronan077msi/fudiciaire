# Questionnaire fiscal 2026 — validation, publication et essai de dépôt

**Point du 21 décembre 2026.** Le modèle Word a été identifié dans le projet. La prochaine décision appartient au cabinet. Les cases ci-dessous suivent les étapes à réaliser.

## 1. Valider le modèle avec la direction

- [ ] Confirmer si le [questionnaire Word reçu](<fiscalite/Questionnaire_fiscal_Fiduciaire_Pfister_2026 (1).docx>) fait foi pour la déclaration 2026 ou si le cabinet dispose du PDF remplissable `Questionnaire_Fiscal_Suisse_Interactif-v6.pdf` mentionné dans la [roadmap](roadmap.md).
- [ ] Consigner le nom du fichier approuvé, son format, sa langue, la date et la personne qui l’a validé. Vérifier que l’exemplaire destiné au téléchargement est vierge.

## 2. Donner accès au questionnaire depuis la checklist

- [ ] Sur la [page Déclaration d’impôt](src/fiscalite.js), placer **Télécharger le questionnaire fiscal 2026** immédiatement avant la checklist. Indiquer le format et la langue du document. Préciser qu’une personne seule remplit uniquement la colonne « Contribuable 1 ».
- [ ] Ajouter **Questionnaire fiscal 2026 complété pour votre foyer** à la fin de la [rubrique 01](src/fiscalite-checklist.js). Conserver les identifiants des cases existantes et traduire les nouveaux libellés dans les langues de la page.
- [ ] Sur téléphone et ordinateur, ouvrir le téléchargement, vérifier le millésime et le format, puis contrôler que les anciennes coches sont conservées et que la nouvelle case apparaît à l’impression.

## 3. Tester le retour avec un foyer fictif

- [ ] Remplir un exemplaire fictif avec deux adresses distinctes : le domicile au 31 décembre 2026 et une nouvelle adresse en 2027. Utiliser un format accepté par le pilote. Si le modèle distribué est un Word et que le dépôt attend un PDF, vérifier le parcours de conversion avant de rédiger la consigne client.
- [ ] Déposer l’exemplaire via le [parcours de test choisi](MODE-EMPLOI-DEPOT-CLIENT.md), puis soumettre son rapport OCR à l’agent fiscal Node.js. Vérifier la proposition `00_Admin_Questionnaire_Fiscal_Client` dans le [référentiel](REFERENTIEL-NOMMAGE-PIECES-FISCALES.md).
- [ ] Faire confirmer par le gestionnaire le mandat, la période 2026 et le canton correspondant au domicile fiscal indiqué. Vérifier que l’adresse de 2027 reste identifiable séparément. Consigner le résultat et les éventuelles corrections.

**Ouverture aux clients.** Le téléchargement du modèle vierge peut être publié dès sa validation. Le bouton actuel « Déposer mes pièces de test » reste réservé aux documents fictifs. Avant de proposer le retour d’un questionnaire réel, le cabinet valide le canal privé et les droits d’accès aux dossiers, puis approuve la consigne de dépôt destinée au client.

[Suivi général](SUIVI-PROJET.md) · [Checklist du pilote](CHECKLIST-ROADMAP.md) · [Rapport du 21 décembre](RAPPORT-2026-12-21.md)
