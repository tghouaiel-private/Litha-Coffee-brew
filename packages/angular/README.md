# litha-coffee-brew-angular

Les composants Angular de
[Litha Coffee Brew](https://github.com/tghouaiel-private/Litha-Coffee-brew#readme)
: une fenêtre de chargement dans laquelle une machine Litha Espresso prépare un
verre de café pendant que votre application charge.

**[Storybook Angular](https://tghouaiel-private.github.io/Litha-Coffee-brew/storybook/?path=/story/angular_angular-composants-fenetre-litha-coffee-modal--default)**

## Installation

```sh
npm install litha-coffee-brew-angular
```

Pour Angular 21 et plus. Ce sont des composants autonomes (standalone) : pas de
`CUSTOM_ELEMENTS_SCHEMA`, et les éléments sont enregistrés automatiquement à
leur création.

## Utilisation

```ts
import { Component } from '@angular/core'
import type {
  CoffeeModalCloseDetail,
  LithaCoffeeModalCustomEvent,
} from 'litha-coffee-brew-angular'
import { LithaCoffeeModal } from 'litha-coffee-brew-angular'

@Component({
  selector: 'app-commandes',
  imports: [LithaCoffeeModal],
  template: `
    <button type="button" (click)="charger(modal)">
      Charger mes commandes
    </button>
    <litha-coffee-modal
      #modal
      [autoClose]="1500"
      (lithaClose)="surFermeture($event)"
    />
  `,
})
export class CommandesComponent {
  async charger(modal: LithaCoffeeModal) {
    const commandes = await modal.brew(
      fetch('/api/commandes').then((response) => response.json()),
    )
    console.log(commandes)
  }

  surFermeture(event: LithaCoffeeModalCustomEvent<CoffeeModalCloseDetail>) {
    console.log(event.detail.reason)
  }
}
```

| Composant           | Sélecteur               |
| ------------------- | ----------------------- |
| `LithaCoffeeModal`  | `<litha-coffee-modal>`  |
| `LithaCoffeeLoader` | `<litha-coffee-loader>` |

`DIRECTIVES` contient les deux, pour les importer d'un coup.

- **Entrées** : les mêmes propriétés que l'élément, en camelCase (`autoClose`,
  `actionLabel`…).
- **Sorties** : `lithaOpen`, `lithaReady` et `lithaClose`.
- **Méthodes** : `brew()`, `start()`, `setProgress()`, `finish()` et `stop()`,
  sur le composant, par exemple via une variable de template (`#modal`).

La référence complète (propriétés, événements, personnalisation, accessibilité)
est dans le
[README de `litha-coffee-brew`](https://github.com/tghouaiel-private/Litha-Coffee-brew/tree/main/packages/core#readme).

## Licence

[MIT](LICENSE). Réalisé par l'équipe **Thors hammer** pour La Nuit de l'Info.
