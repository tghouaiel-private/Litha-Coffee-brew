import type { CoffeeLoaderMotion } from './components/coffee-loader/coffee-loader'
import type {
  CoffeeModalTask,
  CoffeeModalVariant,
} from './components/coffee-modal/coffee-modal'

export type * from './components.d.ts'
export type {
  CoffeeLoaderMotion,
  CoffeeLoaderPhase,
  CoffeeLoaderSize,
} from './components/coffee-loader/coffee-loader'
export type {
  CoffeeModalCloseDetail,
  CoffeeModalTask,
  CoffeeModalVariant,
} from './components/coffee-modal/coffee-modal'

/** Options de `brew()` : les propriétés de la fenêtre, et où la placer. */
export interface BrewOptions {
  /** Millisecondes pendant lesquelles la fenêtre prête reste affichée. 1200 par défaut ; `null` attend l'utilisateur. */
  autoClose?: number | null
  heading?: string
  message?: string
  actionLabel?: string
  closeLabel?: string
  variant?: CoffeeModalVariant
  motion?: CoffeeLoaderMotion
  /** `fr` ou `en`. Par défaut : la langue de la page. */
  lang?: string
  /** Où ajouter la fenêtre. Par défaut `document.body`. */
  container?: HTMLElement
}

/**
 * Affiche un `<litha-coffee-modal>` pendant que `task` s'exécute, puis le
 * retire une fois fermé. `task` est une promesse, ou une fonction qui reçoit
 * `report(progress)` et renvoie une promesse. Se résout avec le résultat de la
 * tâche dès qu'elle est terminée ; échoue, sans attendre, si elle échoue.
 *
 * `<litha-coffee-modal>` doit d'abord être défini, par exemple avec
 * `defineCustomElementLithaCoffeeModal()`.
 *
 * ```js
 * const data = await brew((report) => download(url, report))
 * ```
 */
export const brew = async <T>(
  task: CoffeeModalTask<T>,
  options: BrewOptions = {},
): Promise<T> => {
  if (!customElements.get('litha-coffee-modal')) {
    throw new Error(
      "brew() : <litha-coffee-modal> n'est pas défini. Appelez d'abord defineCustomElementLithaCoffeeModal().",
    )
  }
  const {
    container = document.body,
    lang,
    autoClose = 1200,
    ...props
  } = options
  const modal = document.createElement('litha-coffee-modal')
  Object.assign(modal, props)
  if (autoClose != null) {
    modal.autoClose = autoClose
  }
  if (lang) {
    modal.lang = lang
  }
  modal.addEventListener('lithaClose', () => modal.remove(), { once: true })
  container.append(modal)
  await modal.componentOnReady()

  try {
    return await modal.brew(task)
  } catch (error) {
    modal.remove()
    throw error
  }
}
