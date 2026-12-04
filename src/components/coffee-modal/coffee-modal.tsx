import type { ComponentInterface, EventEmitter } from '@stencil/core'
import {
  Component,
  Element,
  Event,
  Host,
  h,
  Method,
  Prop,
  Watch,
} from '@stencil/core'

import type { Strings } from '../../utils/strings'
import { stringsFor } from '../../utils/strings'
import type {
  CoffeeLoaderMotion,
  CoffeeLoaderPhase,
} from '../coffee-loader/coffee-loader'

export type CoffeeModalVariant = 'card' | 'sheet' | 'auto'

/** Pourquoi la fenêtre s'est fermée d'elle-même. */
export interface CoffeeModalCloseDetail {
  /** `user` : bouton de fermeture, bouton d'action ou Échap. `auto` : `autoClose`. */
  reason: 'user' | 'auto'
}

/**
 * Ce qu'attend `brew()` : une promesse, ou une fonction qui reçoit une
 * fonction `report` pour la progression (de 0 à 100) et renvoie une promesse.
 */
export type CoffeeModalTask<T> =
  Promise<T> | ((report: (progress: number) => void) => Promise<T>)

let instanceCount = 0

/**
 * L'élément `<litha-coffee-modal>` est une fenêtre modale dans laquelle un
 * café coule pendant un chargement. Son slot `media` contient un
 * `<litha-coffee-loader>` piloté par les propriétés `progress`, `phase`,
 * `indeterminate` et `motion` de la fenêtre ; placez votre propre élément
 * dans le slot pour le remplacer. Pendant la préparation, la fenêtre ne peut
 * pas être fermée. Une fois `phase` à `ready`, le bouton de fermeture, le
 * bouton d'action et Échap la ferment, tout comme `autoClose`.
 *
 * Pilotez-la avec ses propriétés, avec `start()`, `setProgress()`,
 * `finish()` et `stop()`, ou donnez une promesse à `brew()`.
 *
 * @slot media - Remplace la machine affichée dans la scène de la fenêtre.
 *
 * @part dialog - L'élément `<dialog>`.
 */
@Component({
  tag: 'litha-coffee-modal',
  styleUrl: 'coffee-modal.css',
  shadow: true,
})
export class CoffeeModal implements ComponentInterface {
  /**
   * Affiche la fenêtre. Repasse à `false` quand la fenêtre se ferme
   * d'elle-même.
   */
  @Prop({ mutable: true, reflect: true }) public open?: boolean = false

  /**
   * `brewing` pendant le chargement, `ready` une fois terminé. Seule une
   * fenêtre prête peut être fermée par l'utilisateur.
   */
  @Prop({ mutable: true }) public phase?: CoffeeLoaderPhase = 'brewing'

  /**
   * La progression, de 0 à 100. Sans valeur, la progression est inconnue.
   */
  @Prop({ mutable: true }) public progress?: number

  /**
   * Ferme la fenêtre ce nombre de millisecondes après qu'elle est prête. Sans
   * valeur, elle attend l'utilisateur.
   */
  @Prop() public readonly autoClose?: number

  /**
   * Montre une activité sans progression connue. Implicite quand `progress`
   * n'a pas de valeur.
   */
  @Prop() public readonly indeterminate?: boolean = false

  /**
   * `reduced` coupe toutes les animations. Elles sont aussi coupées quand
   * l'utilisateur préfère réduire les mouvements.
   */
  @Prop() public readonly motion?: CoffeeLoaderMotion = 'full'

  /**
   * `card` est une fenêtre centrée, `sheet` un panneau en bas d'écran.
   * `auto` est une carte qui devient panneau sur les écrans de 480 px de large
   * ou moins.
   */
  @Prop() public readonly variant?: CoffeeModalVariant = 'auto'

  /**
   * Le titre. Par défaut « Votre café coule… », puis « Votre café est prêt »
   * (en anglais quand le `lang` le plus proche est l'anglais).
   */
  @Prop() public readonly heading?: string

  /**
   * Le message sous le titre, annoncé aux lecteurs d'écran quand il change.
   * Par défaut « Extraction en cours… », puis « Tout est chargé. Bonne
   * dégustation ! ».
   */
  @Prop() public readonly message?: string

  /**
   * Le texte du bouton affiché une fois prête. Par défaut « Continuer ».
   */
  @Prop() public readonly actionLabel?: string

  /**
   * Le nom accessible du bouton de fermeture. Par défaut « Fermer ».
   */
  @Prop() public readonly closeLabel?: string

  /** Émis quand la fenêtre s'ouvre. */
  @Event({ eventName: 'lithaOpen' }) public lithaOpen!: EventEmitter<void>

  /** Émis quand `phase` passe à `ready`. */
  @Event({ eventName: 'lithaReady' }) public lithaReady!: EventEmitter<void>

