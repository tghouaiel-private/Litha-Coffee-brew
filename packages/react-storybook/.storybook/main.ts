import type { StorybookConfig } from '@storybook/react-vite'

// Shown inside the main (Web Components) Storybook through its `refs`.
const config: StorybookConfig = {
  stories: ['../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs'],
  framework: '@storybook/react-vite',
}

export default config
