import type { Meta, StoryObj } from '@storybook/react-vite'
import { LithaCoffeeLoader } from 'litha-coffee-brew-react'
import type { CoffeeLoaderArgs } from 'litha-coffee-brew-storybook'
import {
  coffeeLoaderMeta,
  withComponentDescription,
} from 'litha-coffee-brew-storybook'

const meta = {
  title: 'Composants/Machine (litha-coffee-loader)',
  tags: ['autodocs'],
  ...coffeeLoaderMeta,
  parameters: withComponentDescription(coffeeLoaderMeta, 'litha-coffee-loader'),
  component: LithaCoffeeLoader,
  render: (args) => <LithaCoffeeLoader {...args} />,
} satisfies Meta<CoffeeLoaderArgs>

export default meta

type Story = StoryObj<CoffeeLoaderArgs>

export const Default: Story = { name: 'Par défaut' }