  /**
   * Émis quand la fenêtre se ferme d'elle-même : l'utilisateur l'a fermée
   * (bouton de fermeture, bouton d'action ou Échap) ou `autoClose` est
   * écoulé. La fermer depuis le code (`open = false` ou `stop()`) n'émet
   * rien.
   */
  @Event({ eventName: 'lithaClose' })
  public lithaClose!: EventEmitter<CoffeeModalCloseDetail>

  @Element() private readonly el!: HTMLElement

  readonly #id = `litha-coffee-modal-${++instanceCount}`

  #dialog?: HTMLDialogElement | null
  #action?: HTMLButtonElement | null
  #focusAction = false
  #autoCloseTimer?: ReturnType<typeof setTimeout>

  @Watch('open')
  protected openChanged(open?: boolean): void {
    this.#syncDialog()
    if (open) {
      this.lithaOpen.emit()
    }
    this.#scheduleAutoClose()
  }

  @Watch('phase')
  protected phaseChanged(phase?: string, previous?: string): void {
    const turnedReady = phase === 'ready' && previous !== 'ready'
    // Move focus to the action button once it appears.
    this.#focusAction = turnedReady
    if (turnedReady) {
      this.lithaReady.emit()
    }
    this.#scheduleAutoClose()
  }

  @Watch('autoClose')
  protected autoCloseChanged(): void {
    this.#scheduleAutoClose()
  }

  public componentDidLoad(): void {
    this.#syncDialog()
    if (this.open) {
      this.lithaOpen.emit()
    }
    this.#scheduleAutoClose()
  }

  public disconnectedCallback(): void {
    clearTimeout(this.#autoCloseTimer)
  }

  /**
   * Ouvre la fenêtre et lance la préparation, à `progress` (de 0 à 100), ou
   * avec une progression inconnue sans valeur.
   */
  @Method()
  public async start(progress?: number): Promise<void> {
    this.phase = 'brewing'
    this.progress = progress
    this.open = true
  }

  /**
   * Règle la progression, de 0 à 100. Sans valeur, revient à une
   * progression inconnue.
   */
  @Method()
  public async setProgress(progress?: number): Promise<void> {
    this.progress = progress
  }

  /**
   * Remplit le verre et passe la fenêtre à « prêt » : l'utilisateur peut la
   * fermer, et `autoClose` commence à compter.
   */
  @Method()
  public async finish(): Promise<void> {
    this.progress = 100
    this.phase = 'ready'
  }

  /** Ferme la fenêtre tout de suite, prête ou non. N'émet pas `lithaClose`. */
  @Method()
  public async stop(): Promise<void> {
    this.open = false
  }

  /**
   * Ouvre la fenêtre pendant que `task` s'exécute, puis la passe à « prêt ».
   * `task` est une promesse, ou une fonction qui reçoit `report(progress)` et
   * renvoie une promesse. Se résout avec le résultat de la tâche ; si elle
   * échoue, la fenêtre se ferme et l'erreur est renvoyée.
   */
  @Method()
  public async brew<T>(task: CoffeeModalTask<T>): Promise<T> {
    await this.start()
    try {
      const result = await (typeof task === 'function'
        ? task((progress) => {
            this.progress = progress
          })
        : task)
      await this.finish()
      return result
    } catch (error) {
      await this.stop()
      throw error
    }
  }

  public componentDidRender(): void {
    if (this.#focusAction && this.open) {
      this.#action?.focus()
    }
    this.#focusAction = false
  }

  get #ready(): boolean {
    return this.phase === 'ready'
  }

