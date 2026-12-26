# Contexte à transmettre à ChatGPT — Analyse du site Fiduciaire Pfister

ChatGPT, analyse le site vitrine de la Fiduciaire Pfister à Lausanne. **Le projet avance très bien et a déjà fait beaucoup de chemin.** Il couvre aujourd’hui 12 pages, avec des parcours par prestation, des contenus traduits, une checklist fiscale, un assistant conversationnel et des préférences de confidentialité. Appuie ton analyse sur ces acquis et aide-nous à choisir les améliorations qui auront le plus d’effet pour les visiteurs.

## État de référence

- Dépôt `ronan077msi/fudiciaire`, branche `main`, commit `7d8d4b6` pour le dernier lot fonctionnel connu.
- Lis [rapport.md](rapport.md) pour le bilan détaillé. Si tu disposes du code, vérifie le commit ou la version examinée avant de tirer des conclusions.
- Site statique multipage en JavaScript, SCSS, Bootstrap et Vite. `src/main.js` assemble l’interface commune. `seo.mjs` déclare les pages et produit les fichiers de référencement. `build.mjs` et `prerender.mjs` construisent le site. Le workflow est dans `.github/workflows/pages.yml`.
- Le chatbot en français se trouve dans `assets/chatbot.js` et ses styles dans `src/styles/chatbot.scss`. Il reconnaît des intentions et des relances liées aux prestations. Les échanges restent locaux.
- Les préférences de consentement sont dans `src/cookie-consent.js`. La newsletter de l’accueil prépare un courriel via `mailto:`. Le reciblage reste en attente du choix de la plateforme et de son identifiant.

## Analyse demandée

1. **Parcours et confiance.** Examine le chemin entre l’accueil, une page de prestation et la prise de contact. Vérifie la clarté des prestations, des boutons et des coordonnées, ainsi que la cohérence des traductions sur les pages auxquelles tu as accès.
2. **Usage mobile et accessibilité.** Examine la lisibilité, le focus clavier, la fermeture du chatbot et la coexistence du chatbot avec la bannière de cookies. Vérifie les animations avec et sans réduction des mouvements.
3. **Fonctionnalités.** Essaie des formulations naturelles et des relances dans le chatbot. Suis les liens proposés. Vérifie la checklist fiscale et le parcours réel de la newsletter. Si tu peux observer le réseau, teste la présence de requêtes tierces avant accord, après accord et après retrait.
4. **Qualité technique et visibilité.** Vérifie la génération des 12 pages, les liens internes, les métadonnées, le sitemap et le pré-rendu. Pour un test de production, utilise le chemin de base `/fudiciaire/` prévu dans le workflow GitHub Pages.

## Format attendu

- Commence par un bilan bref des progrès constatés et des éléments à préserver.
- Donne jusqu’à cinq améliorations classées par priorité. Pour chacune, indique la page ou le fichier, l’observation, son effet sur le visiteur et une action concrète.
- Termine par les points à vérifier et précise si tu as consulté le code, utilisé le site dans un navigateur ou travaillé uniquement à partir de ce dossier.
- Appuie les constats sur les fichiers, les pages ou les tests que tu as effectivement consultés. Identifie les éléments qui nécessitent des mesures ou une validation, notamment le déploiement public et les mentions légales.

Le livrable attendu est un rapport d’analyse. Pour les propositions d’amélioration, respecte la direction visuelle du site et les choix déjà validés, notamment la navigation et le visuel principal de l’accueil.
