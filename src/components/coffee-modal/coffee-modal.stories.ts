import type { Meta, StoryObj } from '@storybook/web-components-vite'
import { html, nothing } from 'lit'

import type {
  CoffeeLoaderMotion,
  CoffeeLoaderPhase,
} from '../coffee-loader/coffee-loader'
import type { CoffeeModalVariant } from './coffee-modal'

interface CoffeeModalArgs {
  open: boolean
  phase: CoffeeLoaderPhase
  progress?: number
  indeterminate: boolean
  motion: CoffeeLoaderMotion
  variant: CoffeeModalVariant
  heading?: string
  message?: string
}

const meta = {
  title: 'Composants/Fenêtre (litha-coffee-modal)',
  component: 'litha-coffee-modal',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    // An open modal covers its whole frame: give each story its own iframe
    // so the docs page stays readable.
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

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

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
