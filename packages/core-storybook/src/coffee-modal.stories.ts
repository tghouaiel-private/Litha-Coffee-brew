import type { Meta, StoryObj } from '@storybook/web-components-vite'
import { html, nothing } from 'lit'
import type { CoffeeModalCloseDetail } from 'litha-coffee-brew'
import { fn } from 'storybook/test'

import type { CoffeeModalArgs } from './shared/coffee-modal'
import { coffeeModalMeta, wait } from './shared/coffee-modal'

const meta = {
  title: 'Composants/Fenêtre (litha-coffee-modal)',
  tags: ['autodocs'],
  ...coffeeModalMeta,
  component: 'litha-coffee-modal',
  render: ({
    open,
    phase,
    progress,
    indeterminate,
    motion,
    variant,
    heading,
    message,
  }) =>
    html`<litha-coffee-modal
      ?open=${open}
      phase=${phase}
      progress=${progress ?? nothing}
      ?indeterminate=${indeterminate}
      motion=${motion}
      variant=${variant}
      heading=${heading || nothing}
      message=${message || nothing}
    ></litha-coffee-modal>`,
} satisfies Meta<CoffeeModalArgs>

export default meta

type Story = StoryObj<CoffeeModalArgs>

export const Default: Story = { name: 'Par défaut' }

export const Indeterminate: Story = {
  name: 'Progression inconnue',
  args: { progress: undefined },
}

export const Ready: Story = {
  name: 'Prêt',
  args: { phase: 'ready' },
}

export const Sheet: Story = {
  name: 'Panneau (sheet)',
  args: { variant: 'sheet' },
}

export const ReducedMotion: Story = {
  name: 'Mouvements réduits',
  args: { motion: 'reduced' },
}

export const CustomText: Story = {
  name: 'Textes personnalisés',
  args: {
    heading: 'Synchronisation',
    message: 'Nous récupérons vos commandes…',
  },
}

/** D'autres couleurs grâce aux propriétés CSS `--litha-color-*`. */
export const Themed: Story = {
  name: 'Couleurs personnalisées',
  render: ({ progress }) =>
    html`<litha-coffee-modal
      open
      progress=${progress ?? nothing}
      style="--litha-color-primary: #7a2e1d; --litha-color-cream: #fffaf2; --litha-color-latte: #f3e2d6"
    ></litha-coffee-modal>`,
}

/** Un autre contenu dans le slot `media` à la place de la machine intégrée. */
export const CustomMedia: Story = {
  name: 'Visuel personnalisé',
  render: ({ progress }) =>
    html`<litha-coffee-modal open progress=${progress ?? nothing}>
      <litha-coffee-loader
        slot="media"
        size="standard"
        progress=${progress ?? nothing}
        aria-hidden="true"
      ></litha-coffee-loader>
    </litha-coffee-modal>`,
}

/** `brew()` avec une tâche qui indique sa progression, comme dans une vraie application. */
export const Simulated: Story = {
  name: 'Simulation avec brew()',
  args: { open: false },
  render: ({ motion, variant }) => {
    const start = (event: Event) => {
      const modal = (event.target as HTMLElement)
        .nextElementSibling as HTMLLithaCoffeeModalElement
      void modal.brew(async (report) => {
        for (let progress = 0; progress <= 100; progress += 8) {
          report(progress)
          await wait(400)
        }
      })
    }

    return html`<div style="padding: 24px">
      <button type="button" @click=${start}>Préparer un café</button>
      <litha-coffee-modal
        motion=${motion}
        variant=${variant}
        auto-close="2500"
      ></litha-coffee-modal>
    </div>`
  },
}

/** `brew()` d'une simple promesse, progression inconnue, en anglais. */
export const English: Story = {
  name: 'En anglais',
  args: { open: false },
  render: ({ motion, variant }) => {
    const start = (event: Event) => {
      const modal = (event.target as HTMLElement)
        .nextElementSibling as HTMLLithaCoffeeModalElement
      void modal.brew(wait(3000))
    }

    return html`<div lang="en" style="padding: 24px">
      <button type="button" @click=${start}>Brew a coffee</button>
      <litha-coffee-modal
        motion=${motion}
        variant=${variant}
      ></litha-coffee-modal>
    </div>`
  },
}

interface CoffeeModalEventsArgs extends CoffeeModalArgs {
  onLithaOpen: () => void
  onLithaReady: () => void
  onLithaClose: (event: CustomEvent<CoffeeModalCloseDetail>) => void
}

/** `lithaOpen`, `lithaReady` et `lithaClose` arrivent dans l'onglet Actions. */
export const Events: StoryObj<CoffeeModalEventsArgs> = {
  name: 'Événements',
  args: {
    open: false,
    onLithaOpen: fn(),
    onLithaReady: fn(),
    onLithaClose: fn(),
  },
  render: ({ motion, variant, onLithaOpen, onLithaReady, onLithaClose }) => {
    const start = (event: Event) => {
      const modal = (event.target as HTMLElement)
        .nextElementSibling as HTMLLithaCoffeeModalElement
      void modal.brew(wait(2000))
    }

    return html`<div style="padding: 24px">
      <button type="button" @click=${start}>Préparer un café</button>
      <litha-coffee-modal
        motion=${motion}
        variant=${variant}
        @lithaOpen=${onLithaOpen}
        @lithaReady=${onLithaReady}
        @lithaClose=${onLithaClose}
      ></litha-coffee-modal>
    </div>`
  },
}
