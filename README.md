# Litha Coffee Brew

> Faites couler le café, pas les performances.

Une fenêtre de chargement dans laquelle une machine Litha Espresso prépare un
verre de café pendant que votre application charge. Un Web Component indépendant
de tout framework, avec des composants prêts à l'emploi pour React et Angular.

[![npm](https://img.shields.io/npm/v/litha-coffee-brew)](https://www.npmjs.com/package/litha-coffee-brew)
[![CI](https://github.com/tghouaiel-private/Litha-Coffee-brew/actions/workflows/ci.yml/badge.svg)](https://github.com/tghouaiel-private/Litha-Coffee-brew/actions/workflows/ci.yml)
[![Licence : MIT](https://img.shields.io/badge/licence-MIT-165c2e)](LICENSE)

**[Démo en ligne](https://tghouaiel-private.github.io/Litha-Coffee-brew/)** ·
**[Storybook](https://tghouaiel-private.github.io/Litha-Coffee-brew/storybook/)**
(Web Components, React et Angular)

## Paquets

| Paquet                                          | Pour                                       |
| ----------------------------------------------- | ------------------------------------------ |
| [`litha-coffee-brew`](packages/core)            | Toute page ou application : Web Components |
| [`litha-coffee-brew-react`](packages/react)     | React 19                                   |
| [`litha-coffee-brew-angular`](packages/angular) | Angular 21 et plus                         |

La documentation complète des éléments (propriétés, méthodes, événements,
personnalisation, accessibilité) est dans le
[README de `litha-coffee-brew`](packages/core#readme).

```js
// Web Components
const modal = document.querySelector('litha-coffee-modal')
const commandes = await modal.brew(fetch('/api/commandes'))
```

```jsx
// React
<LithaCoffeeModal ref={modal} autoClose={1500} onLithaClose={surFermeture} />
```

```html
<!-- Angular -->
<litha-coffee-modal
  #modal
  [autoClose]="1500"
  (lithaClose)="surFermeture($event)"
/>
```

## Le dépôt

Un monorepo npm (workspaces) :

| Dossier                      | Contenu                                                                                                |
| ---------------------------- | ------------------------------------------------------------------------------------------------------ |
| `packages/core`              | Les Web Components (Stencil), la page de démo. Le build génère aussi les sources des deux adaptateurs. |
| `packages/react`             | L'adaptateur React, généré par `@stencil/react-output-target`.                                         |
| `packages/angular`           | L'adaptateur Angular (composants autonomes), généré par `@stencil/angular-output-target`.              |
| `packages/core-storybook`    | Le Storybook principal (Web Components) et les contrôles de stories partagés par les trois Storybooks. |
| `packages/react-storybook`   | Le Storybook React, affiché dans le Storybook principal.                                               |
| `packages/angular-storybook` | Le Storybook Angular, affiché dans le Storybook principal.                                             |
| `apps/react-example`         | Une application React (Vite) qui utilise `litha-coffee-brew-react`.                                    |
| `apps/angular-example`       | Une application Angular qui utilise `litha-coffee-brew-angular`.                                       |

## Développement

```sh
npm install
npm run dev     # Stencil en mode watch, et les trois Storybooks :
                # http://localhost:6006 (React sur 6008, Angular sur 6007)
npm run example:react     # l'application React : http://localhost:5173
npm run example:angular   # l'application Angular : http://localhost:4200
npm test        # tests unitaires
npm run lint    # ESLint + Prettier
npm run build   # build de production des paquets, Storybooks et applications
```

Après une modification d'un composant, relancez `npm run build:packages` pour
mettre à jour les adaptateurs React et Angular.

Les commits suivent les
[Conventional Commits](https://www.conventionalcommits.org/fr/) (vérifiés par
commitlint). Chaque push sur `main` publie sur npm, avec multi-semantic-release,
les paquets modifiés : `feat` augmente la version mineure, `fix` le correctif.
Une nouvelle version de `litha-coffee-brew` publie aussi les adaptateurs qui en
dépendent.

## Crédits

Réalisé par l'équipe **Thors hammer** pour le défi Litha Espresso de
[La Nuit de l'Info](https://www.nuitdelinfo.com/). [Licence MIT](LICENSE).
