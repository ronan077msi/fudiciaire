# Rapport d’avancement — Fiduciaire Pfister

Le projet a très bien avancé. La refonte est passée d’un travail sur l’accueil à un site vitrine de **12 pages**, avec des parcours dédiés aux prestations, des contenus traduits, une checklist fiscale et un assistant interactif. Le dernier lot fonctionnel a été poussé sur la branche `main` dans le commit `7d8d4b6`.

## Réalisations

| Domaine | État du projet |
| --- | --- |
| Pages et parcours | Accueil, À propos, Contact et Politique de confidentialité. Pages dédiées à la Comptabilité, la Fiscalité, la Déclaration d’impôt, l’Audit, la Gestion, les Salaires et RH, la Création d’entreprise et la Domiciliation. |
| Contenus | Révision des textes et des traductions. La page Fiscalité présente les prestations fiscales et la Déclaration d’impôt dispose de sa propre page avec une checklist interactive. |
| Comptabilité | Mise en avant de l’accompagnement lors des contrôles officiels et de la connexion des outils d’encaissement à la comptabilité. |
| Interface | Site responsive avec animation des pages, navigation commune et prise en compte de la préférence de réduction des animations. |
| Chatbot | Assistant en bas à gauche. Il répond en français aux formulations libres reconnues, propose des questions liées à la page et conserve le sujet pendant l’échange. Les réponses s’appuient sur le contenu du site et les messages restent dans le navigateur. |
| Confidentialité | Bannière avec acceptation, refus et personnalisation. Choix conservé six mois et modifiable depuis le pied de page. Google Maps et Google Fonts attendent l’accord pour les services tiers. |
| Newsletter | Le formulaire prépare une demande d’inscription dans la messagerie du visiteur. L’envoi reste à la main du visiteur et la gestion des abonnements est manuelle. |
| Référencement et publication | Vite génère le site statique. Le build inclut le pré-rendu des pages, le sitemap et les fichiers `robots.txt` et `llms.txt`. Le workflow GitHub Pages se déclenche sur les pushes vers `main`. |

## Vérifications réalisées

- La compilation et le pré-rendu des 12 pages ont abouti lors de la dernière mise à jour.
- Dans Chrome, huit questions et relances ont été testées sur des largeurs mobile et ordinateur, avec contrôle de la fermeture au clavier et du réglage de réduction des animations.
- Le refus, la persistance des choix, le retrait du consentement et l’expiration ont été vérifiés lors de l’ajout de la bannière.
- GitHub a confirmé le push de `7d8d4b6`. Le statut du déploiement public de cette version reste à vérifier séparément.

## Points en attente

- **Politique de confidentialité** — compléter la raison sociale, l’adresse et les coordonnées du responsable du traitement, puis faire valider la page.
- **Reciblage publicitaire** — l’intégration attend le choix de la plateforme et son identifiant public. L’accord publicitaire devra être distinct des statistiques et des services tiers.
- **Newsletter** — le circuit actuel est manuel. Une inscription automatisée demanderait un service d’envoi et de gestion des abonnements.

Ce rapport décrit l’état du projet au commit de référence. Le fichier [analyse-chatgpt.md](analyse-chatgpt.md) fournit le contexte et les consignes à transmettre à ChatGPT.
