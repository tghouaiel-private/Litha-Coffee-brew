import type { Parameters } from '@storybook/angular'

/** Une valeur d'argument écrite comme expression de template Angular. */
const templateValue = (value: unknown): string =>
  typeof value === 'string'
    ? `'${value.replace(/'/g, "\\'")}'`
    : JSON.stringify(value)

/**
 * L'utilisation de l'élément `selector` avec les arguments `args`, en
 * template Angular : `[progress]="64"`, `[phase]="'brewing'"`, entrées triées
 * par nom. Le format de l'extrait que Storybook Angular écrit pour un
 * composant rendu sans template.
 */
export const templateSource = (selector: string, args: object): string => {
  const entries = Object.entries(args).sort(([a], [b]) => a.localeCompare(b))
  const inputs = entries.flatMap(([name, value]) =>
    value === undefined || value === null || typeof value === 'function'
      ? []
      : [` [${name}]="${templateValue(value)}"`],
  )
  return `<${selector}${inputs.join('')}></${selector}>`
}

/**
 * Les `parameters` d'une story dont « Show code » montre `code` quand
 * Storybook n'a pas reçu l'extrait de la story.
 *
 * Storybook Angular envoie l'extrait au panneau Code une fois la story
 * affichée. Quand ce message se perd, en particulier dans le Storybook
 * principal qui affiche ce Storybook par ses `refs`, le panneau se rabat sur
 * `docs.source.originalSource` : par défaut, le texte de la story dans ce
 * fichier, `{ name: 'Par défaut' }` pour une story qui ne fait que reprendre
 * les arguments de la meta.
 */
export const fallbackSource = (code: string): Parameters => ({
  docs: { source: { originalSource: code } },
})

/**
 * Les `parameters` d'une story qui affiche l'élément `selector` avec ses
 * arguments : « Show code » y montre `templateSource(selector, args)`, avec la
 * valeur courante de chaque contrôle.
 *
 * Ces stories gardent un template à liaisons (`[progress]="progress"`) : un
 * changement de contrôle met l'élément à jour sans le recréer, et le build de
 * production, qui ne garde pas les métadonnées des composants, ne sait pas
 * écrire ce template lui-même. Storybook montrerait ce template tel quel :
 * `transform` le remplace par les valeurs, et le décorateur de
 * `.storybook/preview.ts` renvoie l'extrait à chaque changement d'arguments.
 */
export const argsSource = (
  selector: string,
  initialArgs: object,
): Parameters => ({
  docs: {
    source: {
      originalSource: templateSource(selector, initialArgs),
      transform: (_code: string, { args }: { args: object }) =>
        templateSource(selector, args),
    },
  },
})
