// Des réexportations nommées, pas `export *` : Storybook lit ces fichiers sans
// les exécuter pour écrire les extraits « Show code » des Storybooks Web
// Components et React, et ne suit que les exports nommés jusqu'aux `args`
// partagés.
export type { CoffeeLoaderArgs } from './shared/coffee-loader'
export { coffeeLoaderMeta } from './shared/coffee-loader'
export type { CoffeeModalArgs } from './shared/coffee-modal'
export { coffeeModalMeta, simulatedTask, wait } from './shared/coffee-modal'
export type { SharedMeta } from './shared/meta'
export { withComponentDescription } from './shared/meta'
