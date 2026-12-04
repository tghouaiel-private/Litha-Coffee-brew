import type { Preview } from '@storybook/web-components-vite'
import { setCustomElementsManifest } from '@storybook/web-components-vite'

import {
  defineCustomElementLithaCoffeeLoader,
  defineCustomElementLithaCoffeeModal,
} from 'litha-coffee-brew'
import customElements from 'litha-coffee-brew/custom-elements.json'

// Registers the built Stencil components (build packages/core first). The
// custom-elements build is imported statically so Vite bundles it: the lazy
// `loader` build imports its chunks at runtime and breaks `storybook build`.
defineCustomElementLithaCoffeeLoader()
defineCustomElementLithaCoffeeModal()

// The components speak the page's language; the stories are in French.
document.documentElement.lang = 'fr'

// Feeds component props/events/slots into the Docs page tables.
setCustomElementsManifest(customElements)

const preview: Preview = {}

export default preview
