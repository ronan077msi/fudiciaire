# Rapport SEO et GEO — Fiduciaire Pfister

**Date de l’audit** · 7 décembre 2026

**Périmètre** · Site WordPress sur [fiduciairepfister.ch](https://fiduciairepfister.ch/), [refonte GitHub Pages](https://ronan077msi.github.io/fudiciaire/) et contrôle des 12 pages du build local. Le GEO couvre la visibilité et l’exactitude des citations dans les réponses génératives. Les données privées de Search Console, les Core Web Vitals de terrain et les performances de la fiche Google restent à vérifier.

## Résumé

La refonte dispose d’une base SEO exploitable. Ses 12 pages prérendues ont chacune un H1, un titre, une méta-description et une URL canonique uniques. Le contrôle des liens internes entre pages du build n’a relevé aucune destination manquante.

Le chantier prioritaire est la mise en ligne sur un domaine de référence. WordPress et la refonte servent actuellement des contenus différents et déclarent chacun leurs propres canoniques. Les tarifs de maquette et les divergences entre certaines coordonnées publiques demandent aussi une validation avant la bascule.

## Modifications SEO à faire

| Ordre | Modification | Emplacement | Critère de vérification |
|---|---|---|---|
| **P0** | Si la refonte remplace WordPress, déployer sur `https://fiduciairepfister.ch/` et définir `SEO_SITE_URL` sur ce domaine. Régler `VITE_BASE_PATH` sur `/` pour un déploiement à la racine. | [build.mjs](build.mjs), [configuration de publication](.github/workflows/pages.yml), hébergement de production | Les pages et ressources répondent sur le domaine officiel. Les canoniques, les URL du sitemap, les balises Open Graph et le JSON-LD utilisent le domaine officiel. |
| **P0** | Cartographier les URL du sitemap WordPress. Conserver les URL équivalentes et ajouter une redirection 301 vers la page correspondante quand une URL change. Décider du sort de `/prix-ttc/`, `/assurances/`, `/batiment-architecture/` et `/transport-vtc/` selon les prestations réellement maintenues. | [Sitemap WordPress](https://fiduciairepfister.ch/page-sitemap.xml), [redirections actuelles](seo.mjs), hébergeur | Réponse 200 sur les URL conservées, un seul saut vers une page équivalente pour les URL déplacées. Tester les redirections sur le serveur final. |
| **P0** | Faire valider les honoraires de création et la mention « dès CHF 50 » pour la domiciliation, dont la périodicité reste à préciser. Appliquer la formulation approuvée aux pages et au chatbot. | [creation-offres.js](src/creation-offres.js), [salaires-rh.js](src/salaires-rh.js), [site-data.json](site-data.json) | Chaque montant publié correspond à une offre confirmée et précise sa périodicité lorsqu’elle s’applique. |
| **P1** | Confirmer le nom public, l’adresse, le téléphone principal et les horaires. Aligner les informations du site, de Google Business Profile et des annuaires pertinents. Vérifier la destination réelle du lien « Facebook », qui utilise actuellement une URL de partage Google. | [site-data.json](site-data.json), [src/main.js](src/main.js), fiche Google et annuaires | Coordonnées identiques sur les profils confirmés. Le libellé et la destination du lien concordent. |
| **P1** | Enrichir l’entité du cabinet en JSON-LD avec le type `AccountingService`. Relier le nœud `WebSite` au même identifiant. | [seo.mjs](seo.mjs), ou graphe Yoast tant que WordPress est en production | Une entité cohérente pour le cabinet. Vérifier la syntaxe dans Schema Markup Validator et le rendu dans le test Google. |
| **P1** | Référencer le sitemap depuis le fichier `robots.txt` à la racine du domaine officiel et le soumettre dans Search Console. Inspecter l’accueil, le contact et les pages de prestations principales. | Hébergement, [seo.mjs](seo.mjs), Search Console | Sitemap HTTP 200. Les inspections indiquent les URL attendues et les éventuels motifs d’exclusion sont documentés. |
| **P2** | Si WordPress reste public pendant la transition, ajouter un H1 descriptif et une méta-description sur l’accueil et le contact. Pour l’accueil, le titre actuel « Bienvenue » peut être remplacé par « Fiduciaire à Lausanne ». | Éditeur WordPress et Yoast | Un H1 visible et une description propre à chacune des deux pages. |
| **P2** | Si le cabinet vise du trafic organique en anglais ou en allemand, sélectionner quelques pages à traduire intégralement sur des URL propres, puis ajouter des canoniques autoréférentes et des liens `hreflang` réciproques. | Génération des pages et du sitemap | Chaque URL localisée renvoie 200 et sert son contenu dans la langue annoncée. La détection dans le navigateur continue de faciliter la visite. |

Pour les redirections déjà prévues, vérifier en priorité `/creation-liquidation/` vers `/creation-entreprise/`, `/salaires-rh/` vers `/salaires-rh.html` et `/declaration-dimpots/` vers `/declaration-impot/`. La règle `.htaccess` générée doit être compatible avec l’hébergeur retenu. [Guide Google sur les migrations](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) · [Guide Google multilingue](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)

## JSON-LD proposé pour le domaine officiel

Le WordPress public utilise l’identifiant Yoast `https://fiduciairepfister.ch/#organization`. Intégrer ces champs au nœud existant ou reprendre cet identifiant lors de la migration. Les coordonnées du modèle proviennent de la refonte et sont à confirmer avec le cabinet avant publication. Ajouter les horaires et les liens de profils après validation. [Guide Google LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business) · [AccountingService](https://schema.org/AccountingService)

```json
{
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": "https://fiduciairepfister.ch/#organization",
  "name": "Fiduciaire Pfister",
  "url": "https://fiduciairepfister.ch/",
  "telephone": "+41212184118",
  "email": "info@fiduciairepfister.ch",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Chemin de la Vallombreuse 5",
    "postalCode": "1004",
    "addressLocality": "Lausanne",
    "addressRegion": "Vaud",
    "addressCountry": "CH"
  }
}
```

## Modifications GEO et communauté à faire

1. **Publier les réponses dans les pages.** Compléter la checklist de déclaration fiscale avec les justificatifs par situation. Sur la page Domiciliation, préciser le contenu de chaque formule et les modalités tarifaires validées. Indiquer la date de révision et le relecteur du cabinet.
2. **Utiliser les questions des indépendants et PME vaudoises.** Chaque mois, choisir une question récurrente dans les échanges du cabinet, publier une réponse validée sur la page concernée et partager son lien sur le canal d’origine. Suivre les visites vers le guide et les demandes de contact.
3. **Mesurer les citations sur un même ensemble de requêtes.** Tester « fiduciaire à Lausanne pour une PME », « justificatifs pour une déclaration fiscale dans le canton de Vaud » et « domiciliation d’entreprise à Lausanne ». Pour chaque réponse, relever la date, le moteur, l’URL citée et l’exactitude des coordonnées et tarifs. Répéter après publication.

La refonte génère déjà `llms.txt`. Google indique que ce fichier ne joue aucun rôle dans ses résultats de recherche, y compris ses réponses génératives. Prioriser la qualité des pages accessibles, leur indexation et la cohérence des informations publiques. [Guide GEO de Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Google Business Profile](https://support.google.com/business/answer/7091)

## Contrôles après mise en ligne

- [ ] Vérifier les redirections et les codes HTTP à partir de l’ancien sitemap.
- [ ] Valider le sitemap, les canoniques et le JSON-LD sur le domaine officiel.
- [ ] Vérifier la cohérence des coordonnées et tarifs sur le site, le chatbot et la fiche Google.
- [ ] Relever les impressions, clics et pages indexées dans Search Console.
- [ ] Mesurer les Core Web Vitals mobiles lorsque des données de terrain sont disponibles.
- [ ] Consigner les premières citations GEO et les erreurs factuelles observées.
