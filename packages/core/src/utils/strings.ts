/** The languages the components speak. Anything else falls back to French. */
export type Locale = 'fr' | 'en'

const fr = {
  loaderLabel: 'Préparation du café',
  loaderBrewing: 'Préparation en cours',
  loaderReady: 'Café prêt',
  headingBrewing: 'Votre café coule…',
  headingReady: 'Votre café est prêt',
  messageBrewing: 'Extraction en cours…',
  messageReady: 'Tout est chargé. Bonne dégustation !',
  stepIndeterminate: 'Préparation',
  stepProgress: 'Extraction',
  inProgress: 'en cours',
  close: 'Fermer',
  action: 'Continuer',
  escapeHint: 'ou appuyez sur Échap',
  percent: (value: number) => `${value} %`,
}

export type Strings = typeof fr

const en: Strings = {
  loaderLabel: 'Brewing coffee',
  loaderBrewing: 'Brewing',
  loaderReady: 'Coffee ready',
  headingBrewing: 'Your coffee is brewing…',
  headingReady: 'Your coffee is ready',
  messageBrewing: 'Extracting…',
  messageReady: 'Everything is loaded. Enjoy!',
  stepIndeterminate: 'Preparing',
  stepProgress: 'Extracting',
  inProgress: 'in progress',
  close: 'Close',
  action: 'Continue',
  escapeHint: 'or press Esc',
  percent: (value: number) => `${value}%`,
}

/**
 * The language of an element: the `lang` of the element or its closest
 * ancestor that has one, looking through shadow roots. French by default.
 */
export const localeOf = (element: Element): Locale => {
  let node: Element | null = element
  while (node) {
    const lang = node.closest('[lang]')?.getAttribute('lang')
    if (lang) {
      return lang.toLowerCase().startsWith('en') ? 'en' : 'fr'
    }
    const root = node.getRootNode() as ShadowRoot | Document
    node = 'host' in root ? root.host : null
  }
  return 'fr'
}

/** The strings in the language of `element`. */
export const stringsFor = (element: Element): Strings =>
  localeOf(element) === 'en' ? en : fr
