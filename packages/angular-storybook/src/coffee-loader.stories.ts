import type { Meta, StoryObj } from '@storybook/angular'
import { argsToTemplate } from '@storybook/angular'
import { LithaCoffeeLoader } from 'litha-coffee-brew-angular'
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
  render: (args) => ({
    props: args,
    template: `<litha-coffee-loader ${argsToTemplate(args)}></litha-coffee-loader>`,
  }),
} satisfies Meta<CoffeeLoaderArgs>

export default meta

type Story = StoryObj<CoffeeLoaderArgs>

export const Default: Story = { name: 'Par défaut' }
