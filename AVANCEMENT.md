# Avancement du projet — Fiduciaire Pfister

**Mise à jour Salaires RH et logos, 28 décembre 2026.** Le bandeau de la page Salaires RH met en avant le temps disponible pour l’entreprise, un témoignage client y est repris et le menu donne un accès direct à la page. Le carrousel affiche des logos environ 10 % plus grands et défile en 38 secondes au lieu de 42. La vérification visuelle et le build de cette retouche restent à faire. [Rapport](RAPPORT-2026-12-28.md#page-salaires-rh)

Le 27 décembre 2026, les 17 tâches éditoriales ont été vérifiées sur les huit pages concernées. [Résultats de la recette locale](RAPPORT-2026-12-27.md)

**Mise à jour du héros, 26 décembre 2026.** La grille desktop passe à 1800 px avec une colonne photo élargie (2.4fr/8.6fr). L’image reste entière et proportionnelle. Sa marge supérieure est calculée pour placer son bord à 5,5rem du haut, soit environ 3 px sous la navbar desktop de 84 px. Le contrôle visuel reste à faire ; voir le [rapport](RAPPORT-2026-12-26.md).


**Suivi du 16 décembre 2026.** Le parcours local client–agent–gestionnaire a été vérifié sur des pièces fictives. La connexion Alpha depuis `/portail/`, l’accès aux deux dossiers, les formats de dépôt, le refus d’un accès direct au dossier Bêta et la déconnexion ont passé la recette navigateur. Un dépôt PNG séparé a produit un résultat OCR et un PDF visibles dans les deux interfaces. Le healthcheck CORS répond désormais HTTP 200 sur `4179` ; le site n’affiche l’accès connecté qu’avec une réponse saine. La page `/portail/` publique reste une maquette. [Vue générale du projet](SUIVI-PROJET.md) · [Règle de synchronisation kDrive](AGENTS.md) · [Rapport et procédure](RAPPORT-2026-12-16.md) · [Lancer le parcours local](pilote-vaud/README.md#parcours-client--gestionnaire--client)

## Objectif

Reconstruire l’accueil du site Fiduciaire Pfister avec Bootstrap 5 et SCSS, en suivant le guide `guide-design-fiduciaire-pfister-codex.md` et les contenus de l’export WordPress.

## Sources retenues

- `donner_site_mere/fiduciairepfister.WordPress.2026-11-30.xml` : contenus WordPress et références des médias.
- `donner_site_mere/page_d_acceuil.html` : copie HTML de l’accueil public, styles intégrés et référence du logo officiel.
- `guide-design-fiduciaire-pfister-codex.md` : direction artistique et règles d’implémentation.

La page WordPress **Bienvenue** (`bienvenue`) sert de source principale. La page distincte `accueil-elementor` n’est pas utilisée comme page d’accueil.

## Design appliqué

- Palette centralisée : bordeaux `#86041C`, bordeaux profond `#4B1724`, champagne `#C2A46B`, ivoire `#F7F5F1`, blanc, charbon, gris de texte et bordure douce.
- Titres en Cormorant Garamond et interface en DM Sans.
- Header et footer bordeaux, hero ivoire, bouton champagne et détails fins.
- Mise en page Bootstrap responsive et classes de composants préfixées `pf-`.
- Respect de `prefers-reduced-motion` et états de focus clavier visibles.

## Sections de l’accueil réalisées

1. Navigation : Accueil, Nos services, À propos, Contact et bouton « Prendre rendez-vous » lié à la section contact.
2. Hero : message institutionnel, photo de Lausanne, bouton vers les expertises et lien À propos.
3. Expertises : quatre catégories — comptabilité, fiscalité, salaires/RH, conseil et gestion — regroupées à partir des services présents dans les sources.
4. Présentation : résumé de l’accompagnement et de l’équipe, à partir du contenu du site.
5. Bandeau contact : texte bordeaux profond, photo, entretien gratuit et deux numéros présents sur l’accueil source.
6. Footer : logo, navigation et coordonnées disponibles.

La page d’accueil ne contient pas de formulaire de contact dans la source ; les actions de contact utilisent les numéros de téléphone vérifiés.

## Médias intégrés

Les fichiers ci-dessous sont enregistrés localement dans `src/` et importés par le code :

- `pf-logo-fiduciaire.jpg` : logo officiel Fiduciaire Pfister extrait de la copie HTML. Les variantes nommées `logo.png` dans l’export correspondent à A–Z Solutions et n’ont pas été retenues.
- `pf-lausanne.jpg` : photographie de Lausanne pour le hero.
- `pf-contact-photo.jpg` : photographie de bureau pour le bandeau contact.

## Fichiers d’implémentation

- `src/main.js` : contenu et structure de la page, données des quatre expertises et comportement du menu mobile.
- `src/styles/main.scss` : variables de couleur, composants et règles responsive.
- `sass-plugin.mjs` : compilation SCSS en mémoire, afin que Vite serve le résultat CSS sans écrire de fichier généré.
- `dev.mjs` : serveur de développement Vite configuré pour l’environnement Windows restreint.
- `build.mjs` : build de production avec la même compilation SCSS en mémoire.
- `preview.mjs` : prévisualisation du dossier de build.
- `package.json` : scripts `dev`, `build` et `preview`.

## Correctif de l’erreur Vite `spawn EPERM`

Le démarrage standard de Vite tentait de lancer des sous-processus Windows pour `net use`, esbuild et l’analyse des dépendances. Ces appels échouaient dans l’environnement de développement.

Les scripts du projet lancent maintenant l’API Vite directement, désactivent le scan de dépendances et la transformation esbuild, et fournissent le SCSS compilé par Sass sous forme de module CSS virtuel. Le SCSS reste la source de style ; aucun CSS généré n’est écrit dans `src/`.

## Lancer le projet

Dans PowerShell :

```powershell
Set-Location "C:\Users\HP\Documents\Projet\fudiciaire"
npm.cmd run dev
```

Le port par défaut est `5173`. Pour lancer le site sur un autre port, par exemple `5174` :

```powershell
$env:PFISTER_DEV_PORT = '5174'
npm.cmd run dev
```

Ouvrir l’adresse locale indiquée par Vite. Pour produire le site statique :

```powershell
npm.cmd run build
```

Pour lancer l’aperçu du build :

```powershell
npm.cmd run preview
```

## Vérification effectuée

- `npm.cmd run build` a terminé avec succès et créé `dist/` avec le HTML, le CSS, le JavaScript et les trois images locales.
- Le serveur de développement a démarré sans l’erreur `spawn EPERM`.
- Les requêtes au module JavaScript et au module CSS compilé ont répondu `200`; le CSS servi contient la palette du guide.

L’audit Chrome précédent a parcouru les 15 routes publiques aux six largeurs et aux sept zooms demandés. Le contrôle ciblé antérieur du héros n’a relevé aucun débordement horizontal aux largeurs 320, 375, 768, 1024, 1280, 1440 et 1920 px. Après le recadrage utilisateur, les dimensions 1281 × 679 sont reprises dans HTML/CSS et le titre du héros est réduit. Le plafond intérieur du héros passe de 1240 à 1320 px ; la photo desktop garde une grille plus large et avance de 1,5rem dans l’espace entre colonnes. En Chrome/WebKit, les scrollbars verticales sont visées ; l’horizontale reste intacte et Firefox conserve ses barres standard. Le build complet et la compilation Sass réussissent ; le contrôle visuel Chrome est à refaire. La photo remplit les marges desktop dès 1200 px, reste dans la colonne droite entre 768 et 1199 px, puis passe en pleine largeur au-dessus du texte sous 768 px. Le menu mobile a été contrôlé à cinq largeurs. La citation sur la stratégie est visible dans les sept langues ; l’encart « Votre fiduciaire à Lausanne » a été retiré de l’accueil. La revue visuelle manuelle sur appareils physiques reste ouverte. [Détails et corrections](RAPPORT-2026-12-26.md).
