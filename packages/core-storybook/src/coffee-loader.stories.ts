import type { Meta, StoryObj } from '@storybook/web-components-vite'
import { html, nothing } from 'lit'

import type { CoffeeLoaderArgs } from './shared/coffee-loader'
import { coffeeLoaderMeta } from './shared/coffee-loader'

const meta = {
  title: 'Composants/Machine (litha-coffee-loader)',
  tags: ['autodocs'],
  ...coffeeLoaderMeta,
  component: 'litha-coffee-loader',
  render: ({ size, progress, phase, indeterminate, motion, label }) =>
    html`<litha-coffee-loader
      size=${size}
      progress=${progress ?? nothing}
      phase=${phase}
      ?indeterminate=${indeterminate}
      motion=${motion}
      label=${label}
    ></litha-coffee-loader> `,
} satisfies Meta<CoffeeLoaderArgs>

export default meta

type Story = StoryObj<CoffeeLoaderArgs>

export const Default: Story = { name: 'Par défaut' }

export const Indeterminate: Story = {
  name: 'Progression inconnue',
  args: { progress: undefined },
}

export const Ready: Story = {
  name: 'Prêt',
  args: { phase: 'ready' },
}

export const ReducedMotion: Story = {
  name: 'Mouvements réduits',
  args: { motion: 'reduced' },
}

export const Sizes: Story = {
  name: 'Tailles',
  render: (args) =>
    html`<div style="display: flex; align-items: end; gap: 24px">
      ${(['small', 'standard', 'large'] as const).map(
        (size) =>
          html`<litha-coffee-loader
            size=${size}
            progress=${args.progress ?? nothing}
            phase=${args.phase}
          ></litha-coffee-loader>`,
      )}
    </div>`,
}
