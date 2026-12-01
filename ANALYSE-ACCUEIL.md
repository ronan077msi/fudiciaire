# Analyse de l’accueil — Fiduciaire Pfister

## Objectif du projet

Reconstruire le site de Fiduciaire Pfister dans un projet codé avec Bootstrap et SCSS, en reprenant les contenus WordPress et en améliorant la structure et la qualité du code.

## Sources consultées

- Export WordPress : `donner_site_mere/fiduciairepfister.WordPress.2026-11-30.xml`
- Copie HTML de la page publique : `donner_site_mere/page_d_acceuil.html`
- Site public : <https://fiduciairepfister.ch/>
- Page d’accueil WordPress : **Bienvenue** (`bienvenue`)
- Autre page présente dans l’export : **Accueil-elementor** (`accueil-elementor`)

## Page retenue comme accueil

La page **Bienvenue** est la page d’accueil à reconstruire. Elle correspond au contenu visible à la racine du site public et apparaît dans la navigation de l’export.

L’export contient également une page distincte nommée **Accueil-elementor**. Elle ne correspond pas à la page « Bienvenue » : c’est une autre version, construite avec des blocs HTML personnalisés Elementor. Il ne faut pas mélanger leurs contenus.

## Structure de la page « Bienvenue »

L’export contient environ 45 800 caractères de contenu pour cette page, sous forme de blocs WordPress/Gutenberg. Les blocs recensés comprennent notamment 41 groupes, 39 paragraphes, 21 blocs image, 15 titres, 15 colonnes, 6 blocs de colonnes, 3 galeries et 3 boutons.

La page comprend les grandes parties suivantes :

1. **Introduction et visuel principal** — présentation de Fiduciaire Pfister et Fiduciaire A–Z Solutions, avec une grande image et un bloc de texte en colonnes.
2. **Expertise et conformité** — promesse de tranquillité d’esprit, de rigueur et de comptabilité contrôlée par des experts.
3. **Présentation de l’équipe** — expertise en audit, comptabilité, paie, fiscalité et conseil stratégique.
4. **Prestations** — salaires/RH, comptabilité, fiscalité, droit des affaires, audit et comptabilité analytique, facturation et administration.
5. **Outils** — mention de SwissSalary et d’outils de comptabilité numérique et de facturation QR.
6. **Appel à l’action** — invitation à demander un premier entretien gratuit, avec numéros de téléphone.
7. **Témoignages clients** — plusieurs avis de clients.
8. **Pied de page** — navigation et coordonnées.

La page ne contient pas de formulaire intégré. Les appels à l’action renvoient vers la page Contact ou vers des liens téléphoniques.

## Textes repères

- « Bienvenue chez Fiduciaire Pfister et Fiduciaire A–Z Solutions sàrl »
- « Maîtrisez les règles fiscales suisses et anticipez chaque mouvement pour sécuriser votre croissance. »
- « En finance comme aux échecs, la chance n’existe pas. Seule la stratégie gagne. »
- « L’expertise et la conformité au service de votre tranquillité d’esprit. »
- « Votre croissance, notre rigueur. Zéro amende, 100% optimisé. »
- « DEMANDEZ UN PREMIER ENTRETIEN GRATUIT »

Les textes de prestations et les témoignages complets restent disponibles dans l’export WordPress.

## Couleurs repérées dans le contenu exporté

Les couleurs en ligne identifiées dans les blocs Gutenberg sont :

- Bordeaux : `#84251e`
- Bleu : `#1173c5`
- Bleu foncé : `#1d2840`
- Bleu clair : `#e7f4ff`
- Blanc : `#ffffff`
- Autres couleurs de texte : `#141e31`, `#1c2a45`, `#3f3f3f`, `#8f94a0`, `#9f1111`, `#b11e1e`

Ces valeurs sont des indices trouvés dans le contenu, pas une charte graphique complète.

## Médias

La page référence des images hébergées dans la médiathèque WordPress, notamment `13384.jpg` et plusieurs visuels de prestations et de témoignages. L’export contient 149 éléments de type pièce jointe au total, mais il ne garantit pas que les fichiers image eux-mêmes soient inclus. Les médias devront être récupérés et vérifiés séparément.

## Ce qu’apporte la copie HTML

Le fichier `page_d_acceuil.html` est une copie plus complète de la page publique que le XML seul : il contient le document HTML rendu (environ 222 Ko), les images référencées, des styles CSS intégrés et les liens vers les feuilles de style du thème et des extensions.

La copie contient environ 26 balises image et 9 blocs `<style>`. Elle inclut notamment le CSS Astra intégré (environ 64 Ko), les styles globaux WordPress (environ 15 Ko), ainsi qu’une feuille de style du plugin `fiduciaire-pfister-page` (`fp-page.css`). Les liens de feuilles de style pointent vers le site d’origine ; ils ne sont pas des fichiers locaux dans le projet.

La palette Astra déclarée dans cette copie comprend notamment : `#046bd2`, `#045cb4`, `#1e293b`, `#334155`, `#ffffff`, `#f0f5fa`, `#111111` et `#d1d5db`. Les blocs Gutenberg de la page utilisent aussi plusieurs couleurs ponctuelles répertoriées plus haut. La copie indique une pile de polices système, dont Helvetica, Segoe UI, Roboto et Arial/sans-serif selon les règles.

Le HTML a été capturé avec une session WordPress connectée : la classe `logged-in` et la barre d’administration sont présentes. Le seul formulaire détecté est la recherche de cette barre (`adminbarsearch`) ; ce n’est pas un formulaire destiné aux visiteurs. La page d’accueil elle-même ne contient donc pas de formulaire de contact intégré.

## Limites des sources pour le design

Le XML fournit les contenus et la structure des blocs ; la copie HTML ajoute le CSS intégré et les références aux feuilles de style. Certaines feuilles de style restent hébergées sur WordPress et ne sont pas présentes comme fichiers locaux. Les règles responsive ou détails visuels qui ne sont pas inclus dans la copie devront être vérifiés sur le site public ou reconstruits.

La page **Accueil-elementor** contient un carrousel de trois slides et des blocs HTML personnalisés, mais ses styles complets ne sont pas inclus dans ces blocs. Elle reste une source distincte à consulter uniquement si une partie de son contenu est retenue pour la nouvelle version.

## Orientation de reconstruction

- Utiliser **Bienvenue** comme source principale du contenu de l’accueil.
- Garder les contenus et médias séparés de la présentation afin de faciliter leur évolution.
- Reconstruire les sections avec des composants Bootstrap et des styles SCSS maintenables.
- Reprendre les couleurs et les images après vérification visuelle, sans considérer les couleurs en ligne comme une charte définitive.
- Prévoir les liens vers les prestations, Contact et les appels téléphoniques.
