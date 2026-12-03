import type { Preview } from '@storybook/web-components-vite'
import { setCustomElementsManifest } from '@storybook/web-components-vite'

import customElements from '../dist/custom-elements.json'
import { defineCustomElements } from '../loader'

// Registers all built Stencil components (run `stencil build` first).
defineCustomElements()

// Feeds component props/events/slots into the Docs page tables.
setCustomElementsManifest(customElements)

const preview: Preview = {}

export default preview
