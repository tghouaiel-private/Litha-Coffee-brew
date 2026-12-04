# litha-coffee-loader

```html
<!-- Progression inconnue -->
<litha-coffee-loader></litha-coffee-loader>

<!-- 62 % du café coulé -->
<litha-coffee-loader progress="62"></litha-coffee-loader>

<!-- Prêt -->
<litha-coffee-loader phase="ready"></litha-coffee-loader>
```

## Police

Le logo « LITHA / ESPRESSO » utilise Poppins, la police de la marque Litha. Le
composant ne la télécharge pas : chargez-la dans votre page, par exemple :

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600&display=swap"
/>
```

Sans elle, le texte utilise Open Sans, puis la police sans empattement du
système. Pour en utiliser une autre, modifiez `--litha-font-heading` (partagée
avec `<litha-coffee-modal>`) ou `--litha-coffee-loader-font` (pour celui-ci
seulement).

## Personnalisation

Les couleurs reprennent par défaut celles de Litha Espresso. Modifiez une
propriété `--litha-color-*` sur l'élément ou sur un ancêtre, `:root` compris :
`primary` (`#165c2e`, le corps de la machine), `primary-dark`, `cream`, `latte`,
`accent`, `ink`, `coffee` et `crema`. Le tableau complet est dans le readme de
`<litha-coffee-modal>`.

```html
<litha-coffee-loader
  style="--litha-color-primary: #7a2e1d; --litha-color-coffee: #3b2418"
></litha-coffee-loader>
```

## Largeur libre

Pour une largeur autre que les trois tailles, modifiez
`--litha-coffee-loader-width` sur l'élément. La hauteur garde le rapport
320 × 360.

```html
<litha-coffee-loader
  style="--litha-coffee-loader-width: 236px"
></litha-coffee-loader>
```

## Langue

Le nom accessible et la valeur annoncée sont en français, ou en anglais quand
l'attribut `lang` le plus proche commence par `en`. Remplacez le nom avec
`label`.

<!-- Auto Generated Below -->


## Overview

L'élément `<litha-coffee-loader>` affiche une machine Litha Espresso qui
verse un café dans un verre. Le manomètre et le niveau du café suivent
`progress` ; sans valeur de `progress`, la progression est inconnue. Quand
`phase` vaut `ready`, le verre est plein et fumant.

## Properties

| Property        | Attribute       | Description                                                                                                                  | Type                                            | Default      |
| --------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ------------ |
| `indeterminate` | `indeterminate` | Montre une activité sans progression connue : l'aiguille du manomètre oscille. Implicite quand `progress` n'a pas de valeur. | `boolean \| undefined`                          | `false`      |
| `label`         | `label`         | Le nom accessible. Par défaut « Préparation du café », ou « Brewing coffee » quand le `lang` le plus proche est l'anglais.   | `string \| undefined`                           | `undefined`  |
| `motion`        | `motion`        | `reduced` coupe toutes les animations. Elles sont aussi coupées quand l'utilisateur préfère réduire les mouvements.          | `"full" \| "reduced" \| undefined`              | `'full'`     |
| `phase`         | `phase`         | `brewing` pendant le chargement, `ready` une fois terminé (verre plein, vapeur et coche).                                    | `"brewing" \| "ready" \| undefined`             | `'brewing'`  |
| `progress`      | `progress`      | La progression, de 0 à 100. Sans valeur, la progression est inconnue.                                                        | `number \| undefined`                           | `undefined`  |
| `size`          | `size`          | La taille : `small` fait 48 px de large, `standard` 120 px et `large` 320 px. La hauteur garde le rapport 320 × 360.         | `"large" \| "small" \| "standard" \| undefined` | `'standard'` |


## Dependencies

### Used by

 - [litha-coffee-modal](../coffee-modal)

### Graph
```mermaid
graph TD;
  litha-coffee-modal --> litha-coffee-loader
  style litha-coffee-loader fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
