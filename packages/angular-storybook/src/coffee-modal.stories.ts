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

const meta = {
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

export const Default: Story = { name: 'Par défaut' }

/** `brew()` appelé sur la variable de template `#modal`, avec une tâche qui indique sa progression. */
export const Simulated: Story = {
  name: 'Simulation avec brew()',
  args: { open: false },
  render: (args) => ({
    props: {
      ...args,
      start: (modal: LithaCoffeeModal) => void modal.brew(simulatedTask),
    },
    template: `<div style="padding: 24px">
  <button type="button" (click)="start(modal)">Préparer un café</button>
  <litha-coffee-modal
    #modal
    [motion]="motion"
    [variant]="variant"
    [autoClose]="2500"
  ></litha-coffee-modal>
</div>`,
  }),
}

interface CoffeeModalEventsArgs extends CoffeeModalArgs {
  lithaOpen: () => void
  lithaReady: () => void
  lithaClose: (
    event: LithaCoffeeModalCustomEvent<CoffeeModalCloseDetail>,
  ) => void
}

/** Les sorties `lithaOpen`, `lithaReady` et `lithaClose` arrivent dans l'onglet Actions. */
export const Events: StoryObj<CoffeeModalEventsArgs> = {
  name: 'Événements',
  args: {
    open: false,
    lithaOpen: fn(),
    lithaReady: fn(),
    lithaClose: fn(),
  },
  render: (args) => ({
    props: {
      ...args,
      start: (modal: LithaCoffeeModal) => void modal.brew(wait(2000)),
    },
    template: `<div style="padding: 24px">
  <button type="button" (click)="start(modal)">Préparer un café</button>
  <litha-coffee-modal
    #modal
    [motion]="motion"
    [variant]="variant"
    (lithaOpen)="lithaOpen($event)"
    (lithaReady)="lithaReady($event)"
    (lithaClose)="lithaClose($event)"
  ></litha-coffee-modal>
</div>`,
  }),
}
