import type { ComponentInterface } from '@stencil/core'
import { Component, Element, Host, h, Prop } from '@stencil/core'

import { stringsFor } from '../../utils/strings'

export type CoffeeLoaderSize = 'small' | 'standard' | 'large'
export type CoffeeLoaderPhase = 'brewing' | 'ready'
export type CoffeeLoaderMotion = 'full' | 'reduced'

/** Distance (in SVG units) the coffee rises from an empty to a full glass. */
const COFFEE_TRAVEL = 76

let instanceCount = 0

/**
 * L'élément `<litha-coffee-loader>` affiche une machine Litha Espresso qui
 * verse un café dans un verre. Le manomètre et le niveau du café suivent
 * `progress` ; sans valeur de `progress`, la progression est inconnue. Quand
 * `phase` vaut `ready`, le verre est plein et fumant.
 */
@Component({
  tag: 'litha-coffee-loader',
  styleUrl: 'coffee-loader.css',
  shadow: true,
})
export class CoffeeLoader implements ComponentInterface {
  /**
   * La taille : `small` fait 48 px de large, `standard` 120 px et `large`
   * 320 px. La hauteur garde le rapport 320 × 360.
   */
  @Prop() public readonly size?: CoffeeLoaderSize = 'standard'

  /**
   * La progression, de 0 à 100. Sans valeur, la progression est inconnue.
   */
  @Prop() public readonly progress?: number

  /**
   * `brewing` pendant le chargement, `ready` une fois terminé (verre plein,
   * vapeur et coche).
   */
  @Prop() public readonly phase?: CoffeeLoaderPhase = 'brewing'

  /**
   * Montre une activité sans progression connue : l'aiguille du manomètre
   * oscille. Implicite quand `progress` n'a pas de valeur.
   */
  @Prop() public readonly indeterminate?: boolean = false

  /**
   * `reduced` coupe toutes les animations. Elles sont aussi coupées quand
   * l'utilisateur préfère réduire les mouvements.
   */
  @Prop() public readonly motion?: CoffeeLoaderMotion = 'full'

  /**
   * Le nom accessible. Par défaut « Préparation du café », ou « Brewing
   * coffee » quand le `lang` le plus proche est l'anglais.
   */
  @Prop() public readonly label?: string

  @Element() private readonly el!: HTMLElement

  readonly #clipId = `litha-coffee-loader-glass-${++instanceCount}`

