# Rapport des travaux — Fiduciaire Pfister

**Date de mise à jour :** 1er décembre 2026  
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

- Section « Nos outils » ajoutée avec les cinq visuels fournis dans `assets/outils/` : bexio, Crésus, Odoo, SwissSalary Docs et Winbiz.
- Bande de logos animée horizontalement, sans cartes ni encadrements.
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
- La dernière modification enregistrée au moment de ce rapport est `e2b69db`.

## Fichiers principaux

- `src/main.js` : structure, textes, navigation et données des sections.
- `src/styles/main.scss` : identité visuelle, composants et règles responsive.
- `build.mjs` : compilation Vite avec base de déploiement configurable.
- `.github/workflows/pages.yml` : publication automatique sur GitHub Pages.
- `assets/` et `assets/outils/` : photographies et logos utilisés sur la page.
