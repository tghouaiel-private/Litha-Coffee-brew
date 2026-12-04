import type { ComponentInterface, EventEmitter } from '@stencil/core'
import { Component, Event, Host, h, Prop, Watch } from '@stencil/core'

import type {
  CoffeeLoaderMotion,
  CoffeeLoaderPhase,
} from '../coffee-loader/coffee-loader'

export type CoffeeModalVariant = 'card' | 'sheet' | 'auto'

let instanceCount = 0

/**
 * The `<litha-coffee-modal>` element is a modal dialog that shows a coffee
 * brewing while something loads. Its `media` slot holds a
 * `<litha-coffee-loader>` driven by the modal's own `progress`, `phase`,
 * `indeterminate` and `motion`; put your own element in the slot to replace
 * it. While brewing the modal cannot be dismissed. Once `phase` is `ready`,
 * the close button, the "Continuer" button and Escape close it.
 *
 * @slot media - Replaces the built-in loader shown in the modal's stage.
 *
 * @part dialog - The `<dialog>` element.
 */
@Component({
  tag: 'litha-coffee-modal',
  styleUrl: 'coffee-modal.css',
  shadow: true,
})
export class CoffeeModal implements ComponentInterface {
  /**
   * Shows the modal. The modal sets it back to `false` when the user closes
   * it.
   */
  @Prop({ mutable: true, reflect: true }) public open?: boolean = false

  /**
   * `brewing` while loading, `ready` once done. Only a ready modal can be
   * closed.
   */
  @Prop() public readonly phase?: CoffeeLoaderPhase = 'brewing'

  /**
   * The progress, from 0 to 100. Leave it unset for an indeterminate modal.
   */
  @Prop() public readonly progress?: number

  /**
   * Shows activity without a known progress. Implied when `progress` is
   * unset.
   */
  @Prop() public readonly indeterminate?: boolean = false

  /**
   * `reduced` turns off every animation. Animations are also turned off when
   * the user prefers reduced motion.
   */
  @Prop() public readonly motion?: CoffeeLoaderMotion = 'full'

  /**
   * `card` is a centered dialog, `sheet` a bottom sheet. `auto` is a card that
   * turns into a sheet on screens 480px wide or narrower.
   */
  @Prop() public readonly variant?: CoffeeModalVariant = 'auto'

  /**
   * The title. Defaults to "Votre café coule…", then "Votre café est prêt".
   */
  @Prop() public readonly heading?: string

  /**
   * The message under the title, announced to screen readers when it
   * changes. Defaults to "Extraction en cours…", then "Tout est chargé. Bonne
   * dégustation !".
   */
  @Prop() public readonly message?: string

  /**
   * Emitted when the user closes the ready modal: close button, "Continuer"
   * or Escape.
   */
  @Event({ eventName: 'lithaClose' }) public lithaClose!: EventEmitter<void>

  readonly #id = `litha-coffee-modal-${++instanceCount}`

  #dialog?: HTMLDialogElement | null
  #action?: HTMLButtonElement | null
  #focusAction = false

  @Watch('open')
  protected openChanged(): void {
    this.#syncDialog()
  }

  @Watch('phase')
  protected phaseChanged(phase?: string, previous?: string): void {
    // Move focus to "Continuer" once it appears.
    this.#focusAction = phase === 'ready' && previous !== 'ready'
  }

  public componentDidLoad(): void {
    this.#syncDialog()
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

  readonly #dismiss = (): void => {
    if (!this.open) {
      return
    }
    this.open = false
    this.lithaClose.emit()
  }

  /** Escape: ignored while brewing, closes once ready. */
  readonly #onCancel = (event: Event): void => {
    event.preventDefault()
    if (this.#ready) {
      this.#dismiss()
    }
  }

  /** The browser closed the dialog on its own: keep `open` in step. */
  readonly #onClose = (): void => {
    this.#dismiss()
  }

  public render() {
    const ready = this.#ready
    const animated = this.motion !== 'reduced'
    const fraction = this.#fraction
    const indeterminate =
      !ready && (Boolean(this.indeterminate) || fraction === undefined)
    const percent = Math.round((ready ? 1 : (fraction ?? 0)) * 100)
    const id = this.#id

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
                  cx="12"
                  cy="12"
                  rx="7"
                  ry="10"
                  transform="rotate(-35 12 12)"
                  fill="#244C38"
                />
                <path
                  d="M8.4 5.4 C 12.6 9 10.6 15 15.6 18.6"
                  stroke="#F8F5ED"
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
                aria-label="Fermer"
                onClick={this.#dismiss}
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
              {this.heading ||
                (ready ? 'Votre café est prêt' : 'Votre café coule…')}
            </h2>
            <p id={`${id}-message`} class="message" aria-live="polite">
              {this.message ||
                (ready
                  ? 'Tout est chargé. Bonne dégustation !'
                  : 'Extraction en cours…')}
            </p>
          </div>

          <div class="footer">
            {ready
              ? [
                  <button
                    type="button"
                    class="action"
                    ref={(el) => (this.#action = el)}
                    onClick={this.#dismiss}
                  >
                    Continuer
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
                  <p class="hint">ou appuyez sur Échap</p>,
                ]
              : this.#renderProgress(indeterminate, percent)}
          </div>
        </dialog>
      </Host>
    )
  }

  #renderProgress(indeterminate: boolean, percent: number) {
    const step = indeterminate ? 'Préparation' : 'Extraction'

    return (
      <div class="progress">
        <div class="progress-labels" aria-hidden="true">
          <span>{step}</span>
          <span class="progress-value">
            {indeterminate ? 'en cours' : `${percent} %`}
          </span>
        </div>
        <div
          class="track"
          role="progressbar"
          aria-label={step}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={indeterminate ? undefined : String(percent)}
          aria-valuetext={
            indeterminate ? 'Préparation en cours' : `${percent} %`
          }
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
