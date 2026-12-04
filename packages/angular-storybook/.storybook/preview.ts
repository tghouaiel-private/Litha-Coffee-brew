import type { Decorator, Preview } from '@storybook/angular'
import { emitTransformCode, useEffect } from 'storybook/preview-api'

// The Angular components register their custom elements when created.
// The components speak the page's language; the stories are in French.
document.documentElement.lang = 'fr'

/**
 * Sends the "Show code" snippet again on every render of a story whose
 * `docs.source.transform` writes it from the args (see `argsSource` in
 * src/source.ts).
 *
 * Storybook Angular only sends the snippet when the story's template changes.
 * These stories keep the same bound template (`[progress]="progress"`) when a
 * control changes, so without this the snippet would keep the first values.
 */
const argsSnippetDecorator: Decorator = (storyFn, context) => {
  const story = storyFn()
  useEffect(() => {
    if (context.parameters.docs?.source?.transform)
      void emitTransformCode(story.template ?? '', context)
  })
  return story
}

const preview: Preview = {
  decorators: [argsSnippetDecorator],
}

export default preview
