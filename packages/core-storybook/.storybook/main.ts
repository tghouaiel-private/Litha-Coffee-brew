import type { StorybookConfig } from '@storybook/web-components-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.ts'],
  addons: ['@storybook/addon-docs'],
  framework: {
    name: '@storybook/web-components-vite',
    options: {
      // Storybook builds the Docs pages (component description, props table,
      // "Show code" snippets) on the server from this manifest. Without it,
      // it falls back to the package.json next to this folder, which has no
      // `customElements` field: the snippets show the raw story object and
      // the descriptions disappear. Resolved from this folder; build
      // packages/core first.
      customElementsManifest: '../../core/dist/custom-elements.json',
    },
  },
  // The React and Angular Storybooks appear in this one's sidebar. Locally
  // they run on their own ports (`npm run dev` at the root starts all three,
  // and this one last: Storybook checks the refs only when it starts, see
  // scripts/wait-for-storybooks.mjs); the Pages workflow points these URLs at
  // the published builds.
  refs: {
    react: {
      title: 'React',
      url: process.env.STORYBOOK_REACT_URL ?? 'http://localhost:6008',
    },
    angular: {
      title: 'Angular',
      url: process.env.STORYBOOK_ANGULAR_URL ?? 'http://localhost:6007',
    },
  },
}

export default config