  get #computedVariant(): CoffeeModalVariant {
    switch (this.variant) {
      case 'card':
      case 'sheet': {
        return this.variant
      }
      default: {
        return 'auto'
      }
    }
  }

  /** The progress as a fraction from 0 to 1, or undefined when unknown. */
  get #fraction(): number | undefined {
    const value = Number(this.progress)
    if (this.progress == null || !Number.isFinite(value)) {
      return undefined
    }
    return Math.max(0, Math.min(value, 100)) / 100
  }

  /** Opens or closes the `<dialog>` to match `open`. */
  #syncDialog(): void {
    const dialog = this.#dialog
    if (!dialog) {
      return
    }
    const shown = dialog.hasAttribute('open')
    if (this.open && !shown) {
      if (typeof dialog.showModal === 'function' && dialog.isConnected) {
        dialog.showModal()
        if (this.#ready) {
          this.#action?.focus()
        }
      } else {
        dialog.setAttribute('open', '')
      }
    } else if (!this.open && shown) {
      if (typeof dialog.close === 'function') {
        dialog.close()
      } else {
        dialog.removeAttribute('open')
      }
    }
  }

  /** Arms the `autoClose` timer when the modal is open and ready. */
  #scheduleAutoClose(): void {
    clearTimeout(this.#autoCloseTimer)
    this.#autoCloseTimer = undefined
    const delay = Number(this.autoClose)
    if (
      this.autoClose == null ||
      !Number.isFinite(delay) ||
      !this.open ||
      !this.#ready
    ) {
      return
    }
    this.#autoCloseTimer = setTimeout(
      () => this.#dismiss('auto'),
      Math.max(0, delay),
    )
  }

  #dismiss(reason: CoffeeModalCloseDetail['reason']): void {
    if (!this.open) {
      return
    }
    this.open = false
    this.lithaClose.emit({ reason })
  }

  readonly #onDismissClick = (): void => {
    this.#dismiss('user')
  }

  /** Escape: ignored while brewing, closes once ready. */
  readonly #onCancel = (event: Event): void => {
    event.preventDefault()
    if (this.#ready) {
      this.#dismiss('user')
    }
  }

  /** The browser closed the dialog on its own: keep `open` in step. */
  readonly #onClose = (): void => {
    this.#dismiss('user')
  }

  public render() {
    const ready = this.#ready
    const animated = this.motion !== 'reduced'
    const fraction = this.#fraction
    const indeterminate =
      !ready && (Boolean(this.indeterminate) || fraction === undefined)
    const percent = Math.round((ready ? 1 : (fraction ?? 0)) * 100)
    const id = this.#id
    const t = stringsFor(this.el)

    return (
      <Host>
        <dialog
          ref={(el) => (this.#dialog = el)}
          part="dialog"
          class="modal"
          tabindex="-1"
          closedby={ready ? 'closerequest' : 'none'}
          aria-labelledby={`${id}-heading`}
          aria-describedby={`${id}-message`}
          aria-busy={ready ? 'false' : 'true'}
          data-variant={this.#computedVariant}
          data-phase={ready ? 'ready' : 'brewing'}
          data-motion={animated ? 'full' : 'reduced'}
          data-indeterminate={indeterminate ? 'true' : 'false'}
          onCancel={this.#onCancel}
          onClose={this.#onClose}
        >
          <div class="handle" aria-hidden="true" />

          <div class="header">
            <span class="brand">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <ellipse
                  class="f-primary"
                  cx="12"
                  cy="12"
                  rx="7"
                  ry="10"
                  transform="rotate(-35 12 12)"
                />
                <path
                  class="s-cream"
                  d="M8.4 5.4 C 12.6 9 10.6 15 15.6 18.6"
                  stroke-width="1.6"
                  fill="none"
                  stroke-linecap="round"
                />
              </svg>
              Litha Espresso
            </span>
            {ready && (
              <button
                type="button"
                class="close"
                aria-label={this.closeLabel || t.close}
                onClick={this.#onDismissClick}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="M6 6 L18 18 M18 6 L6 18"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
              </button>
            )}
          </div>

          <div class="stage">
            <div class="halo" aria-hidden="true" />
            <div class="media">
              <slot name="media">
                {/* The modal's own progress bar is the accessible one. */}
                <litha-coffee-loader
                  class="loader"
                  aria-hidden="true"
                  phase={ready ? 'ready' : 'brewing'}
                  progress={fraction === undefined ? undefined : percent}
                  indeterminate={indeterminate}
                  motion={animated ? 'full' : 'reduced'}
                />
              </slot>
            </div>
          </div>

          <div class="text">
            <h2 id={`${id}-heading`} class="heading">
              {this.heading || (ready ? t.headingReady : t.headingBrewing)}
            </h2>
            <p id={`${id}-message`} class="message" aria-live="polite">
              {this.message || (ready ? t.messageReady : t.messageBrewing)}
            </p>
          </div>

          <div class="footer">
            {ready
              ? [
                  <button
                    type="button"
                    class="action"
                    ref={(el) => (this.#action = el)}
                    onClick={this.#onDismissClick}
                  >
                    {this.actionLabel || t.action}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 12 H19 M13 6 L19 12 L13 18"
                        stroke="currentColor"
                        stroke-width="2"
                        fill="none"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </button>,
                  <p class="hint">{t.escapeHint}</p>,
                ]
              : this.#renderProgress(indeterminate, percent, t)}
          </div>
        </dialog>
      </Host>
    )
  }

  #renderProgress(indeterminate: boolean, percent: number, t: Strings) {
    const step = indeterminate ? t.stepIndeterminate : t.stepProgress

    return (
      <div class="progress">
        <div class="progress-labels" aria-hidden="true">
          <span>{step}</span>
          <span class="progress-value">
            {indeterminate ? t.inProgress : t.percent(percent)}
          </span>
        </div>
        <div
          class="track"
          role="progressbar"
          aria-label={step}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={indeterminate ? undefined : String(percent)}
          aria-valuetext={indeterminate ? t.loaderBrewing : t.percent(percent)}
        >
          <div
            class="bar"
            style={indeterminate ? undefined : { width: `${percent}%` }}
          />
        </div>
      </div>
    )
  }
}
