import type { StorybookConfig } from '@storybook/angular'

// Shown inside the main (Web Components) Storybook through its `refs`.
const config: StorybookConfig = {
  stories: ['../src/**/*.stories.ts'],
  addons: ['@storybook/addon-docs'],
  framework: '@storybook/angular',
}

export default config
