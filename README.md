# Portfolio — Jayson Poncey Valdemar

Site personnel de recherche de stage : développeur full stack, cloud et mobile.
Conçu et développé avec Claude Code.

## Stack

- [Astro](https://astro.build) 7, sortie 100 % statique, TypeScript strict
- CSS natif (variables, container queries, animations pilotées par le défilement)
- Polices auto-hébergées au build : Archivo, JetBrains Mono, Instrument Serif
- Hébergement : GitHub Pages, déployé par GitHub Actions à chaque push sur `main`

## Commandes

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # vérification des types puis génération dans dist/
npm run preview   # sert dist/ en local
npm test          # tests unitaires (runner natif de Node, sans dépendance)
node scripts/generate-images.mjs    # régénère les aperçus LinkedIn (FR et EN) et l'icône d'écran d'accueil
```

## Où modifier quoi

- **Tout le texte** : `src/data/fr.ts` (français, page `/`) et `src/data/en.ts` (anglais, page `/en/`).
  Modifier les deux ensemble : `npm test` vérifie que les faits (dates, liens, chiffres) restent identiques.
  Les types sont dans `src/data/types.ts`, les langues dans `src/i18n/locales.ts`.
- **Couleurs, typographie, espacements** : `src/styles/tokens.css`.
- **Une section** : un composant par section dans `src/components/`.
- **Le CV** : remplacer `public/cv-jayson-poncey-valdemar.pdf`.

## Informations à compléter

Chaque information manquante affiche un encadré rouge « À compléter » sur la page :
une valeur `null` dans `src/data/fr.ts` et `src/data/en.ts`, ou `isPublicationApproved: false` pour la recommandation.
La photo du portrait est `src/assets/portrait.jpg` (4:5, 800 × 1000 px).
Les captures de projets vont dans `src/assets/projects/` : le champ `screenshot.fileName` d'un projet y renvoie.
Pour un projet sans dépôt public, `code: { kind: 'private', note }` remplace l'encadré « Lien GitHub ».
Rien ne doit être publié tant qu'il en reste un.
