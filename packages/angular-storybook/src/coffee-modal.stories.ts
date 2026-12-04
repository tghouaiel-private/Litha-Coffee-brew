import type { Meta, StoryObj } from '@storybook/angular'
import { argsToTemplate } from '@storybook/angular'
import type {
  CoffeeModalCloseDetail,
  LithaCoffeeModalCustomEvent,
} from 'litha-coffee-brew-angular'
import { LithaCoffeeModal } from 'litha-coffee-brew-angular'
import type { CoffeeModalArgs } from 'litha-coffee-brew-storybook'
import {
  coffeeModalMeta,
  simulatedTask,
  wait,
  withComponentDescription,
} from 'litha-coffee-brew-storybook'
import { fn } from 'storybook/test'

import { argsSource, fallbackSource } from './source'

const meta = {
  // Un identifiant propre au Storybook Angular : le Storybook principal, qui
  // l'affiche par ses `refs`, a les mêmes titres. Avec les mêmes identifiants,
  // son panneau Code montrerait l'extrait d'un autre Storybook.
  id: 'angular-composants-fenetre-litha-coffee-modal',
  title: 'Composants/Fenêtre (litha-coffee-modal)',
  tags: ['autodocs'],
  ...coffeeModalMeta,
  parameters: withComponentDescription(coffeeModalMeta, 'litha-coffee-modal'),
  component: LithaCoffeeModal,
  render: (args) => ({
    props: args,
    template: `<litha-coffee-modal ${argsToTemplate(args)}></litha-coffee-modal>`,
  }),
} satisfies Meta<CoffeeModalArgs>

export default meta

type Story = StoryObj<CoffeeModalArgs>

export const Default: Story = {
  name: 'Par défaut',
  parameters: argsSource('litha-coffee-modal', coffeeModalMeta.args),
}

// Les stories suivantes ont besoin d'un bouton à côté de la fenêtre, donc d'un
// template : « Show code » montre ce template tel quel. Il est écrit avec la
// valeur de chaque contrôle plutôt qu'avec des liaisons, pour que l'extrait
// soit une utilisation réelle de `<litha-coffee-modal>`.

/** Le template de la story Simulated, avec les contrôles `motion` et `variant`. */
const simulatedTemplate = ({ motion, variant }: CoffeeModalArgs) =>
  `<div style="padding: 24px">
  <button type="button" (click)="start(modal)">Préparer un café</button>
  <litha-coffee-modal
    #modal
    motion="${motion}"
    variant="${variant}"
    [autoClose]="2500"
  ></litha-coffee-modal>
</div>`

/** `brew()` appelé sur la variable de template `#modal`, avec une tâche qui indique sa progression. */
export const Simulated: Story = {
  name: 'Simulation avec brew()',
  args: { open: false },
  parameters: fallbackSource(
    simulatedTemplate({ ...coffeeModalMeta.args, open: false }),
  ),
  render: (args) => ({
    props: {
      start: (modal: LithaCoffeeModal) => void modal.brew(simulatedTask),
    },
    template: simulatedTemplate(args),
  }),
}

interface CoffeeModalEventsArgs extends CoffeeModalArgs {
  lithaOpen: () => void
  lithaReady: () => void
  lithaClose: (
    event: LithaCoffeeModalCustomEvent<CoffeeModalCloseDetail>,
  ) => void
}

/** Le template de la story Events, avec les contrôles `motion` et `variant`. */
const eventsTemplate = ({ motion, variant }: CoffeeModalArgs) =>
  `<div style="padding: 24px">
  <button type="button" (click)="start(modal)">Préparer un café</button>
  <litha-coffee-modal
    #modal
    motion="${motion}"
    variant="${variant}"
    (lithaOpen)="lithaOpen($event)"
    (lithaReady)="lithaReady($event)"
    (lithaClose)="lithaClose($event)"
  ></litha-coffee-modal>
</div>`

/** Les sorties `lithaOpen`, `lithaReady` et `lithaClose` arrivent dans l'onglet Actions. */
export const Events: StoryObj<CoffeeModalEventsArgs> = {
  name: 'Événements',
  args: {
    open: false,
    lithaOpen: fn(),
    lithaReady: fn(),
    lithaClose: fn(),
  },
  parameters: fallbackSource(
    eventsTemplate({ ...coffeeModalMeta.args, open: false }),
  ),
  render: (args) => ({
    props: {
      ...args,
      start: (modal: LithaCoffeeModal) => void modal.brew(wait(2000)),
    },
    template: eventsTemplate(args),
  }),
}
