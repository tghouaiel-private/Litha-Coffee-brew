import type { Preview } from '@storybook/web-components-vite'

import { defineCustomElements } from '../loader'

// Registers all built Stencil components (run `stencil build` first).
defineCustomElements()

const preview: Preview = {}

export default preview
