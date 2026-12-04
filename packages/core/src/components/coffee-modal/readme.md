# litha-coffee-modal

```html
<!-- En préparation, 64 % : la machine intégrée suit les propriétés de la fenêtre -->
<litha-coffee-modal open progress="64"></litha-coffee-modal>

<!-- Prêt : le bouton de fermeture, « Continuer » et Échap la ferment -->
<litha-coffee-modal open phase="ready"></litha-coffee-modal>

<!-- Votre propre visuel à la place de la machine -->
<litha-coffee-modal open progress="64">
  <img slot="media" src="tasse.svg" alt="" width="200" />
</litha-coffee-modal>
```

## Piloter la fenêtre en JavaScript

Le plus simple : donner une promesse à `brew()`. La fenêtre s'ouvre, le café
coule pendant que la promesse s'exécute, puis le verre est prêt. Passez une
fonction à la place pour indiquer la progression.

```js
const modal = document.querySelector('litha-coffee-modal')

// Progression inconnue pendant la promesse
const commandes = await modal.brew(
  fetch('/api/commandes').then((r) => r.json()),
)

// Avec une vraie progression, de 0 à 100
await modal.brew(async (report) => {
  for (const [index, fichier] of fichiers.entries()) {
    await envoyer(fichier)
    report(((index + 1) / fichiers.length) * 100)
  }
})
```

Ou étape par étape :

```js
await modal.start() // ouvre, progression inconnue (ou start(0) pour 0 %)
await modal.setProgress(30)
await modal.finish() // verre plein : l'utilisateur peut fermer
await modal.stop() // ferme tout de suite, prête ou non
```

Chaque méthode s'appuie sur une propriété (`open`, `progress`, `phase`) : vous
pouvez aussi les modifier directement, en JavaScript ou en attributs.

Avec `auto-close` (en millisecondes), la fenêtre se ferme seule une fois prête :

```html
<litha-coffee-modal auto-close="1500"></litha-coffee-modal>
```

### Événements

| Événement    | Quand                                                                      |
| ------------ | -------------------------------------------------------------------------- |
| `lithaOpen`  | La fenêtre s'ouvre.                                                        |
| `lithaReady` | `phase` passe à `ready`.                                                   |
| `lithaClose` | La fenêtre se ferme d'elle-même. `event.detail.reason` vaut `'user'` ou `'auto'`. |

La fermer depuis le code (`open = false` ou `stop()`) n'émet pas `lithaClose`.

### Sans fenêtre dans la page

Le paquet exporte aussi une fonction `brew()` qui ajoute une fenêtre à la page,
attend votre tâche et retire la fenêtre une fois fermée (par défaut 1,2 s après
« prêt ») :

```js
import { brew, defineCustomElementLithaCoffeeModal } from 'litha-coffee-brew'

defineCustomElementLithaCoffeeModal()

const commandes = await brew(fetch('/api/commandes').then((r) => r.json()), {
  message: 'Nous récupérons vos commandes…',
  autoClose: 1500, // ou null pour attendre l'utilisateur
})
```

## Langue

Les textes sont en français, ou en anglais quand l'attribut `lang` le plus
proche (celui de l'élément, d'un ancêtre ou de `<html lang>`) commence par `en`.
Remplacez-les avec `heading`, `message`, `action-label` et `close-label`.

## Comportement

- `open` affiche la fenêtre avec `<dialog>.showModal()` : elle passe au-dessus
  de la page, sur un voile, et garde le focus pendant que le reste de la page
  est inerte.
- Pendant la préparation, rien ne la ferme, pas même Échap. Une fois `phase` à
  `ready`, le bouton de fermeture, le bouton d'action et Échap la ferment :
  `open` passe à `false` et `lithaClose` est émis.
- Quand la fenêtre devient prête, le focus passe au bouton d'action.
- La barre de progression de la fenêtre porte la progression pour les lecteurs
  d'écran ; la machine intégrée leur est masquée pour ne pas l'annoncer deux
  fois. Le message est une zone live.
- La fenêtre ne bloque pas le défilement de la page. Ajoutez-le si besoin, par
  exemple `html:has(litha-coffee-modal[open]) { overflow: hidden }`.

## Variantes