  get #computedSize(): CoffeeLoaderSize {
    switch (this.size) {
      case 'small':
      case 'large': {
        return this.size
      }
      default: {
        return 'standard'
      }
    }
  }

  get #ready(): boolean {
    return this.phase === 'ready'
  }

  get #animated(): boolean {
    return this.motion !== 'reduced'
  }

  /** The progress as a fraction from 0 to 1, or undefined when unknown. */
  get #fraction(): number | undefined {
    const value = Number(this.progress)
    if (this.progress == null || !Number.isFinite(value)) {
      return undefined
    }
    return Math.max(0, Math.min(value, 100)) / 100
  }

  public render() {
    const ready = this.#ready
    const animated = this.#animated
    const fraction = this.#fraction
    const indeterminate =
      !ready && (Boolean(this.indeterminate) || fraction === undefined)
    const p = ready ? 1 : (fraction ?? 0)
    const percent = Math.round(p * 100)
    const angle = indeterminate ? -10 : -120 + 240 * p
    const flowing = !ready && animated
    const clip = this.#clipId
    const t = stringsFor(this.el)

    return (
      <Host
        role="progressbar"
        aria-label={this.label || t.loaderLabel}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={indeterminate ? undefined : String(percent)}
        aria-valuetext={
          ready
            ? t.loaderReady
            : indeterminate
              ? t.loaderBrewing
              : t.percent(percent)
        }
      >
        <div
          class="loader"
          data-size={this.#computedSize}
          data-phase={ready ? 'ready' : 'brewing'}
          data-motion={animated ? 'full' : 'reduced'}
          data-indeterminate={indeterminate ? 'true' : 'false'}
        >
          <svg viewBox="0 0 320 360" aria-hidden="true">
            <defs>
              <clipPath id={clip}>
                <path d="M127 199 L132.6 268.5 Q133.3 274 138.5 274 L181.5 274 Q186.7 274 187.4 268.5 L193 199 Z" />
              </clipPath>
            </defs>

            {/* Shadow and feet */}
            <ellipse
              class="f-ink"
              cx="160"
              cy="338"
              rx="126"
              ry="9"
              opacity="0.1"
            />
            <rect class="f-ink" x="74" y="312" width="40" height="20" rx="8" />
            <rect class="f-ink" x="206" y="312" width="40" height="20" rx="8" />

            {/* Cups warming on top */}
            <rect class="f-cream" x="108" y="2" width="26" height="19" rx="7" />
            <rect class="f-latte" x="113" y="18" width="16" height="5" rx="2" />
            <rect class="f-cream" x="140" y="2" width="26" height="19" rx="7" />
            <rect class="f-latte" x="145" y="18" width="16" height="5" rx="2" />
            <rect
              class="f-accent"
              x="76"
              y="22"
              width="168"
              height="14"
              rx="7"
            />

            {/* Body */}
            <rect
              class="f-primary"
              x="40"
              y="32"
              width="240"
              height="290"
              rx="46"
            />
            <rect
              class="f-cream"
              x="70"
              y="44"
              width="180"
              height="3"
              rx="1.5"
              opacity="0.14"
            />

            {/* Pressure gauge */}
            <circle class="f-primary-dark" cx="112" cy="86" r="31" />
            <circle class="f-cream" cx="112" cy="86" r="25.5" />
            <path
              class="s-latte"
              d="M95.5 95.5 A19 19 0 1 1 128.5 95.5"
              fill="none"
              stroke-width="3.5"
              stroke-linecap="round"
            />
            <path
              class="anim tween arc s-primary"
              d="M95.5 95.5 A19 19 0 1 1 128.5 95.5"
              pathLength={100}
              fill="none"
              stroke-width="3.5"
              stroke-linecap="round"
              style={{
                strokeDasharray: `${(indeterminate ? 0 : p * 100).toFixed(2)} 100`,
              }}
            />
            <g transform="translate(112 86)">
              <g
                class="anim tween needle"
                style={{ transform: `rotate(${angle.toFixed(1)}deg)` }}
              >
                <path
                  class="s-coffee"
                  d="M0 4 L0 -15"
                  stroke-width="2.6"
                  stroke-linecap="round"
                />
              </g>
              <circle class="f-ink" r="3.6" />
            </g>

            {/* Brand */}
            <text class="brand brand-name" x="204" y="85" text-anchor="middle">
              LITHA
            </text>
            <text
              class="brand brand-tagline"
              x="204"
              y="100"
              text-anchor="middle"
            >
              ESPRESSO
            </text>
            <circle
              class={`anim led ${ready ? 'f-cream' : 'f-accent'}`}
              cx="248"
              cy="60"
              r="4.5"
            />

            {/* Steam wand */}
            <path
              class="s-primary-dark"
              d="M262 132 C 274 150 274 190 264 212"
              fill="none"
              stroke-width="7"
              stroke-linecap="round"
            />
            <path
              class="s-accent"
              d="M262 132 C 274 150 274 190 264 212"
              fill="none"
              stroke-width="3"
              stroke-linecap="round"
              opacity="0.55"
            />

            {/* Brew recess, group head and portafilter */}
            <rect
              class="f-primary-dark"
              x="72"
              y="126"
              width="176"
              height="174"
              rx="28"
            />
            <rect class="f-ink" x="118" y="122" width="84" height="22" rx="8" />
            <rect
              class="f-metal"
              x="126"
              y="141"
              width="68"
              height="15"
              rx="7.5"
            />
            <rect
              class="f-accent"
              x="190"
              y="144.5"
              width="68"
              height="9"
              rx="4.5"
            />
            <rect
              class="f-metal"
              x="151"
              y="153"
              width="7"
              height="11"
              rx="2.5"
            />
            <rect
              class="f-metal"
              x="162"
              y="153"
              width="7"
              height="11"
              rx="2.5"
            />

            {/* Coffee streams */}
            {!ready && [
              <rect
                class="f-coffee"
                x="153.2"
                y="163"
                width="2.6"
                height="112"
                rx="1.3"
              />,
              <rect
                class="f-coffee"
                x="164.2"
                y="163"
                width="2.6"
                height="112"
                rx="1.3"
              />,
            ]}
            {flowing &&
              [
                [153.5, '0s'],
                [153.5, '-.36s'],
                [164.5, '-.18s'],
                [164.5, '-.54s'],
              ].map(([x, delay]) => (
                <rect
                  class="anim flow f-flow"
                  x={String(x)}
                  y="160"
                  width="2"
                  height="9"
                  rx="1"
                  style={{ animationDelay: String(delay) }}
                />
              ))}

            {/* Drip tray */}
            <rect
              class="f-ink"
              x="92"
              y="276"
              width="136"
              height="13"
              rx="6.5"
            />
            <rect
              class="f-metal-light"
              x="104"
              y="281"
              width="10"
              height="3"
              rx="1.5"
            />
            <rect
              class="f-metal-light"
              x="122"
              y="281"
              width="10"
              height="3"
              rx="1.5"
            />
            <rect
              class="f-metal-light"
              x="188"
              y="281"
              width="10"
              height="3"
              rx="1.5"
            />
            <rect
              class="f-metal-light"
              x="206"
              y="281"
              width="10"
              height="3"
              rx="1.5"
            />

            {/* Glass and coffee */}
            <path
              class="f-cream"
              d="M124 195 L130 270 Q131 277 138 277 L182 277 Q189 277 190 270 L196 195 Z"
              opacity="0.14"
            />
            <g clip-path={`url(#${clip})`}>
              <g
                class="anim tween coffee"
                style={{
                  transform: `translateY(${((1 - p) * COFFEE_TRAVEL).toFixed(2)}px)`,
                }}
              >
                <rect class="f-coffee" x="120" y="203" width="80" height="80" />
                <rect
                  class="f-coffee-dark"
                  x="120"
                  y="248"
                  width="80"
                  height="35"
                />
                <rect class="f-crema" x="120" y="201" width="80" height="7" />
                <rect
                  class="f-crema-dark"
                  x="120"
                  y="207"
                  width="80"
                  height="2"
                  opacity="0.7"
                />
                {flowing && (
                  <ellipse
                    class="anim ripple f-latte"
                    cx="160"
                    cy="202"
                    rx="10"
                    ry="2.2"
                  />
                )}
              </g>
            </g>
            <path
              class="s-cream"
              d="M124 195 L130 270 Q131 277 138 277 L182 277 Q189 277 190 270 L196 195"
              fill="none"
              stroke-width="2.5"
              stroke-linejoin="round"
              opacity="0.85"
            />
            <line
              class="s-cream"
              x1="122.5"
              y1="195"
              x2="197.5"
              y2="195"
              stroke-width="2.5"
              stroke-linecap="round"
              opacity="0.9"
            />
            <rect
              class="f-cream"
              x="134"
              y="269"
              width="52"
              height="5"
              rx="2.5"
              opacity="0.3"
            />
            <path
              class="s-cream"
              d="M134 206 L137.6 256"
              stroke-width="3"
              stroke-linecap="round"
              opacity="0.32"
            />

            {/* Ready: steam, last drop and check mark */}
            {ready && [
              <path
                class="anim steam steam-a s-cream"
                d="M147 190 c-5 -7 5 -12 0 -19 c-5 -7 5 -12 0 -19"
                fill="none"
                stroke-width="3"
                stroke-linecap="round"
              />,
              <path
                class="anim steam steam-b s-cream"
                d="M160 186 c-5 -7 5 -12 0 -19 c-5 -7 5 -12 0 -19"
                fill="none"
                stroke-width="3"
                stroke-linecap="round"
              />,
              <path
                class="anim steam steam-c s-cream"
                d="M173 190 c-5 -7 5 -12 0 -19 c-5 -7 5 -12 0 -19"
                fill="none"
                stroke-width="3"
                stroke-linecap="round"
              />,
              <circle class="anim drop f-coffee" cx="165.5" cy="167" r="2.4" />,
              <g transform="translate(198 214)">
                <g class="anim pop">
                  <circle class="f-primary s-cream" r="12" stroke-width="2.5" />
                  <path
                    class="s-cream"
                    d="M-4.8 0.4 L-1.4 3.8 L5 -3.2"
                    fill="none"
                    stroke-width="2.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </g>
              </g>,
            ]}
          </svg>
        </div>
      </Host>
    )
  }
}
