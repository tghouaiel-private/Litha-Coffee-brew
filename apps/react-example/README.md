# Exemple React

Une application React 19 (Vite) qui utilise
[`litha-coffee-brew-react`](../../packages/react) comme le ferait un vrai projet
:

- `<LithaCoffeeLoader>` piloté par ses propriétés `progress` et `phase` ;
- `<LithaCoffeeModal>` ouvert par `brew()` sur sa `ref`, avec une tâche qui
  indique sa progression ou une simple promesse, et l'événement `onLithaClose`.

## Lancer l'application

À la racine du dépôt :

```sh
npm run example:react   # construit les paquets, puis http://localhost:5173
```

L'application importe le build de `litha-coffee-brew-react` : après une
modification d'un composant, relancez `npm run build:packages`.

`npm run build -w litha-coffee-brew-react-example` vérifie les types et
construit l'application dans `dist/`.
