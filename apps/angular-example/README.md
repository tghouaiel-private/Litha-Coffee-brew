# Exemple Angular

Une application Angular 21 (composants autonomes, sans zone.js) qui utilise
[`litha-coffee-brew-angular`](../../packages/angular) comme le ferait un vrai
projet :

- `<litha-coffee-loader>` piloté par ses entrées `progress` et `phase` ;
- `<litha-coffee-modal>` ouvert par `brew()` sur la variable de template
  `#modal`, avec une tâche qui indique sa progression ou une simple promesse, et
  la sortie `lithaClose`.

## Lancer l'application

À la racine du dépôt :

```sh
npm run example:angular   # construit les paquets, puis http://localhost:4200
```

L'application importe le build de `litha-coffee-brew-angular` : après une
modification d'un composant, relancez `npm run build:packages`.

`npm run build -w litha-coffee-brew-angular-example` construit l'application
dans `dist/`.
