import type { Preview } from '@storybook/react-vite'

// The React components register their custom elements on first render.
// The components speak the page's language; the stories are in French.
document.documentElement.lang = 'fr'

const preview: Preview = {}

export default preview
