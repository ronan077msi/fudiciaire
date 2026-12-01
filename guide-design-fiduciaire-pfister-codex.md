# Guide de design & instructions d'implémentation --- Fiduciaire Pfister

> Document de référence pour Codex.\
> Objectif : intégrer une interface web professionnelle, élégante et
> contemporaine, inspirée de la maquette validée, avec **Bootstrap 5 et
> SCSS**.

------------------------------------------------------------------------

## 1. Objectif du projet

Concevoir un site vitrine pour **Fiduciaire Pfister** et **Fiduciaire A
-- Z Solutions Sàrl**.

Le site doit transmettre immédiatement :

-   la confiance et la fiabilité ;
-   la rigueur et la précision ;
-   l'expertise fiduciaire et fiscale suisse ;
-   la proximité et l'accompagnement ;
-   une image institutionnelle, mais moderne.

La direction artistique retenue est **Modern Classic / Swiss Corporate**
: une identité élégante et chaleureuse, avec une interface épurée,
beaucoup d'espace, une hiérarchie typographique nette et des accents
bordeaux et champagne.

Le site ne doit pas ressembler à un ancien thème bancaire ou à un
template générique de cabinet comptable.

## 2. Référence visuelle

La maquette validée présente les éléments suivants :

1.  Un header horizontal bordeaux avec le logo à gauche, la navigation
    au centre et un bouton de prise de rendez-vous à droite.
2.  Un Hero lumineux, avec un grand titre éditorial à gauche et une
    photographie suisse à droite.
3.  Une section blanche présentant quatre domaines d'expertise sous
    forme de cartes sobres.
4.  Une section d'appel à l'action avec un panneau bordeaux à gauche et
    une photographie liée à la finance à droite.
5.  Un footer bordeaux regroupant le logo, les liens de navigation et
    les coordonnées.

La maquette sert de **référence de composition et d'ambiance**, pas de
modèle à reproduire pixel par pixel. Adapter les espacements, les
proportions et les éléments selon le contenu réel et les contraintes
responsive.

Ne pas inventer de coordonnées, d'adresse, de numéro de téléphone,
d'adresse e-mail, de profils sociaux, de services ou de mentions
légales. Utiliser les données existantes dans le projet. Si une
information manque, prévoir un emplacement clairement identifiable ou
demander la donnée.

## 3. Palette de couleurs

Utiliser exclusivement les variables SCSS centralisées ci-dessous pour
les couleurs de l'interface. Éviter les couleurs codées directement dans
les composants.

  -----------------------------------------------------------------------
  Rôle                    Couleur                 HEX
  ----------------------- ----------------------- -----------------------
  Bordeaux principal      Identité de marque,     `#86041C`
                          boutons, liens actifs   

  Bordeaux profond        Header, footer, grandes `#4B1724`
                          surfaces sombres        

  Or champagne            Accents fins, icônes,   `#C2A46B`
                          détails décoratifs      

  Ivoire                  Fonds doux et sections  `#F7F5F1`
                          alternées               

  Blanc                   Fond principal et       `#FFFFFF`
                          cartes                  

  Charbon                 Titres et textes très   `#292729`
                          importants              

  Gris texte              Paragraphes et          `#686368`
                          descriptions            

  Bordure douce           Séparateurs et contours `#E8E2DC`
  -----------------------------------------------------------------------

### Variables SCSS suggérées

``` scss
$pf-burgundy: #86041C;
$pf-burgundy-dark: #4B1724;
$pf-champagne: #C2A46B;
$pf-ivory: #F7F5F1;
$pf-white: #FFFFFF;
$pf-charcoal: #292729;
$pf-text-muted: #686368;
$pf-border: #E8E2DC;
```

### Règles d'utilisation

-   Le blanc et l'ivoire doivent dominer les surfaces du site.
-   Le bordeaux principal sert aux actions, liens importants, icônes et
    éléments d'identité.
-   Le bordeaux profond est réservé aux grandes surfaces sombres,
    notamment le header et le footer.
-   L'or champagne reste une couleur d'accent : l'utiliser avec
    parcimonie, idéalement sur de petits détails, séparateurs, icônes ou
    boutons secondaires.
-   Ne pas utiliser l'or pour de longs textes.
-   Éviter les dégradés, les effets métalliques, les brillances et les
    ombres dorées.
-   Vérifier le contraste des textes, en particulier sur les surfaces
    bordeaux.

## 4. Typographie

Associer une police à caractère éditorial pour les titres et une police
sans-serif très lisible pour les textes et l'interface.

### Combinaison recommandée

-   **Titres :** Cormorant Garamond (ou une serif élégante déjà
    disponible dans le projet).
