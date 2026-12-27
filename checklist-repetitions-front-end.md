# Checklist éditoriale des répétitions du site

Le 27 décembre 2026, les 17 tâches éditoriales ont été vérifiées sur les huit pages concernées. [Résultats de la recette locale](RAPPORT-2026-12-27.md)


Périmètre de l’audit : textes français du site. Commencer par l’accueil, où la promesse du cabinet revient juste avant les cartes de services.

## Corrections prioritaires

### Accueil

- [x] Garder le titre « Fiduciaire Pfister prend en charge vos dossiers comptables, fiscaux et administratifs. » et conserver les explications concrètes sur les pièces à fournir, leur classement et leur vérification.
- [x] Au-dessus des cartes, remplacer le surtitre « Nos services », le titre « Une expertise complète à votre service » et le paragraphe qui commence par « Nous prenons en charge vos dossiers » par un seul titre de section, **« Nos services »**. Les cartes présentent déjà les prestations, y compris les salaires.

[Accueil](src/main.js) · Repères `pf-hero-title`, `pf-trust-title` et `pf-expertise-title`.

### À propos

- [x] Réunir dans l’introduction les deux présentations du cabinet. Citer une fois Fiduciaire Pfister et Fiduciaire A – Z Solutions sàrl, leurs domaines d’intervention et leurs publics, en conservant les particuliers, les indépendants, les entrepreneurs et les entreprises.
- [x] Ouvrir la section « Une fiduciaire au service de votre activité » directement sur « La création d’une entreprise, le développement d’une PME et la gestion d’une activité établie posent des questions différentes. »

[Page À propos](a-propos/index.html)

### Gestion

- [x] Conserver « vos résultats, vos charges et vos ressources » dans l’introduction. Retirer la seconde occurrence de cette énumération dans la section suivante.
- [x] Ouvrir cette section sur une décision concrète. Formulation proposée : **« Quels postes de dépenses s’écartent de votre budget ? »** Enchaîner sur les dépenses ou procédures à revoir.

[Page Gestion](gestion/index.html)

### Marketing

- [x] Conserver dans « Nos garanties » la phrase « Vos données restent strictement confidentielles et chaque franc investi est tracé. »
- [x] Retirer la question de FAQ sur la confidentialité si sa réponse se limite à reprendre la garantie. Vérifier aussi la réponse sur les rôles de Pfister et de Nexus face à la section « Deux métiers, deux équipes ». Garder les précisions propres à la FAQ.
- [x] En cas de suppression d’une question, aligner les données structurées de la FAQ sur les questions effectivement affichées.

[Page Marketing](marketing.html)

### Domiciliation

- [x] Renommer « Une solution de domiciliation qui va au-delà de l’adresse » en **« Adresse, courrier et services administratifs »**.
- [x] Recentrer « Plus qu’une adresse, un interlocuteur pour votre entreprise » sur le rôle de l’interlocuteur et les questions qu’il peut traiter.
- [x] Afficher « Prestations à confirmer dans l’offre » une seule fois, juste avant les trois formules. Vérifier que la mention s’applique clairement à chacune sur mobile comme sur ordinateur.

[Page Domiciliation](domiciliation/index.html)

## Retouches ciblées

- [x] **Comptabilité** — Garder « Parlons de votre entreprise ». Retirer la phrase suivante, « Parlez-nous de vos besoins en comptabilité ou en gestion administrative. » Commencer directement par « Nous définissons avec vous les tâches à confier et le suivi à mettre en place. » [Section de contact](src/comptabilite.js)
- [x] **Audit** — Dans « La rigueur de l’analyse, la proximité du conseil », fusionner les deux phrases sur les constats et les recommandations. Formulation proposée : **« Nous vous présentons nos constats et les actions que nous recommandons pour votre organisation. »** [Page Audit](src/audit.js)
- [x] **Création d’entreprise** — Renommer « Préparez votre création d’entreprise étape par étape » en **« Les choix à faire avant de créer votre entreprise »**. Garder « Votre entreprise, étape par étape » pour la section qui déroule la chronologie. [Page Création d’entreprise](src/creation-entreprise.js)

## Relecture finale

- [x] Relire les titres et paragraphes concernés dans leur ordre d’affichage. Vérifier que chacun apporte un détail, répond à une question ou permet au visiteur d’agir.
- [x] Conserver les libellés de contact identiques lorsqu’ils mènent à la même action, pour que le visiteur reconnaisse le bouton en bas de page.
