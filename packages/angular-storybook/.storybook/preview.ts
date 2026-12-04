import type { Preview } from '@storybook/angular'

// The Angular components register their custom elements when created.
// The components speak the page's language; the stories are in French.
document.documentElement.lang = 'fr'

const preview: Preview = {}

export default preview
