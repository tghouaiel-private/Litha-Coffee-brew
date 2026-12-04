import customElements from 'litha-coffee-brew/custom-elements.json'
import type {
  ComponentAnnotations,
  Parameters,
  Renderer,
} from 'storybook/internal/types'

/**
 * La partie d'une meta de stories qui ne dépend d'aucun framework : chaque
 * Storybook (Web Components, React, Angular) y ajoute son `component` et son
 * `render`.
 */
export type SharedMeta<TArgs> = Pick<
  ComponentAnnotations<Renderer, TArgs>,
  'parameters' | 'argTypes' | 'args'
>

/** La description de l'élément `tagName` dans le Custom Elements Manifest. */
const componentDescription = (tagName: string): string | undefined => {
  for (const module of customElements.modules) {
    for (const declaration of module.declarations ?? []) {
      if ('tagName' in declaration && declaration.tagName === tagName) {
        return declaration.description
      }
    }
  }
  return undefined
}

/**
 * Les `parameters` de la meta partagée `meta`, avec la description de
 * l'élément `tagName` tirée du Custom Elements Manifest du cœur, pour la page
 * Docs.
 *
 * Le Storybook Web Components lit cette description lui-même dans le
 * manifeste. Les adaptateurs React et Angular générés n'ont pas de JSDoc :
 * leurs Storybooks la reçoivent par ces paramètres.
 */
export const withComponentDescription = <TArgs>(
  meta: SharedMeta<TArgs>,
  tagName: string,
): Parameters => ({
  ...meta.parameters,
  docs: {
    ...meta.parameters?.docs,
    description: { component: componentDescription(tagName) },
  },
})
