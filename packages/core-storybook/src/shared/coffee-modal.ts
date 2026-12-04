import type {
  CoffeeLoaderMotion,
  CoffeeLoaderPhase,
  CoffeeModalVariant,
} from 'litha-coffee-brew'

import type { SharedMeta } from './meta'

/** Les contrôles des stories de `<litha-coffee-modal>`. */
export interface CoffeeModalArgs {
  open: boolean
  phase: CoffeeLoaderPhase
  progress?: number
  indeterminate: boolean
  motion: CoffeeLoaderMotion
  variant: CoffeeModalVariant
  heading?: string
  message?: string
}

/**
 * Les contrôles et les valeurs par défaut des stories de
 * `<litha-coffee-modal>`, communs aux Storybooks Web Components, React et
 * Angular. Chaque Storybook y ajoute son `component` et son `render`.
 *
 * Le titre, les tags et le nom des stories restent écrits dans chaque fichier
 * de stories : Storybook les lit sans exécuter le code. Pour la même raison,
 * cet objet ne contient que des valeurs littérales, sans appel ni variable :
 * sinon, les extraits « Show code » que Storybook écrit sur son serveur
 * (Storybooks Web Components et React) perdent tous leurs `args`.
 */
export const coffeeModalMeta = {
  parameters: {
    layout: 'fullscreen',
    // Une fenêtre ouverte couvre tout son cadre : chaque story a sa propre
    // iframe pour que la page Docs reste lisible.
    docs: { story: { inline: false, iframeHeight: 720 } },
  },
  argTypes: {
    open: { control: 'boolean' },
    phase: {
      control: { type: 'inline-radio' },
      options: ['brewing', 'ready'],
    },
    progress: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
    },
    indeterminate: { control: 'boolean' },
    motion: {
      control: { type: 'inline-radio' },
      options: ['full', 'reduced'],
    },
    variant: {
      control: { type: 'inline-radio' },
      options: ['auto', 'card', 'sheet'],
    },
    heading: { control: 'text' },
    message: { control: 'text' },
  },
  args: {
    open: true,
    phase: 'brewing',
    progress: 64,
    indeterminate: false,
    motion: 'full',
    variant: 'auto',
  },
} satisfies SharedMeta<CoffeeModalArgs>

/** Attend `ms` millisecondes. */
export const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

/**
 * Une tâche de démonstration pour `brew()` : avance de 0 à 100 % par pas de
 * 8 %, toutes les 400 ms, comme un vrai téléchargement.
 */
export const simulatedTask = async (report: (progress: number) => void) => {
  for (let progress = 0; progress <= 100; progress += 8) {
    report(progress)
    await wait(400)
  }
}
