import type { Meta, StoryObj } from '@storybook/react-vite'
import type {
  CoffeeModalCloseDetail,
  LithaCoffeeModalCustomEvent,
} from 'litha-coffee-brew-react'
import { LithaCoffeeModal } from 'litha-coffee-brew-react'
import type { CoffeeModalArgs } from 'litha-coffee-brew-storybook'
import {
  coffeeModalMeta,
  simulatedTask,
  wait,
  withComponentDescription,
} from 'litha-coffee-brew-storybook'
import { useRef } from 'react'
import { fn } from 'storybook/test'

import { fallbackSource, jsxSource } from './source'

const meta = {
  // Un identifiant propre au Storybook React : le Storybook principal, qui
  // l'affiche par ses `refs`, a les mêmes titres. Avec les mêmes identifiants,
  // son panneau Code montrerait l'extrait d'un autre Storybook.
  id: 'react-composants-fenetre-litha-coffee-modal',
  title: 'Composants/Fenêtre (litha-coffee-modal)',
  tags: ['autodocs'],
  ...coffeeModalMeta,
  parameters: withComponentDescription(coffeeModalMeta, 'litha-coffee-modal'),
  component: LithaCoffeeModal,
  render: (args) => <LithaCoffeeModal {...args} />,
} satisfies Meta<CoffeeModalArgs>

export default meta

type Story = StoryObj<CoffeeModalArgs>

export const Default: Story = {
  name: 'Par défaut',
  parameters: fallbackSource(
    jsxSource('LithaCoffeeModal', coffeeModalMeta.args),
  ),
}

// Les stories suivantes écrivent leur JSX dans leur `render`, sans composant
// intermédiaire : « Show code » montre ainsi l'utilisation réelle de
// `<LithaCoffeeModal>`, avec la valeur de chaque contrôle.

/** `brew()` appelé sur la ref de la fenêtre, avec une tâche qui indique sa progression. */
export const Simulated: Story = {
  name: 'Simulation avec brew()',
  args: { open: false },
  render: function Simulated(args) {
    const modal = useRef<HTMLLithaCoffeeModalElement>(null)

    return (
      <div style={{ padding: 24 }}>
        <button
          type="button"
          onClick={() => void modal.current?.brew(simulatedTask)}
        >
          Préparer un café
        </button>
        <LithaCoffeeModal
          ref={modal}
          motion={args.motion}
          variant={args.variant}
          autoClose={2500}
        />
      </div>
    )
  },
}

interface CoffeeModalEventsArgs extends CoffeeModalArgs {
  onLithaOpen: () => void
  onLithaReady: () => void
  onLithaClose: (
    event: LithaCoffeeModalCustomEvent<CoffeeModalCloseDetail>,
  ) => void
}

/** Les props `onLithaOpen`, `onLithaReady` et `onLithaClose` arrivent dans l'onglet Actions. */
export const Events: StoryObj<CoffeeModalEventsArgs> = {
  name: 'Événements',
  args: {
    open: false,
    onLithaOpen: fn(),
    onLithaReady: fn(),
    onLithaClose: fn(),
  },
  render: function Events(args) {
    const modal = useRef<HTMLLithaCoffeeModalElement>(null)

    return (
      <div style={{ padding: 24 }}>
        <button
          type="button"
          onClick={() => void modal.current?.brew(wait(2000))}
        >
          Préparer un café
        </button>
        <LithaCoffeeModal
          ref={modal}
          motion={args.motion}
          variant={args.variant}
          onLithaOpen={args.onLithaOpen}
          onLithaReady={args.onLithaReady}
          onLithaClose={args.onLithaClose}
        />
      </div>
    )
  },
}
