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

const meta = {
  title: 'Composants/Fenêtre (litha-coffee-modal)',
  tags: ['autodocs'],
  ...coffeeModalMeta,
  parameters: withComponentDescription(coffeeModalMeta, 'litha-coffee-modal'),
  component: LithaCoffeeModal,
  render: (args) => <LithaCoffeeModal {...args} />,
} satisfies Meta<CoffeeModalArgs>

export default meta

type Story = StoryObj<CoffeeModalArgs>

export const Default: Story = { name: 'Par défaut' }

/** `brew()` appelé sur la ref de la fenêtre, avec une tâche qui indique sa progression. */
const SimulatedDemo = ({ motion, variant }: CoffeeModalArgs) => {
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
        motion={motion}
        variant={variant}
        autoClose={2500}
      />
    </div>
  )
}

export const Simulated: Story = {
  name: 'Simulation avec brew()',
  args: { open: false },
  render: (args) => <SimulatedDemo {...args} />,
}

interface CoffeeModalEventsArgs extends CoffeeModalArgs {
  onLithaOpen: () => void
  onLithaReady: () => void
  onLithaClose: (
    event: LithaCoffeeModalCustomEvent<CoffeeModalCloseDetail>,
  ) => void
}

/** Les props `onLithaOpen`, `onLithaReady` et `onLithaClose` arrivent dans l'onglet Actions. */
const EventsDemo = ({
  motion,
  variant,
  onLithaOpen,
  onLithaReady,
  onLithaClose,
}: CoffeeModalEventsArgs) => {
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
        motion={motion}
        variant={variant}
        onLithaOpen={onLithaOpen}
        onLithaReady={onLithaReady}
        onLithaClose={onLithaClose}
      />
    </div>
  )
}

export const Events: StoryObj<CoffeeModalEventsArgs> = {
  name: 'Événements',
  args: {
    open: false,
    onLithaOpen: fn(),
    onLithaReady: fn(),
    onLithaClose: fn(),
  },
  render: (args) => <EventsDemo {...args} />,
}