`variant="card"` est une fenêtre de 440 px au centre de l'écran,
`variant="sheet"` un panneau en bas d'écran. `auto`, la valeur par défaut, est
une carte qui devient panneau sur les écrans de 480 px de large ou moins.

## Polices

Les polices de la marque Litha : Open Sans pour le texte, Poppins pour le titre
et le logo de la machine. Le composant ne les télécharge pas : chargez-les dans
votre page, par exemple :

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&family=Poppins:wght@500;600&display=swap"
/>
```

Sans elles, le texte utilise la police sans empattement du système. Pour en
utiliser d'autres, modifiez `--litha-font-body` et `--litha-font-heading` (pour
les deux composants) ou `--litha-coffee-modal-font` et
`--litha-coffee-modal-heading-font` (pour celui-ci seulement).

## Personnalisation

Les couleurs reprennent par défaut celles de Litha Espresso. Modifiez ces
propriétés sur l'élément ou sur un ancêtre, `:root` compris ; la machine
intégrée les suit aussi.

| Propriété CSS                   | Défaut               | Utilisée pour                            |
| ------------------------------- | -------------------- | ---------------------------------------- |
| `--litha-color-primary`         | `#165c2e`            | Corps de la machine, barre, bouton       |
| `--litha-color-primary-dark`    | primary, 28 % plus foncée | Niche d'extraction, survol du bouton |
| `--litha-color-cream`           | `#fef6ec`            | Fond de la fenêtre, verre, vapeur        |
| `--litha-color-latte`           | `#f2e5d4`            | Scène, bordures, fond de la barre        |
| `--litha-color-accent`          | `#b69a72`            | Chauffe-tasses, voyant, contour de focus |
| `--litha-color-ink`             | `#292b26`            | Texte, pieds, groupe                     |
| `--litha-color-coffee`          | `#68432f`            | Le café                                  |
| `--litha-color-crema`           | `#c7a77c`            | La crema                                 |
| `--litha-coffee-modal-backdrop` | ink à 45 %           | Le voile derrière la fenêtre             |

```css
litha-coffee-modal {
  --litha-color-primary: #7a2e1d;
  --litha-color-cream: #fffaf2;
}
```

<!-- Auto Generated Below -->


## Overview

L'élément `<litha-coffee-modal>` est une fenêtre modale dans laquelle un
café coule pendant un chargement. Son slot `media` contient un
`<litha-coffee-loader>` piloté par les propriétés `progress`, `phase`,
`indeterminate` et `motion` de la fenêtre ; placez votre propre élément
dans le slot pour le remplacer. Pendant la préparation, la fenêtre ne peut
pas être fermée. Une fois `phase` à `ready`, le bouton de fermeture, le
bouton d'action et Échap la ferment, tout comme `autoClose`.

Pilotez-la avec ses propriétés, avec `start()`, `setProgress()`,
`finish()` et `stop()`, ou donnez une promesse à `brew()`.

## Properties

