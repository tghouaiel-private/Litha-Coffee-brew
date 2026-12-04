import type { Meta, StoryObj } from '@storybook/react-vite'
import { LithaCoffeeLoader } from 'litha-coffee-brew-react'
import type { CoffeeLoaderArgs } from 'litha-coffee-brew-storybook'
import {
  coffeeLoaderMeta,
  withComponentDescription,
} from 'litha-coffee-brew-storybook'

import { fallbackSource, jsxSource } from './source'

const meta = {
  // Un identifiant propre au Storybook React : le Storybook principal, qui
  // l'affiche par ses `refs`, a les mêmes titres. Avec les mêmes identifiants,
  // son panneau Code montrerait l'extrait d'un autre Storybook.
  id: 'react-composants-machine-litha-coffee-loader',
  title: 'Composants/Machine (litha-coffee-loader)',
  tags: ['autodocs'],
  ...coffeeLoaderMeta,
  parameters: withComponentDescription(coffeeLoaderMeta, 'litha-coffee-loader'),
  component: LithaCoffeeLoader,
  render: (args) => <LithaCoffeeLoader {...args} />,
} satisfies Meta<CoffeeLoaderArgs>

export default meta

type Story = StoryObj<CoffeeLoaderArgs>

export const Default: Story = {
  name: 'Par défaut',
  parameters: fallbackSource(
    jsxSource('LithaCoffeeLoader', coffeeLoaderMeta.args),
  ),
}
