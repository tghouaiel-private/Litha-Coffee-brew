import type { Parameters } from '@storybook/react-vite'

/** Un argument écrit comme attribut JSX, ou `undefined` s'il ne s'écrit pas. */
const jsxAttribute = (name: string, value: unknown): string | undefined => {
  if (value === undefined || value === null || typeof value === 'function')
    return undefined
  if (value === true) return name
  if (typeof value === 'string' && !/["{}]/.test(value))
    return `${name}="${value}"`
  return `${name}={${JSON.stringify(value)}}`
}

/**
 * L'utilisation de `<component>` avec les arguments `args`, en JSX : ce que
 * « Show code » montre quand Storybook n'a pas d'extrait généré pour la story.
 */
export const jsxSource = (component: string, args: object): string => {
  const attributes = Object.entries(args).flatMap(([name, value]) => {
    const attribute = jsxAttribute(name, value)
    return attribute === undefined ? [] : [attribute]
  })
  const element =
    attributes.length === 0
      ? `<${component} />`
      : `<${component}\n  ${attributes.join('\n  ')}\n/>`
  return `import { ${component} } from 'litha-coffee-brew-react'\n\n${element}`
}

/**
 * Les `parameters` d'une story dont « Show code » montre `code` quand
 * Storybook n'a pas d'extrait généré.
 *
 * Storybook React génère les extraits sur son serveur. Quand cet extrait
 * n'arrive pas, en particulier dans le panneau Code du Storybook principal,
 * qui affiche ce Storybook par ses `refs`, Storybook se rabat sur
 * `docs.source.originalSource` : par défaut, le texte de la story dans ce
 * fichier, `{ name: 'Par défaut' }` pour une story qui ne fait que reprendre
 * les arguments de la meta.
 */
export const fallbackSource = (code: string): Parameters => ({
  docs: { source: { originalSource: code } },
})