| Property        | Attribute       | Description                                                                                                                                                 | Type                                       | Default     |
| --------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ----------- |
| `actionLabel`   | `action-label`  | Le texte du bouton affiché une fois prête. Par défaut « Continuer ».                                                                                        | `string \| undefined`                      | `undefined` |
| `autoClose`     | `auto-close`    | Ferme la fenêtre ce nombre de millisecondes après qu'elle est prête. Sans valeur, elle attend l'utilisateur.                                                | `number \| undefined`                      | `undefined` |
| `closeLabel`    | `close-label`   | Le nom accessible du bouton de fermeture. Par défaut « Fermer ».                                                                                            | `string \| undefined`                      | `undefined` |
| `heading`       | `heading`       | Le titre. Par défaut « Votre café coule… », puis « Votre café est prêt » (en anglais quand le `lang` le plus proche est l'anglais).                         | `string \| undefined`                      | `undefined` |
| `indeterminate` | `indeterminate` | Montre une activité sans progression connue. Implicite quand `progress` n'a pas de valeur.                                                                  | `boolean \| undefined`                     | `false`     |
| `message`       | `message`       | Le message sous le titre, annoncé aux lecteurs d'écran quand il change. Par défaut « Extraction en cours… », puis « Tout est chargé. Bonne dégustation ! ». | `string \| undefined`                      | `undefined` |
| `motion`        | `motion`        | `reduced` coupe toutes les animations. Elles sont aussi coupées quand l'utilisateur préfère réduire les mouvements.                                         | `"full" \| "reduced" \| undefined`         | `'full'`    |
| `open`          | `open`          | Affiche la fenêtre. Repasse à `false` quand la fenêtre se ferme d'elle-même.                                                                                | `boolean \| undefined`                     | `false`     |
| `phase`         | `phase`         | `brewing` pendant le chargement, `ready` une fois terminé. Seule une fenêtre prête peut être fermée par l'utilisateur.                                      | `"brewing" \| "ready" \| undefined`        | `'brewing'` |
| `progress`      | `progress`      | La progression, de 0 à 100. Sans valeur, la progression est inconnue.                                                                                       | `number \| undefined`                      | `undefined` |
| `variant`       | `variant`       | `card` est une fenêtre centrée, `sheet` un panneau en bas d'écran. `auto` est une carte qui devient panneau sur les écrans de 480 px de large ou moins.     | `"auto" \| "card" \| "sheet" \| undefined` | `'auto'`    |


## Events

| Event        | Description                                                                                                                                                                                                         | Type                                  |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `lithaClose` | Émis quand la fenêtre se ferme d'elle-même : l'utilisateur l'a fermée (bouton de fermeture, bouton d'action ou Échap) ou `autoClose` est écoulé. La fermer depuis le code (`open = false` ou `stop()`) n'émet rien. | `CustomEvent<CoffeeModalCloseDetail>` |
| `lithaOpen`  | Émis quand la fenêtre s'ouvre.                                                                                                                                                                                      | `CustomEvent<void>`                   |
| `lithaReady` | Émis quand `phase` passe à `ready`.                                                                                                                                                                                 | `CustomEvent<void>`                   |


## Methods

### `brew<T>(task: CoffeeModalTask<T>) => Promise<T>`

Ouvre la fenêtre pendant que `task` s'exécute, puis la passe à « prêt ».
`task` est une promesse, ou une fonction qui reçoit `report(progress)` et
renvoie une promesse. Se résout avec le résultat de la tâche ; si elle
échoue, la fenêtre se ferme et l'erreur est renvoyée.

#### Parameters

| Name   | Type                                                                 | Description |
| ------ | -------------------------------------------------------------------- | ----------- |
| `task` | `Promise<T> \| ((report: (progress: number) => void) => Promise<T>)` |             |

#### Returns

Type: `Promise<T>`



### `finish() => Promise<void>`

Remplit le verre et passe la fenêtre à « prêt » : l'utilisateur peut la
fermer, et `autoClose` commence à compter.

#### Returns

Type: `Promise<void>`



### `setProgress(progress?: number) => Promise<void>`

Règle la progression, de 0 à 100. Sans valeur, revient à une
progression inconnue.

#### Parameters

| Name       | Type                  | Description |
| ---------- | --------------------- | ----------- |
| `progress` | `number \| undefined` |             |

#### Returns

Type: `Promise<void>`



### `start(progress?: number) => Promise<void>`

Ouvre la fenêtre et lance la préparation, à `progress` (de 0 à 100), ou
avec une progression inconnue sans valeur.

#### Parameters

| Name       | Type                  | Description |
| ---------- | --------------------- | ----------- |
| `progress` | `number \| undefined` |             |

#### Returns

Type: `Promise<void>`



### `stop() => Promise<void>`

Ferme la fenêtre tout de suite, prête ou non. N'émet pas `lithaClose`.

#### Returns

Type: `Promise<void>`




## Slots

| Slot      | Description                                               |
| --------- | --------------------------------------------------------- |
| `"media"` | Remplace la machine affichée dans la scène de la fenêtre. |


## Shadow Parts

| Part       | Description           |
| ---------- | --------------------- |
| `"dialog"` | L'élément `<dialog>`. |


## Dependencies

### Depends on

- [litha-coffee-loader](../coffee-loader)

### Graph
```mermaid
graph TD;
  litha-coffee-modal --> litha-coffee-loader
  style litha-coffee-modal fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
