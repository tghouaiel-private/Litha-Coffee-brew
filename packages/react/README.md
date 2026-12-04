# litha-coffee-brew-react

Les composants React de
[Litha Coffee Brew](https://github.com/tghouaiel-private/Litha-Coffee-brew#readme)
: une fenêtre de chargement dans laquelle une machine Litha Espresso prépare un
verre de café pendant que votre application charge.

**[Storybook React](https://tghouaiel-private.github.io/Litha-Coffee-brew/storybook/?path=/story/react_react-composants-fenetre-litha-coffee-modal--default)**

## Installation

```sh
npm install litha-coffee-brew-react
```

Pour React 19. Les éléments sont enregistrés automatiquement au premier rendu.

## Utilisation

```jsx
import { useRef } from 'react'
import { LithaCoffeeModal } from 'litha-coffee-brew-react'

export function ChargementCommandes() {
  const modal = useRef(null)

  const charger = async () => {
    const commandes = await modal.current.brew(
      fetch('/api/commandes').then((response) => response.json()),
    )
    console.log(commandes)
  }

  return (
    <>
      <button type="button" onClick={charger}>
        Charger mes commandes
      </button>
      <LithaCoffeeModal
        ref={modal}
        autoClose={1500}
        onLithaClose={(event) => console.log(event.detail.reason)}
      />
    </>
  )
}
```

| Composant           | Élément                 |
| ------------------- | ----------------------- |
| `LithaCoffeeModal`  | `<litha-coffee-modal>`  |
| `LithaCoffeeLoader` | `<litha-coffee-loader>` |

- **Propriétés** : les mêmes que l'élément, en camelCase (`autoClose`,
  `actionLabel`…).
- **Événements** : `onLithaOpen`, `onLithaReady` et `onLithaClose`.
- **Méthodes** : `brew()`, `start()`, `setProgress()`, `finish()` et `stop()`,
  sur la `ref`, qui pointe vers l'élément.

La référence complète (propriétés, événements, personnalisation, accessibilité)
est dans le
[README de `litha-coffee-brew`](https://github.com/tghouaiel-private/Litha-Coffee-brew/tree/main/packages/core#readme).

## Licence

[MIT](LICENSE). Réalisé par l'équipe **Thors hammer** pour La Nuit de l'Info.
