# Rapport des travaux — Fiduciaire Pfister

**Mise à jour du site public, 28 décembre 2026.** La page Salaires RH présente maintenant une promesse orientée vers le temps du client, un témoignage déjà publié et un accès direct dans la navigation. Le carrousel « Nos outils » a été réglé localement à environ 10 % de taille supplémentaire et 38 secondes par cycle, contre 42 auparavant. Un instantané kDrive local a copié 245 fichiers sans erreur ; sa visibilité Web et le contrôle visuel du carrousel restent à confirmer. Le build reste ouvert. [Rapport du jour](RAPPORT-2026-12-28.md#page-salaires-rh)

**Traductions du site, 28 décembre 2026.** Huit formulations actualisées sur cinq pages ont été traduites en anglais, allemand, italien, espagnol, portugais et russe. Le contrôle des dictionnaires est consigné dans la [checklist des traductions](CHECKLIST-TRADUCTIONS.md#mises-à-jour-des-textes-du-28-décembre-2026) et le [rapport du jour](RAPPORT-2026-12-28.md#traductions-des-contenus-actualisés).

Le 27 décembre 2026, les 17 tâches éditoriales ont été vérifiées sur les huit pages concernées. [Résultats de la recette locale](RAPPORT-2026-12-27.md)


[Suivi général du projet](SUIVI-PROJET.md) · [Roadmap](roadmap.md) · [Checklist](CHECKLIST-ROADMAP.md) · [Audit responsive du 26 décembre](RAPPORT-2026-12-26.md)

**Suivi du 16 décembre 2026.** La checklist fiscale locale ouvre la boîte de dépôt kDrive. Le prochain essai de collecte réunit deux PC, à Madagascar et en Suisse. [Rapport et procédure](RAPPORT-2026-12-16.md)

**Date de mise à jour :** 28 décembre 2026
**Dépôt :** [ronan077msi/fudiciaire](https://github.com/ronan077msi/fudiciaire)  
**Site :** <https://ronan077msi.github.io/fudiciaire/>

## Objectif

Reconcevoir progressivement la page d’accueil du site de Fiduciaire Pfister à partir des contenus du site WordPress, en conservant une identité suisse, sobre et professionnelle. Le guide de design sert de référence visuelle ; les textes et prestations sont repris des contenus fournis ou validés.

## Changements réalisés

### Navigation et identité visuelle

- Navbar fixe à effet verre, avec changement subtil au défilement et menu responsive.
- Logo existant conservé, avec coins légèrement arrondis.
- Josefin Sans définie comme typographie globale ; les textes restent sans italique.
- Palette ivoire, grenat et champagne conservée dans les composants.

### Hero et section de présentation

- Hero en deux zones, texte à gauche et photographie à droite, avec transition progressive entre les fonds.
- Contenus du Hero conservés selon les formulations fournies.
- Section de confiance ajoutée sous le Hero avec la photo `assets/13384.jpg`.
- Le Hero a été préservé lors des dernières demandes portant sur d’autres sections.

### Services

- Six prestations présentées en cartes responsives : Salaires, Comptabilité, Fiscalité, Droit des affaires, Audit et comptabilité analytique, Facturation et administration.
- Images propres à chaque service intégrées depuis `assets/`.
- Cartes aérées avec effets de survol discrets et liens sans flèches.
- Libellés « Prestation 01 », etc. retirés.
- Description de l’audit reprise d’un contenu déjà présent dans l’export WordPress.

### Outils et logiciels

- Section « Nos outils » avec les visuels locaux de bexio, Crésus, Odoo, SwissSalary Docs, Winbiz et Microsoft Dynamics 365 Business Central.
- Bande de logos animée horizontalement, sans cartes ni encadrements.
- Taille des logos augmentée d’environ 10 % et cycle ramené de 42 à 38 secondes le 28 décembre 2026.
- Défilement mis en pause au survol et désactivé pour les préférences de mouvement réduit.
- Mentions « Comptabilité digitale », « Factures QR », « Gestion RH » et « Et bien plus ! » conservées.

### À propos et contact

- Section « À propos » recentrée en une composition éditoriale ; flèche retirée du lien.
- Bandeau de contact avec photo à droite utilisant `assets/img_entretien.jpg`.
- Texte actuel : « PARLONS ENSEMBLE DE VOS PROJETS » et « Contactez-nous pour bénéficier d'un premier entretien gratuit et découvrir comment nous pouvons vous accompagner. »
- Numéros de téléphone affichés selon les coordonnées fournies et rendus cliquables.

## Déploiement GitHub Pages

- Build Vite configuré pour utiliser le préfixe `/fudiciaire/` lorsqu’il est déployé sous le nom du dépôt.
- Workflow GitHub Actions ajouté dans `.github/workflows/pages.yml` : installation, compilation, envoi de `dist/` et publication sur Pages lors des pushes sur `main`.
- Le dossier `dist/` est produit par le build et n’est pas versionné.

## Vérification

- La commande `npm.cmd run build` a réussi après les changements d’interface et d’images.
- Les changements ont été commités et poussés sur la branche `main`.
- Le dernier push confirmé sur `main` est `257fa22`. Les retouches du carrousel du 28 décembre sont encore locales.

## Fichiers principaux

- `src/main.js` : structure, textes, navigation et données des sections.
- `src/styles/main.scss` : identité visuelle, composants et règles responsive.
- `build.mjs` : compilation Vite avec base de déploiement configurable.
- `.github/workflows/pages.yml` : publication automatique sur GitHub Pages.
- `assets/` et `assets/outils/` : photographies et logos utilisés sur la page.

## Mises à jour récentes — 2 décembre 2026

### Langues

- Ajout de l’italien, de l’espagnol, du portugais et du russe au sélecteur de langue, en plus du français, de l’anglais et de l’allemand.
- Traductions appliquées à la navigation, aux contenus de l’accueil, à la page Contact, au formulaire et au bouton flottant.
- La langue choisie est conservée dans le navigateur.

### Navigation

- Navigation mise à jour : Bienvenue, Nos offres, Création d’entreprise, Domiciliation, À propos de nous et Contact.
- Sous-menu « Nos offres » : Comptabilité, Fiscalité, Salaires, Gestion et Audit.
- Liens existants raccordés aux pages du site mère ; les autres entrées renvoient aux sections locales appropriées.
- Sous-menus animés à l’ouverture et à la fermeture, avec apparition progressive des liens sur ordinateur, ouverture au clic sur mobile et prise en compte de `prefers-reduced-motion`.

### Page Contact

- Création d’une page dédiée à l’adresse `/contact/`, intégrée au build Vite multipage et au menu principal.
- Formulaire responsive avec champs requis, validation native et préparation d’un message adressé à `info@fiduciairepfister.ch` dans l’application de messagerie du visiteur. L’envoi automatique nécessite un service de formulaire ou un endpoint serveur.
- Coordonnées affichées : Chemin de la Vallombreuse 5, 1004 Lausanne, Suisse, téléphone et e-mail.
- Carte Google Maps intégrée et lien pour ouvrir l’itinéraire.
- Animation d’entrée discrète, ralentie à 1,05 seconde et désactivée lorsque l’utilisateur préfère réduire les mouvements.

### Bouton flottant de contact

- Bouton rond fixe en bas à droite, avec le logo `assets/logo_contact/discuter.png` seul et une animation verticale discrète.
- Menu proposant Téléphone, WhatsApp, IMO et Telegram, traduit selon la langue sélectionnée.
- Logos fournis dans `assets/logo_contact/` intégrés et suivis par Git.
- Le raccourci IMO ouvre l’application/site IMO avec le numéro à rechercher ; aucun lien direct de conversation IMO n’est configuré.

### Vérifications et commits

- `node --check` exécuté sur les scripts JavaScript concernés.
- `npm.cmd run build` réussi après les derniers changements ; les deux entrées `index.html` et `contact/index.html` sont compilées.
- Modifications poussées sur `main` jusqu’au commit `257fa22` inclus ; les réglages locaux du carrousel restent à publier.

## Nouvelle page Salaires & RH — 2 décembre 2026

- Page dédiée ajoutée à `salaires-rh.html` et intégrée au build multipage Vite.
- Lien « Salaires » de la navigation raccordé à la nouvelle page ; le sous-menu et le footer partagent cette destination.
- Sections créées : Hero, avantages, prestations de paie et RH, démarches administratives et assurances sociales, grille de six services RH et CTA Contact.
- Images fournies téléchargées dans `assets/salaires-rh/images/` ; taille cumulée inférieure à 180 Ko.
- Les six URL d’icônes fournies renvoyaient des pages 404 ; elles ont été remplacées par des pictogrammes SVG locaux dédiés aux prestations.
- Terminologie des accidents vérifiée : assurance-accidents professionnels (AAP) et non professionnels (AANP), conformément à [la page officielle PME de la Confédération](https://www.kmu.admin.ch/fr/assurance-accidents-professionnels-aap-et-assurance-accidents-non-professionnels-aanp).
- `npm.cmd run build` réussi ; la route `/salaires-rh.html` et les destinations Contact, téléphone et e-mail ont été vérifiées dans le build local.
- Page Salaires & RH traduite dans les six langues du sélecteur ; titres, contenus, listes, liens de navigation et textes alternatifs sont localisés.
- Object Sans est déclaré en première préférence pour cette page ; Montserrat sert de repli si la police n’est pas disponible sur l’appareil.

## Contrôle responsive du site — 26 décembre 2026

Audit Chrome précédent des 15 routes aux six largeurs demandées et sept zooms. Le contrôle ciblé antérieur des largeurs 320, 375, 768, 1024, 1280, 1440 et 1920 px ne relevait pas de débordement horizontal. La grille d’origine en deux colonnes est restaurée. Après le recadrage utilisateur à 1281 × 679, les rapports d’aspect HTML/CSS sont alignés et le titre du héros est réduit. Le plafond intérieur passe de 1240 à 1320 px ; la photo desktop garde la grille plus large et avance de 1,5rem dans l’espace entre colonnes. La règle Chrome/WebKit vise les scrollbars verticales, sans masquer l’horizontale. Firefox conserve ses barres standard. Build et compilation Sass réussis, vérification visuelle Chrome à refaire. La photo entière remplit les marges et le bord droit dès 1200 px, reste dans la colonne droite entre 768 et 1199 px, puis passe au-dessus du texte en pleine largeur sous 768 px. Le test du menu mobile confirme l’accès au dernier lien et la fermeture par Échap. La citation « En finance comme aux échecs, la chance n’existe pas. Seule la stratégie gagne. » est visible dans les sept langues. L’encart « Votre fiduciaire à Lausanne » a été retiré de l’accueil. Les autres correctifs portent sur le débordement du héros, le clipping horizontal des pages, la largeur minimale du document et les colonnes des cartes Salaires & RH. [Rapport détaillé](RAPPORT-2026-12-26.md).