-   **Textes, navigation et boutons :** DM Sans.
-   Si ces polices ne sont pas déjà intégrées, les ajouter proprement
    via les ressources du projet ou une méthode de chargement adaptée.
    Éviter de multiplier les familles et les graisses.

### Hiérarchie indicative

-   H1 desktop : `clamp(2.5rem, 4vw, 4.25rem)`, serif, poids 500.
-   H2 : `clamp(2rem, 3vw, 3rem)`, serif, poids 500.
-   H3 : `1.35rem` à `1.6rem`, serif ou sans-serif selon le contexte.
-   Paragraphes : `1rem` à `1.125rem`, interligne confortable (`1.6`
    environ).
-   Navigation et boutons : `0.9rem` à `1rem`, DM Sans, poids 500 ou
    600.
-   Petits libellés : `0.75rem` à `0.85rem`, capitales possibles,
    espacement de lettres modéré.

Ne pas mettre tous les titres en majuscules. Préserver une hiérarchie
typographique claire et une bonne lisibilité sur mobile.

## 5. Principes généraux d'interface

-   Design sobre, premium et intemporel.
-   Mise en page aérée, avec des marges généreuses.
-   Utiliser la grille Bootstrap et ses breakpoints.
-   Préférer des blocs simples, des séparateurs fins et des alignements
    cohérents.
-   Limiter les cartes avec bordures, ombres et arrondis excessifs.
-   Pas de glassmorphism, néomorphisme, gradients décoratifs ou
    animations tape-à-l'œil.
-   Les coins des boutons et cartes peuvent être légèrement arrondis
    (`4px` à `10px`), sans forme de pilule systématique.
-   Les ombres doivent rester discrètes et uniquement servir à détacher
    un élément lorsque c'est nécessaire.
-   Utiliser des icônes cohérentes, fines et de même famille. Ne pas
    mélanger plusieurs styles d'icônes.
-   Les animations doivent être discrètes, rapides et respecter
    `prefers-reduced-motion`.

## 6. Structure de la page d'accueil

### 6.1 Header / Navigation

**Desktop :** - Fond bordeaux profond `#4B1724`. - Logo officiel à
gauche, sans le redessiner ni le remplacer par du texte. - Navigation
horizontale : Accueil, Nos services, À propos, Actualités (si cette
rubrique existe), Contact. - Bouton d'action à droite : « Prendre
rendez-vous » ou le libellé réellement utilisé par le cabinet. - Texte
de navigation clair, état actif souligné ou signalé avec un détail
champagne. - Bouton champagne avec texte bordeaux foncé, si le contraste
est suffisant.

**Mobile :** - Header compact. - Logo conservé dans une taille lisible,
sans déformation. - Navigation transformée en menu hamburger
accessible. - Bouton de rendez-vous accessible dans le menu ou sous une
forme compacte. - Le menu doit être utilisable au clavier et
correctement annoncé aux technologies d'assistance.

Ne pas inventer de lien de réservation. Si aucun système de réservation
n'existe, le bouton peut mener à la section contact ou à la page de
contact.

### 6.2 Hero

-   Section immédiatement visible sous le header.

-   Fond ivoire ou blanc cassé.

-   Composition en deux colonnes sur desktop : texte à gauche,
    photographie à droite.

-   Sur mobile, empiler le texte puis l'image, ou utiliser une image de
    fond avec un recadrage soigneusement contrôlé.

-   Ajouter éventuellement une petite ligne de sur-titre en bordeaux : «
    VOTRE PARTENAIRE FIDUCIAIRE EN SUISSE ».

-   Le H1 doit être fort, éditorial et facile à comprendre.

-   Présenter le message fourni par le client, sans en changer le sens :

    « Bienvenue chez Fiduciaire Pfister et Fiduciaire A -- Z Solutions
    Sàrl : maîtrisez les règles fiscales suisses et anticipez chaque
    mouvement pour sécuriser votre croissance. »

-   Prévoir un bouton principal « Découvrir nos services » et un lien
    secondaire « En savoir plus », si les pages correspondantes
    existent.

-   La photographie doit évoquer la Suisse et la confiance : paysage
    suisse, architecture locale ou environnement professionnel réel.

-   Prévoir un overlay ou un masque clair uniquement si nécessaire à la
    lisibilité.

-   Éviter les clichés visuels trop marqués (poignées de main mises en
    scène, piles de pièces, calculatrices géantes).

### 6.3 Section « Nos domaines d'expertise »

-   Fond blanc.
-   Petit sur-titre centré en bordeaux, éventuellement encadré de deux
    lignes champagne.
-   Titre de section : « Une expertise complète à votre service » ou
    contenu validé par le cabinet.
