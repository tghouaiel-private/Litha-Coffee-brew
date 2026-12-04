# litha-coffee-modal

```html
<!-- Brewing, 64 %: the built-in loader follows the modal's props -->
<litha-coffee-modal open progress="64"></litha-coffee-modal>

<!-- Done: close button, "Continuer" and Escape close it -->
<litha-coffee-modal open phase="ready"></litha-coffee-modal>

<!-- Your own media in place of the built-in loader -->
<litha-coffee-modal open progress="64">
  <img slot="media" src="cup.svg" alt="" width="200" />
</litha-coffee-modal>
```

```js
const modal = document.querySelector('litha-coffee-modal')
modal.open = true
modal.progress = 30
// …
modal.phase = 'ready'
modal.addEventListener('lithaClose', () => {
  // The user closed it; `open` is already false.
})
```

## Behaviour

- `open` shows the modal with `<dialog>.showModal()`: it sits above the page,
  over a backdrop, and keeps focus inside while the rest of the page is inert.
- While brewing nothing closes it, Escape included. Once `phase` is `ready`, the
  close button, "Continuer" and Escape close it: `open` turns `false` and
  `lithaClose` is emitted. Setting `open` to `false` yourself emits nothing.
- When the modal turns ready, focus moves to "Continuer".
- The modal's progress bar carries the progress for screen readers; the built-in
  loader is hidden from them so the progress is not read twice. The message is a
  live region.
- The modal does not lock the page's scroll. Add it on your page if you need it,
  for example `html:has(litha-coffee-modal[open]) { overflow: hidden }`.

## Variants

`variant="card"` is a 440px dialog in the middle of the screen, `variant="sheet"`
a bottom sheet. `auto`, the default, is a card that turns into a sheet on
screens 480px wide or narrower.

## Fonts

The body uses DM Sans and the title Fraunces. The component does not download
them: load them on your page, for example:

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap"
/>
```

Without them the text falls back to the system sans-serif and Georgia. To use
other typefaces, set `--litha-coffee-modal-font` and
`--litha-coffee-modal-heading-font` on the element. The built-in loader still
needs Poppins (see its readme). `--litha-coffee-modal-backdrop` sets the
backdrop colour.

<!-- Auto Generated Below -->


## Overview

The `<litha-coffee-modal>` element is a modal dialog that shows a coffee
brewing while something loads. Its `media` slot holds a
`<litha-coffee-loader>` driven by the modal's own `progress`, `phase`,
`indeterminate` and `motion`; put your own element in the slot to replace
it. While brewing the modal cannot be dismissed. Once `phase` is `ready`,
the close button, the "Continuer" button and Escape close it.

## Properties

| Property        | Attribute       | Description                                                                                                                                                | Type                                       | Default     |
| --------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ----------- |
| `heading`       | `heading`       | The title. Defaults to "Votre café coule…", then "Votre café est prêt".                                                                                    | `string \| undefined`                      | `undefined` |
| `indeterminate` | `indeterminate` | Shows activity without a known progress. Implied when `progress` is unset.                                                                                 | `boolean \| undefined`                     | `false`     |
| `message`       | `message`       | The message under the title, announced to screen readers when it changes. Defaults to "Extraction en cours…", then "Tout est chargé. Bonne dégustation !". | `string \| undefined`                      | `undefined` |
| `motion`        | `motion`        | `reduced` turns off every animation. Animations are also turned off when the user prefers reduced motion.                                                  | `"full" \| "reduced" \| undefined`         | `'full'`    |
| `open`          | `open`          | Shows the modal. The modal sets it back to `false` when the user closes it.                                                                                | `boolean \| undefined`                     | `false`     |
| `phase`         | `phase`         | `brewing` while loading, `ready` once done. Only a ready modal can be closed.                                                                              | `"brewing" \| "ready" \| undefined`        | `'brewing'` |
| `progress`      | `progress`      | The progress, from 0 to 100. Leave it unset for an indeterminate modal.                                                                                    | `number \| undefined`                      | `undefined` |
| `variant`       | `variant`       | `card` is a centered dialog, `sheet` a bottom sheet. `auto` is a card that turns into a sheet on screens 480px wide or narrower.                           | `"auto" \| "card" \| "sheet" \| undefined` | `'auto'`    |


## Events

| Event        | Description                                                                        | Type                |
| ------------ | ---------------------------------------------------------------------------------- | ------------------- |
| `lithaClose` | Emitted when the user closes the ready modal: close button, "Continuer" or Escape. | `CustomEvent<void>` |


## Slots

| Slot      | Description                                              |
| --------- | -------------------------------------------------------- |
| `"media"` | Replaces the built-in loader shown in the modal's stage. |


## Shadow Parts

| Part       | Description             |
| ---------- | ----------------------- |
| `"dialog"` | The `<dialog>` element. |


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
