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
  title: 'Components/Coffee Modal',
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

export const Default: Story = {}

export const Indeterminate: Story = {
  args: { progress: undefined },
}

export const Ready: Story = {
  args: { phase: 'ready' },
}

export const Sheet: Story = {
  args: { variant: 'sheet' },
}

export const ReducedMotion: Story = {
  args: { motion: 'reduced' },
}

export const CustomText: Story = {
  args: {
    heading: 'Synchronisation',
    message: 'Nous récupérons vos commandes…',
  },
}

/** Something else in the `media` slot instead of the built-in loader. */
export const CustomMedia: Story = {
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

/** Opens the modal and brews to ready, as an app would while loading. */
export const Simulated: Story = {
  args: { open: false },
  render: ({ motion, variant }) => {
    let timer: ReturnType<typeof setInterval> | undefined

    const start = (event: Event) => {
      const modal = (event.target as HTMLElement)
        .nextElementSibling as HTMLLithaCoffeeModalElement
      clearInterval(timer)
      modal.phase = 'brewing'
      modal.progress = 0
      modal.open = true
      timer = setInterval(() => {
        const next = (modal.progress ?? 0) + 8
        if (next >= 100) {
          clearInterval(timer)
          modal.progress = 100
          modal.phase = 'ready'
        } else {
          modal.progress = next
        }
      }, 400)
    }

    return html`<div style="padding: 24px">
      <button type="button" @click=${start}>Préparer un café</button>
      <litha-coffee-modal
        motion=${motion}
        variant=${variant}
        @lithaClose=${() => clearInterval(timer)}
      ></litha-coffee-modal>
    </div>`
  },
}