-   Présenter jusqu'à quatre cartes sur desktop, deux sur tablette et
    une sur mobile.
-   Les cartes peuvent couvrir, selon les prestations réellement
    proposées :
    -   Fiscalité ;
    -   Comptabilité ;
    -   Conseil ;
    -   Gestion administrative.
-   **Ne pas présenter ces catégories comme des services confirmés si
    elles ne figurent pas dans les informations réelles du cabinet.**
-   Chaque carte comprend une icône, un titre, une courte description et
    un lien.
-   Fond ivoire très léger, bordure discrète, sans ombre lourde.
-   Prévoir une hauteur et un alignement cohérents entre les cartes.
-   Les cartes entières peuvent être cliquables uniquement si cela
    améliore réellement l'usage ; conserver un lien explicite et
    accessible.

### 6.4 Bandeau d'appel à l'action

-   Section visuellement forte, après les expertises.
-   Composition en deux parties : texte sur fond bordeaux profond à
    gauche, photographie à droite.
-   Texte blanc cassé, accent champagne discret.
-   Titre possible : « Un partenaire de confiance pour votre avenir. »
-   Bouton clair et contrasté : « Contactez-nous ».
-   Sur mobile, empiler le texte et l'image ; ne pas réduire le texte à
    une taille illisible.
-   Utiliser une photographie authentique ou une image professionnelle
    sobre en lien avec la gestion financière.

### 6.5 Footer

-   Fond bordeaux profond.
-   Logo officiel à gauche.
-   Liens utiles au centre.
-   Coordonnées et réseaux sociaux uniquement si ces informations sont
    disponibles et vérifiées.
-   Texte ivoire ou blanc cassé, accents champagne.
-   Prévoir les mentions légales et la politique de confidentialité si
    elles existent ou doivent être ajoutées.
-   Sur mobile, organiser le footer en colonnes empilées et éviter une
    ligne horizontale trop dense.

## 7. Images et ressources visuelles

-   Privilégier des photographies professionnelles de bonne qualité,
    naturelles et lumineuses.
-   Les visuels suisses peuvent inclure des paysages, une architecture
    locale ou des scènes urbaines sobres.
-   Les visuels financiers doivent être subtils : documents, bureau,
    travail de conseil, graphiques discrets.
-   Éviter les banques d'images trop artificielles et les personnes
    posant face caméra avec un sourire forcé.
-   Utiliser `object-fit: cover` et définir les points de focalisation
    avec `object-position`.
-   Compresser les images et privilégier WebP ou AVIF lorsque le projet
    le permet.
-   Ajouter un texte alternatif pertinent aux images informatives ;
    laisser un `alt` vide pour les images purement décoratives.
-   Ne jamais étirer le logo. Respecter ses proportions et sa zone de
    respiration.
-   Utiliser le fichier du logo fourni dans les assets du projet. Ne pas
    recréer le logo, ne pas modifier son lettrage et ne pas générer une
    version approximative.
-   Si le logo actuel est de faible résolution, demander un fichier
    source plus propre plutôt que d'en fabriquer un faux.

## 8. Règles Bootstrap 5 et SCSS

### Bootstrap

-   Utiliser Bootstrap 5 déjà présent dans le projet.
-   S'appuyer sur `.container`, `.container-fluid`, `.row`, `.col-*`,
    les utilitaires d'espacement et les breakpoints Bootstrap.
-   Ne pas ajouter une deuxième bibliothèque CSS ou un framework
    concurrent.
-   Ne pas réécrire inutilement les composants Bootstrap existants.
-   Pour les composants personnalisés, utiliser des classes préfixées,
    par exemple :
    -   `.pf-header`
    -   `.pf-hero`
    -   `.pf-section`
    -   `.pf-service-card`
    -   `.pf-cta`
    -   `.pf-footer`
-   Éviter les sélecteurs trop génériques comme `header`, `section`,
    `button`, `h1` pour appliquer des styles globaux spécifiques à cette
    page.

### Organisation SCSS suggérée

Respecter l'organisation déjà en place. Si aucune convention n'existe,
proposer une structure de ce type :

``` text
scss/
├── abstracts/
│   ├── _variables.scss
│   ├── _mixins.scss
│   └── _typography.scss
├── base/
│   ├── _reset.scss
│   └── _global.scss
├── layout/
│   ├── _header.scss
│   └── _footer.scss
├── components/
│   ├── _buttons.scss
│   ├── _cards.scss
│   └── _navigation.scss
├── sections/
│   ├── _hero.scss
│   ├── _expertise.scss
│   └── _cta.scss
└── main.scss
```

Exemple de variables SCSS :

