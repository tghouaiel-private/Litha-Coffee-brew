import type {
  CoffeeLoaderMotion,
  CoffeeLoaderPhase,
  CoffeeLoaderSize,
} from 'litha-coffee-brew'

import type { SharedMeta } from './meta'

/** Les contrôles des stories de `<litha-coffee-loader>`. */
export interface CoffeeLoaderArgs {
  size: CoffeeLoaderSize
  progress?: number
  phase: CoffeeLoaderPhase
  indeterminate: boolean
  motion: CoffeeLoaderMotion
  label: string
}

/**
 * Les contrôles et les valeurs par défaut des stories de
 * `<litha-coffee-loader>`, communs aux Storybooks Web Components, React et
 * Angular. Chaque Storybook y ajoute son `component` et son `render`.
 *
 * Le titre, les tags et le nom des stories restent écrits dans chaque fichier
 * de stories : Storybook les lit sans exécuter le code. Pour la même raison,
 * cet objet ne contient que des valeurs littérales, sans appel ni variable :
 * sinon, les extraits « Show code » que Storybook écrit sur son serveur
 * (Storybooks Web Components et React) perdent tous leurs `args`.
 */
export const coffeeLoaderMeta = {
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['small', 'standard', 'large'],
    },
    progress: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
    },
    phase: {
      control: { type: 'inline-radio' },
      options: ['brewing', 'ready'],
    },
    indeterminate: { control: 'boolean' },
    motion: {
      control: { type: 'inline-radio' },
      options: ['full', 'reduced'],
    },
    label: { control: 'text' },
  },
  args: {
    size: 'large',
    progress: 62,
    phase: 'brewing',
    indeterminate: false,
    motion: 'full',
    label: 'Préparation du café',
  },
} satisfies SharedMeta<CoffeeLoaderArgs>
