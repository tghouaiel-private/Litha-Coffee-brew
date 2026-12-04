# Litha Coffee Brew

> Faites couler le café, pas les performances.

Une fenêtre de chargement dans laquelle une machine Litha Espresso prépare un
verre de café pendant que votre application charge. C'est un Web Component
indépendant de tout framework : ajoutez-le à n'importe quelle page ou
application, donnez-lui une promesse, et le verre se remplit au rythme du
chargement.

[![npm](https://img.shields.io/npm/v/litha-coffee-brew)](https://www.npmjs.com/package/litha-coffee-brew)
[![CI](https://github.com/tghouaiel-private/Litha-Coffee-brew/actions/workflows/ci.yml/badge.svg)](https://github.com/tghouaiel-private/Litha-Coffee-brew/actions/workflows/ci.yml)
[![Licence : MIT](https://img.shields.io/badge/licence-MIT-165c2e)](LICENSE)

**[Démo en ligne](https://tghouaiel-private.github.io/Litha-Coffee-brew/)** ·
**[Storybook](https://tghouaiel-private.github.io/Litha-Coffee-brew/storybook/)**
· **[npm](https://www.npmjs.com/package/litha-coffee-brew)**

- **Deux éléments.** `<litha-coffee-modal>` est la fenêtre de chargement.
  `<litha-coffee-loader>` est la machine seule, à placer dans la page.
- **Progression réelle ou inconnue.** Donnez une valeur de 0 à 100 : le niveau
  du café et le manomètre la suivent. Sans valeur, la machine coule en continu
  et l'aiguille oscille.
- **Un seul appel.** `await modal.brew(fetch(...))` ouvre la fenêtre, attend,
  remplit le verre et vous rend le résultat.
- **Accessible.** `<dialog>` natif qui garde le focus, barre de progression
  ARIA, zone live pour les messages, cibles tactiles de 44 px, et aucune
  animation quand l'utilisateur préfère réduire les mouvements.
- **Personnalisable.** Les couleurs de la marque Litha par défaut, chacune
  modifiable par une propriété CSS.
- **Léger.** Environ 16 ko gzippés pour les deux éléments, runtime compris.
  Aucune dépendance.

## Installation

```sh
npm install litha-coffee-brew
```

Ou chargez-le directement depuis un CDN, sans étape de build :

```html
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/litha-coffee-brew/dist/litha/litha.esm.js"
></script>
```

## Démarrage rapide

Une page complète : un bouton qui charge des données derrière la fenêtre café.

```html
<!doctype html>
<html lang="fr">
  <head>
    <script
      type="module"
      src="https://cdn.jsdelivr.net/npm/litha-coffee-brew/dist/litha/litha.esm.js"
    ></script>
    <!-- Polices de Litha (facultatif, voir « Personnalisation ») -->
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&family=Poppins:wght@500;600&display=swap"
    />
  </head>
  <body>
    <button id="charger">Charger mes commandes</button>
    <litha-coffee-modal auto-close="1500"></litha-coffee-modal>

    <script type="module">
      const modal = document.querySelector('litha-coffee-modal')

      document.querySelector('#charger').addEventListener('click', async () => {
        const commandes = await modal.brew(
          fetch('/api/commandes').then((response) => response.json()),
        )
        console.log(commandes)
      })
    </script>
  </body>
</html>
```

### Avec un bundler

L'export par défaut contient des custom elements standard. Enregistrez ceux que
vous utilisez une fois, au démarrage :

```js
import { defineCustomElementLithaCoffeeModal } from 'litha-coffee-brew'

// Enregistre <litha-coffee-modal> et le <litha-coffee-loader> qu'il contient.
defineCustomElementLithaCoffeeModal()
```

Pour `<litha-coffee-loader>` seul, appelez
`defineCustomElementLithaCoffeeLoader()`. Pour tout enregistrer en chargement
différé (chaque élément est téléchargé à sa première utilisation), passez par
l'entrée `loader` :

```js
import { defineCustomElements } from 'litha-coffee-brew/loader'

defineCustomElements()
```

## Piloter la fenêtre

### `brew()` : le plus simple

Donnez une promesse à `brew()`. La fenêtre s'ouvre, le café coule pendant que la
promesse s'exécute, le verre est prêt quand elle se résout, et vous récupérez
son résultat. Si la promesse échoue, la fenêtre se ferme et l'erreur vous est
renvoyée.

```js
const donnees = await modal.brew(fetch(url).then((response) => response.json()))
```

Pour afficher une vraie progression, passez plutôt une fonction. Elle reçoit une
fonction `report` qui prend une valeur de 0 à 100 :

```js
await modal.brew(async (report) => {
  for (const [index, fichier] of fichiers.entries()) {
    await envoyer(fichier)
    report(((index + 1) / fichiers.length) * 100)
  }
})
```

Pas de fenêtre dans votre HTML ? Le paquet exporte une fonction `brew()` qui en
ajoute une à la page et la retire une fois fermée (1,2 s après « prêt » par
défaut) :

```js
import { brew, defineCustomElementLithaCoffeeModal } from 'litha-coffee-brew'

defineCustomElementLithaCoffeeModal()

const donnees = await brew(toutCharger(), {
  message: 'Nous récupérons vos commandes…',
  autoClose: 1500, // en millisecondes ; null attend l'utilisateur
})
```

### Étape par étape

```js
await modal.start() // ouvre, progression inconnue (start(0) pour partir de 0 %)
await modal.setProgress(40) // de 0 à 100
await modal.finish() // verre plein : l'utilisateur peut fermer
await modal.stop() // ferme tout de suite, prêt ou non
```

Chaque méthode modifie une propriété (`open`, `progress`, `phase`) : vous pouvez
aussi les modifier directement, ou les écrire en attributs :

```html
<litha-coffee-modal open progress="64"></litha-coffee-modal>
<litha-coffee-modal open phase="ready"></litha-coffee-modal>
```

### Fermeture

Pendant la préparation, rien ne ferme la fenêtre, pas même Échap : l'utilisateur
ne peut pas interrompre un chargement en cours. Une fois prête, elle se ferme
avec le bouton de fermeture, le bouton d'action ou Échap, ou après `auto-close`
millisecondes.

```js
modal.addEventListener('lithaClose', (event) => {
  console.log(event.detail.reason) // 'user' ou 'auto'
})
```

## API

### `<litha-coffee-modal>`

| Attribut        | Propriété       | Type                          | Défaut      | Description                                                                   |
| --------------- | --------------- | ----------------------------- | ----------- | ----------------------------------------------------------------------------- |
| `open`          | `open`          | `boolean`                     | `false`     | Affiche la fenêtre. Repasse à `false` quand la fenêtre se ferme d'elle-même.  |
| `phase`         | `phase`         | `'brewing' \| 'ready'`        | `'brewing'` | Seule une fenêtre prête peut être fermée par l'utilisateur.                   |
| `progress`      | `progress`      | `number`                      | —           | De 0 à 100. Sans valeur : progression inconnue.                               |
| `indeterminate` | `indeterminate` | `boolean`                     | `false`     | Force l'affichage « progression inconnue », même avec `progress`.             |
| `auto-close`    | `autoClose`     | `number`                      | —           | Millisecondes avant qu'une fenêtre prête se ferme. Sans valeur : attend.      |
| `heading`       | `heading`       | `string`                      | traduit     | Le titre.                                                                     |
| `message`       | `message`       | `string`                      | traduit     | La ligne sous le titre, annoncée aux lecteurs d'écran.                        |
| `action-label`  | `actionLabel`   | `string`                      | traduit     | Le texte du bouton une fois prête (« Continuer »).                            |
| `close-label`   | `closeLabel`    | `string`                      | traduit     | Le nom accessible du bouton de fermeture (« Fermer »).                        |
| `variant`       | `variant`       | `'auto' \| 'card' \| 'sheet'` | `'auto'`    | Carte centrée, panneau en bas d'écran, ou carte qui devient panneau ≤ 480 px. |
| `motion`        | `motion`        | `'full' \| 'reduced'`         | `'full'`    | `reduced` coupe les animations. Le réglage du système l'emporte toujours.     |

| Méthode              | Description                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------- |
| `brew(task)`         | Ouvre, attend `task` (une promesse ou `(report) => promesse`), passe à « prêt », se résout avec son résultat. |
| `start(progress?)`   | Ouvre la fenêtre et lance la préparation.                                                                     |
| `setProgress(value)` | Règle la progression, de 0 à 100. Sans valeur : retour à « progression inconnue ».                            |
| `finish()`           | Remplit le verre et passe à « prêt ».                                                                         |
| `stop()`             | Ferme la fenêtre immédiatement. N'émet pas `lithaClose`.                                                      |

| Événement    | Détail                         | Quand                            |
| ------------ | ------------------------------ | -------------------------------- |
| `lithaOpen`  | —                              | La fenêtre s'ouvre.              |
| `lithaReady` | —                              | `phase` passe à `ready`.         |
| `lithaClose` | `{ reason: 'user' \| 'auto' }` | La fenêtre se ferme d'elle-même. |

Le slot `media` remplace la machine par votre propre contenu. La part `dialog`
permet de styler l'élément `<dialog>` depuis l'extérieur.

### `<litha-coffee-loader>`

La machine seule, avec les mêmes `progress`, `phase`, `indeterminate` et
`motion` que la fenêtre, plus :

| Attribut | Type                               | Défaut       | Description                                                  |
| -------- | ---------------------------------- | ------------ | ------------------------------------------------------------ |
| `size`   | `'small' \| 'standard' \| 'large'` | `'standard'` | 48, 120 ou 320 px de large. Autre largeur : voir ci-dessous. |
| `label`  | `string`                           | traduit      | Le nom accessible.                                           |

```html
<litha-coffee-loader progress="62"></litha-coffee-loader>
<litha-coffee-loader
  style="--litha-coffee-loader-width: 200px"
></litha-coffee-loader>
```

Références complètes générées : [fenêtre](src/components/coffee-modal/readme.md)
· [machine](src/components/coffee-loader/readme.md).

## Personnalisation

Les couleurs reprennent par défaut celles de Litha Espresso. Modifiez-les avec
ces propriétés CSS, sur un élément ou sur un ancêtre, `:root` compris :

| Propriété CSS                   | Défaut               | Utilisée pour                            |
| ------------------------------- | -------------------- | ---------------------------------------- |
| `--litha-color-primary`         | `#165c2e`            | Corps de la machine, barre, bouton       |
| `--litha-color-primary-dark`    | primary, plus foncée | Niche d'extraction, survol du bouton     |
| `--litha-color-cream`           | `#fef6ec`            | Fond de la fenêtre, verre, vapeur        |
| `--litha-color-latte`           | `#f2e5d4`            | Scène, bordures, fond de la barre        |
| `--litha-color-accent`          | `#b69a72`            | Chauffe-tasses, voyant, contour de focus |
| `--litha-color-ink`             | `#292b26`            | Texte, pieds, groupe                     |
| `--litha-color-coffee`          | `#68432f`            | Le café                                  |
| `--litha-color-crema`           | `#c7a77c`            | La crema                                 |
| `--litha-coffee-modal-backdrop` | ink à 45 %           | Le voile derrière la fenêtre             |

```css
:root {
  --litha-color-primary: #7a2e1d;
  --litha-color-cream: #fffaf2;
}
```

**Polices.** Les éléments utilisent les polices de Litha, Poppins pour les
titres et le logo de la machine, Open Sans pour le texte, mais ne les
téléchargent pas : chargez-les dans votre page (voir le démarrage rapide) ou
laissez la police du système prendre le relais. Pour en utiliser d'autres,
modifiez `--litha-font-heading` et `--litha-font-body`.

## Langue

Les textes sont en français, ou en anglais quand l'attribut `lang` le plus
proche (celui de l'élément, d'un ancêtre ou de `<html lang>`) commence par `en`.
Remplacez-les avec `heading`, `message`, `action-label` et `close-label`.

## Accessibilité

- La fenêtre est un `<dialog>` natif ouvert avec `showModal()` : le focus reste
  à l'intérieur, le reste de la page est inerte, et le focus revient à sa place
  à la fermeture.
- Sa barre de progression a `role="progressbar"` avec `aria-valuenow`, ou
  `aria-valuetext` quand la progression est inconnue. Le dessin de la machine
  est masqué aux lecteurs d'écran pour ne pas annoncer la progression deux fois.
- Le message est une zone live polie. Quand la fenêtre est prête, le focus passe
  au bouton d'action.
- Avec `prefers-reduced-motion: reduce`, ou `motion="reduced"`, rien n'est animé
  : le niveau du verre et le manomètre indiquent toujours la progression.
- Sur les écrans de 480 px de large ou moins, la fenêtre devient un panneau en
  bas d'écran qui respecte les zones de sécurité.

La fenêtre ne bloque pas le défilement de la page. Pour le bloquer :

```css
html:has(litha-coffee-modal[open]) {
  overflow: hidden;
}
```

## Frameworks

Ce sont des custom elements standard : tous les frameworks peuvent les utiliser.

**React 19**, qui transmet les propriétés aux custom elements :

```jsx
import { useEffect, useRef } from 'react'
import { defineCustomElementLithaCoffeeModal } from 'litha-coffee-brew'

defineCustomElementLithaCoffeeModal()

export function ChargementCommandes({ chargerCommandes }) {
  const modal = useRef(null)

  useEffect(() => {
    modal.current.brew(chargerCommandes()).then(console.log)
  }, [chargerCommandes])

  return <litha-coffee-modal ref={modal} auto-close={1500} />
}
```

**Vue 3.** Déclarez les éléments au compilateur (`vite.config.js`) :

```js
vue({
  template: {
    compilerOptions: { isCustomElement: (tag) => tag.startsWith('litha-') },
  },
})
```

```vue
<litha-coffee-modal
  :open="enChargement"
  :progress="progression"
  @lithaClose="surFermeture"
/>
```

**Angular.** Ajoutez `CUSTOM_ELEMENTS_SCHEMA` au composant, puis :

```html
<litha-coffee-modal
  [open]="enChargement"
  [progress]="progression"
  (lithaClose)="surFermeture($event)"
></litha-coffee-modal>
```

## Navigateurs

Versions actuelles de Chrome, Edge, Firefox et Safari : les éléments ont besoin
de `<dialog>` et de `color-mix()` en CSS, disponibles depuis Chrome 111, Firefox
113 et Safari 16.2.

## Développement

```sh
npm install
npm run dev     # Stencil en mode watch + Storybook sur http://localhost:6006
npm test        # tests unitaires
npm run lint    # ESLint + Prettier
npm run build   # build de production
```

Les commits suivent les
[Conventional Commits](https://www.conventionalcommits.org/fr/) (vérifiés par
commitlint). Chaque push sur `main` est publié sur npm par semantic-release :
`feat` augmente la version mineure, `fix` le correctif.

## Crédits

Réalisé par l'équipe **Thors hammer** pour le défi Litha Espresso de
[La Nuit de l'Info](https://www.nuitdelinfo.com/). [Licence MIT](LICENSE).