``` scss
:root {
  --pf-burgundy: #86041c;
  --pf-burgundy-dark: #4b1724;
  --pf-champagne: #c2a46b;
  --pf-ivory: #f7f5f1;
  --pf-white: #ffffff;
  --pf-charcoal: #292729;
  --pf-text-muted: #686368;
  --pf-border: #e8e2dc;
}
```

Si le projet utilise déjà des variables SCSS Bootstrap, intégrer les
couleurs à cette configuration avant l'import de Bootstrap, sans casser
les composants existants.

### Responsive design

Vérifier au minimum les largeurs suivantes :

-   Mobile : 360--575 px ;
-   Mobile large : 576--767 px ;
-   Tablette : 768--991 px ;
-   Desktop : 992--1199 px ;
-   Grand écran : 1200 px et plus.

Ne pas simplement réduire le rendu desktop. Adapter les compositions,
les alignements, les tailles de texte, les images et les espacements à
chaque format.

## 9. Accessibilité, qualité et performance

-   Utiliser une structure HTML sémantique : `header`, `nav`, `main`,
    `section`, `footer`.
-   Respecter l'ordre des titres (`h1`, `h2`, `h3`).
-   Ajouter des libellés accessibles aux boutons et liens.
-   Assurer une navigation clavier visible avec un focus clair.
-   Contrôler les contrastes, notamment le texte champagne sur bordeaux
    et les textes gris sur ivoire.
-   Ne pas utiliser la couleur seule pour communiquer un état.
-   Ajouter des états `hover`, `focus-visible` et `active` cohérents.
-   Respecter `prefers-reduced-motion`.
-   Optimiser les images, les polices et les scripts.
-   Éviter les dépendances JavaScript inutiles.
-   Vérifier l'absence de débordement horizontal sur mobile.
-   Tester les liens, boutons, menu mobile et formulaires.

## 10. Consignes de travail pour Codex

Avant toute modification :

1.  Examiner la structure du projet et identifier le point d'entrée de
    la page d'accueil.
2.  Vérifier la version de Bootstrap, la compilation SCSS, les
    conventions de nommage et les composants déjà disponibles.
3.  Repérer le véritable logo et les images déjà présentes dans les
    assets.
4.  Réutiliser les composants, variables et conventions existants
    lorsque c'est pertinent.
5.  Ne pas remplacer l'architecture du projet ni réécrire des fichiers
    sans nécessité.

Pendant l'implémentation :

1.  Construire la page par sections réutilisables.
2.  Centraliser les couleurs, les espacements et les règles
    typographiques.
3.  Garder les styles spécifiques dans les fichiers SCSS appropriés.
4.  Ne pas disperser des styles inline dans le HTML ou les templates.
5.  Ne pas inventer de données commerciales ou de coordonnées.
6.  Ne pas modifier le logo.
7.  Conserver les fonctionnalités existantes.
8.  Maintenir le code lisible, organisé et facile à faire évoluer.

Après l'implémentation :

1.  Compiler le SCSS et corriger les erreurs.
2.  Vérifier le rendu desktop, tablette et mobile.
3.  Vérifier les interactions du menu et des boutons.
4.  Contrôler les contrastes, les espacements et les retours à la ligne.
5.  Vérifier que les images sont correctement recadrées.
6.  Signaler les contenus ou informations manquants au lieu de les
    inventer.

## 11. Critères de validation

Le travail est considéré comme terminé lorsque :

-   [ ] L'identité bordeaux, champagne et ivoire est cohérente sur
    toutes les sections.
-   [ ] Le logo officiel est utilisé sans déformation.
-   [ ] Le header est lisible et fonctionnel sur desktop et mobile.
-   [ ] Le Hero reprend clairement le message institutionnel du cabinet.
-   [ ] Les expertises sont présentées dans une grille harmonieuse.
-   [ ] Le bandeau de contact ressort sans surcharger la page.
-   [ ] Le footer est organisé et responsive.
-   [ ] Le rendu est propre sur mobile, tablette et desktop.
-   [ ] Aucun contenu, service ou contact n'a été inventé.
-   [ ] Le SCSS est compilé sans erreur et les styles restent
    maintenables.
-   [ ] Les interactions et les principaux critères d'accessibilité sont
    vérifiés.

------------------------------------------------------------------------

## Instruction finale

Prendre la maquette validée comme référence visuelle principale.
Reproduire son équilibre entre **tradition et modernité** : logo
classique, palette bordeaux et champagne, fonds ivoire lumineux,
typographie éditoriale, photos suisses élégantes et interface
minimaliste.

Le résultat doit paraître crédible pour une fiduciaire suisse, inspirer
confiance et rester simple à utiliser. **Ne pas surdesigner le site : la
qualité doit venir de la composition, de la typographie, des espacements
et de la cohérence des détails.**
