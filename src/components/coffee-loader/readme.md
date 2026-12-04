# litha-coffee-loader

```html
<!-- Indeterminate -->
<litha-coffee-loader></litha-coffee-loader>

<!-- 62 % brewed -->
<litha-coffee-loader progress="62"></litha-coffee-loader>

<!-- Done -->
<litha-coffee-loader phase="ready"></litha-coffee-loader>
```

## Font

The "LITHA / ESPRESSO" lettering uses Poppins, the Litha brand typeface. The
component does not download it: load it on your page, for example:

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600&display=swap"
/>
```

Without it the text falls back to Open Sans, then the system sans-serif. To use
another typeface, set `--litha-coffee-loader-font` on the element.

## Custom width

For a width other than the three sizes, set `--litha-coffee-loader-width` on the
element. The height keeps the 320 × 360 ratio.

```html
<litha-coffee-loader
  style="--litha-coffee-loader-width: 236px"
></litha-coffee-loader>
```

<!-- Auto Generated Below -->


## Overview

The `<litha-coffee-loader>` element displays a Litha espresso machine
brewing into a glass. The gauge and the coffee level follow `progress`;
without a `progress` value the loader is indeterminate. When `phase` is
`ready`, the glass is full and steaming.

## Properties

| Property        | Attribute       | Description                                                                                                        | Type                                            | Default                 |
| --------------- | --------------- | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- | ----------------------- |
| `indeterminate` | `indeterminate` | Shows activity without a known progress: the gauge needle swings. Implied when `progress` is unset.                | `boolean \| undefined`                          | `false`                 |
| `label`         | `label`         | The accessible name of the loader.                                                                                 | `string \| undefined`                           | `'Préparation du café'` |
| `motion`        | `motion`        | `reduced` turns off every animation. Animations are also turned off when the user prefers reduced motion.          | `"full" \| "reduced" \| undefined`              | `'full'`                |
| `phase`         | `phase`         | `brewing` while loading, `ready` once done (full glass, steam and check mark).                                     | `"brewing" \| "ready" \| undefined`             | `'brewing'`             |
| `progress`      | `progress`      | The brewing progress, from 0 to 100. Leave it unset for an indeterminate loader.                                   | `number \| undefined`                           | `undefined`             |
| `size`          | `size`          | The loader's size: `small` is 48px wide, `standard` 120px and `large` 320px. The height keeps the 320 × 360 ratio. | `"large" \| "small" \| "standard" \| undefined` | `'standard'`            |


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
